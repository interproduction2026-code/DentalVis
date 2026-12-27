// packages/database/src/seed/planner.ts
// Architecture Baseline v1.9.1 — Phase B3.4.5 Exact Database Network Trust Boundary

import { PrismaClient } from '@prisma/client';
import {
  ALLOWED_DEVELOPMENT_DATABASES,
  ALLOWED_DEVELOPMENT_LOOPBACK_HOSTS,
  ALLOWED_DEVELOPMENT_PORTS,
  ALLOWED_DEVELOPMENT_USERS,
  DENTALVIS_DOCKER_SUBNET_ENV,
  DOCKER_SUBNET_MAX_PREFIX,
  DOCKER_SUBNET_MIN_PREFIX,
  RFC1918_PRIVATE_NETWORKS,
  SYSTEM_AUTHOR_EMAIL,
} from './constants';
import { buildDesiredSeedPayload } from './payload';
import { DatabaseIdentity, SeedConflict, SeedPlanReport } from './types';

/**
 * Custom error thrown when the target database cannot be reached or rejects connection.
 */
export class DatabaseConnectivityError extends Error {
  constructor(
    public readonly reason:
      | 'NOT_RUNNING'
      | 'CONNECTION_REFUSED'
      | 'AUTH_FAILED'
      | 'UNKNOWN',
    message: string,
    public readonly originalError?: unknown
  ) {
    super(`[DATABASE_CONNECTIVITY_ERROR: ${reason}] ${message}`);
    this.name = 'DatabaseConnectivityError';
  }
}

/**
 * Parses and strictly validates an IPv4 address string into an unsigned 32-bit integer.
 * Rejects leading zeros, octets outside 0-255, non-numeric characters, and malformed segments.
 */
export function parseIpv4ToNumber(ip: string): number | null {
  if (typeof ip !== 'string') return null;
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;

  let acc = 0;
  for (let i = 0; i < 4; i++) {
    const segment = parts[i];
    // Reject empty, non-digit, or leading zero format (e.g., '01', '001') unless segment is literally '0'
    if (!/^\d+$/.test(segment)) return null;
    if (segment.length > 1 && segment.startsWith('0')) return null;

    const num = parseInt(segment, 10);
    if (num < 0 || num > 255) return null;

    acc = (acc << 8) | num;
  }

  // Convert to unsigned 32-bit integer
  return acc >>> 0;
}

/**
 * Validates whether a candidate IPv4 CIDR subnet is strictly contained within RFC1918 private space:
 * - 10.0.0.0/8
 * - 172.16.0.0/12
 * - 192.168.0.0/16
 *
 * Requirements:
 * - Network address must be normalized (host bits 0).
 * - Prefix must be >= the containing RFC1918 block's prefix.
 * - Entire subnet range (network start to broadcast end) must fall within the RFC1918 range.
 * - Rejects public IPs, loopback (127.0.0.0/8), link-local (169.254.0.0/16), multicast (224.0.0.0/4), and range overflows.
 */
export function isSubnetInRfc1918(cidr: string): boolean {
  if (!cidr || typeof cidr !== 'string') return false;
  const parts = cidr.trim().split('/');
  if (parts.length !== 2) return false;

  const [netStr, prefixStr] = parts;
  if (!netStr || !prefixStr || !/^\d+$/.test(prefixStr)) return false;
  if (prefixStr.length > 1 && prefixStr.startsWith('0')) return false;

  const prefix = parseInt(prefixStr, 10);
  if (isNaN(prefix) || prefix < 0 || prefix > 32) return false;

  const netNum = parseIpv4ToNumber(netStr.trim());
  if (netNum === null) return false;

  const subMask = prefix === 32 ? 0xffffffff : ((0xffffffff << (32 - prefix)) >>> 0);
  // Normalization check: host bits must be 0
  if (((netNum & subMask) >>> 0) !== netNum) return false;

  const subEnd = (netNum | (~subMask >>> 0)) >>> 0;

  for (const parent of RFC1918_PRIVATE_NETWORKS) {
    if (prefix < parent.prefix) continue; // cannot be fully contained if broader than parent

    const parentNet = parseIpv4ToNumber(parent.network);
    if (parentNet === null) continue;

    const parentMask = (0xffffffff << (32 - parent.prefix)) >>> 0;
    const parentEnd = (parentNet | (~parentMask >>> 0)) >>> 0;

    if (netNum >= parentNet && subEnd <= parentEnd) {
      return true;
    }
  }

  return false;
}

/**
 * Validates whether an IP address belongs to an exact IPv4 CIDR subnet (e.g. '172.20.0.0/16').
 * Validates both IP and CIDR prefix strictly.
 * Requirements (Phase B3.4.7 Security Policy):
 * - Reject null, undefined, empty, or non-string inputs.
 * - Require exact single '/' delimiter.
 * - Validate network IPv4 address using strict 4-octet integer parser.
 * - Validate prefix length integer: must be within permitted range [/16, /30] by default for Docker subnets.
 *   (Rejects overly broad /0 through /15 including 0.0.0.0/0 and 10.0.0.0/8; rejects /31 and /32).
 * - Ensure network address matches normalized network boundary (host bits must be 0).
 * - Compute unsigned 32-bit bitmask and test whether candidate IP matches subnet.
 */
export function isIpInCidr(
  ip: string,
  cidr: string,
  minPrefix = DOCKER_SUBNET_MIN_PREFIX,
  maxPrefix = DOCKER_SUBNET_MAX_PREFIX
): boolean {
  if (!cidr || typeof cidr !== 'string' || !ip || typeof ip !== 'string') return false;
  const trimmedCidr = cidr.trim();
  const parts = trimmedCidr.split('/');
  if (parts.length !== 2) return false;

  const [networkStr, prefixStr] = parts;
  if (!networkStr || !prefixStr) return false;

  // Prefix must be strict integer digits without leading zeros (unless '0')
  if (!/^\d+$/.test(prefixStr)) return false;
  if (prefixStr.length > 1 && prefixStr.startsWith('0')) return false;

  const prefix = parseInt(prefixStr, 10);
  if (isNaN(prefix) || prefix < minPrefix || prefix > maxPrefix) return false;

  const ipNum = parseIpv4ToNumber(ip.trim());
  const networkNum = parseIpv4ToNumber(networkStr.trim());
  if (ipNum === null || networkNum === null) return false;

  // Compute 32-bit subnet bitmask (unsigned)
  const mask = prefix === 32 ? 0xffffffff : ((0xffffffff << (32 - prefix)) >>> 0);

  // Normalization check: The network portion must not have host bits set (e.g., '172.20.1.0/16' is invalid CIDR)
  if (((networkNum & mask) >>> 0) !== networkNum) {
    return false;
  }

  return ((ipNum & mask) >>> 0) === networkNum;
}

/**
 * Validates whether an address is an authorized development database network endpoint:
 * 1. Loopback connections: 127.0.0.1, ::1, localhost.
 * 2. Explicit Docker bridge subnet: If connecting over a non-loopback IP, the server address
 *    MUST match the explicitly configured `DENTALVIS_DOCKER_SUBNET` environment variable.
 *
 * Strictly Rejects (Phase B3.4.7 Security Policy):
 * - null, undefined, or empty server addresses (Fail Closed).
 * - Malformed IP addresses.
 * - Non-loopback addresses when DENTALVIS_DOCKER_SUBNET is absent or unparseable (Fail Closed).
 * - Overly broad CIDRs (e.g. 0.0.0.0/0, /8, /15) or invalid prefixes (/31, /32). Only /16 through /30 permitted.
 * - Arbitrary private or public IP addresses outside the configured subnet.
 */
export function isAuthorizedDevelopmentAddress(
  addr: string | null | undefined,
  configuredDockerSubnet: string | undefined = process.env[DENTALVIS_DOCKER_SUBNET_ENV]
): {
  isAuthorized: boolean;
  reason?: string;
} {
  if (addr === null || addr === undefined || addr.trim() === '') {
    return {
      isAuthorized: false,
      reason: 'Server address is missing or unverifiable (null/empty). Connections without verifiable local address are prohibited.',
    };
  }

  const cleanAddr = addr.trim();

  // 1. Authorized Loopback
  if (ALLOWED_DEVELOPMENT_LOOPBACK_HOSTS.includes(cleanAddr)) {
    return { isAuthorized: true };
  }

  // 2. Strict IPv4 Validation
  const parsedIp = parseIpv4ToNumber(cleanAddr);
  if (parsedIp === null) {
    return {
      isAuthorized: false,
      reason: `Server address '${cleanAddr}' is malformed or not a valid IPv4 address.`,
    };
  }

  // 3. Docker Bridge Subnet Verification (Explicit Configuration Required)
  if (!configuredDockerSubnet || configuredDockerSubnet.trim() === '') {
    return {
      isAuthorized: false,
      reason: `Server address '${cleanAddr}' is non-loopback, but no explicit ${DENTALVIS_DOCKER_SUBNET_ENV} is configured. Fails closed.`,
    };
  }

  // Check whether configured CIDR syntax and prefix length are valid
  const parts = configuredDockerSubnet.trim().split('/');
  if (parts.length !== 2) {
    return {
      isAuthorized: false,
      reason: `Configured Docker subnet '${configuredDockerSubnet}' is invalid. Must be in 'IP/prefix' format.`,
    };
  }

  const prefixVal = parseInt(parts[1], 10);
  if (isNaN(prefixVal) || prefixVal < DOCKER_SUBNET_MIN_PREFIX || prefixVal > DOCKER_SUBNET_MAX_PREFIX) {
    return {
      isAuthorized: false,
      reason: `Configured Docker subnet '${configuredDockerSubnet}' prefix /${parts[1]} is not permitted. Only /${DOCKER_SUBNET_MIN_PREFIX} through /${DOCKER_SUBNET_MAX_PREFIX} subnets are allowed.`,
    };
  }

  // 4. RFC1918 Private IPv4 Containment Verification (Phase B3.4.8 Security Policy)
  if (!isSubnetInRfc1918(configuredDockerSubnet)) {
    return {
      isAuthorized: false,
      reason: `Configured Docker subnet '${configuredDockerSubnet}' is not contained within RFC1918 private IPv4 space (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16).`,
    };
  }

  if (!isIpInCidr(cleanAddr, configuredDockerSubnet)) {
    return {
      isAuthorized: false,
      reason: `Server address '${cleanAddr}' does not belong to the explicitly configured DentalVis Docker subnet (${configuredDockerSubnet}).`,
    };
  }

  return { isAuthorized: true };
}

/**
 * Validates the database identity against the authorized local development whitelist.
 * Checks current_database(), current_user, inet_server_addr(), inet_server_port().
 * Enforces dedicated 'dentalvis_user', verified database name, port, and exact network boundaries.
 */
export function validateDatabaseIdentity(
  identity: DatabaseIdentity,
  configuredDockerSubnet: string | undefined = process.env[DENTALVIS_DOCKER_SUBNET_ENV]
): {
  isValid: boolean;
  rejectionReason?: string;
} {
  if (!ALLOWED_DEVELOPMENT_DATABASES.includes(identity.currentDatabase)) {
    return {
      isValid: false,
      rejectionReason: `Database '${identity.currentDatabase}' is not an authorized development database (${ALLOWED_DEVELOPMENT_DATABASES.join(', ')}).`,
    };
  }

  if (!ALLOWED_DEVELOPMENT_USERS.includes(identity.currentUser)) {
    return {
      isValid: false,
      rejectionReason: `Database user '${identity.currentUser}' is not authorized. Must use dedicated development user (${ALLOWED_DEVELOPMENT_USERS.join(', ')}). Superuser connections are prohibited.`,
    };
  }

  const addrValidation = isAuthorizedDevelopmentAddress(identity.serverAddr, configuredDockerSubnet);
  if (!addrValidation.isAuthorized) {
    return {
      isValid: false,
      rejectionReason: addrValidation.reason || 'Unauthorized server address.',
    };
  }

  if (!ALLOWED_DEVELOPMENT_PORTS.includes(identity.serverPort)) {
    return {
      isValid: false,
      rejectionReason: `Database server port ${identity.serverPort} is not the expected development port (${ALLOWED_DEVELOPMENT_PORTS.join(', ')}).`,
    };
  }

  return { isValid: true };
}

/**
 * Inspects the PostgreSQL database identity via read-only SQL functions.
 */
export async function inspectDatabaseIdentity(
  prisma: PrismaClient
): Promise<DatabaseIdentity> {
  const result = await prisma.$queryRaw<
    Array<{
      current_database: string;
      current_user: string;
      inet_server_addr: string | null;
      inet_server_port: number | null;
    }>
  >`
    SELECT 
      current_database(), 
      current_user, 
      host(inet_server_addr())::text as inet_server_addr,
      COALESCE(inet_server_port(), 5432) as inet_server_port;
  `;

  if (!result || result.length === 0) {
    throw new Error('Failed to retrieve database identity: empty query result.');
  }

  const row = result[0];
  return {
    currentDatabase: row.current_database,
    currentUser: row.current_user,
    serverAddr: row.inet_server_addr,
    serverPort: Number(row.inet_server_port) || 5432,
  };
}

/**
 * Classifies Prisma connection / initialization errors into diagnostic categories.
 */
export function classifyPrismaError(error: unknown): DatabaseConnectivityError {
  const message = error instanceof Error ? error.message : String(error);

  if (
    message.includes("Can't reach database server at") ||
    message.includes('ECONNREFUSED') ||
    message.includes('connect ECONNREFUSED')
  ) {
    return new DatabaseConnectivityError(
      'NOT_RUNNING',
      'PostgreSQL server is not reachable at localhost:5432. Please ensure the PostgreSQL service or Docker container is running.',
      error
    );
  }

  if (
    message.includes('password authentication failed') ||
    message.includes('Authentication failed') ||
    message.includes('P1000')
  ) {
    return new DatabaseConnectivityError(
      'AUTH_FAILED',
      'PostgreSQL authentication failed. Please verify credentials in your environment configuration.',
      error
    );
  }

  if (message.includes('database') && message.includes('does not exist')) {
    return new DatabaseConnectivityError(
      'CONNECTION_REFUSED',
      `Target database does not exist. Please check your configuration.`,
      error
    );
  }

  return new DatabaseConnectivityError(
    'UNKNOWN',
    `Database connection error: ${message}`,
    error
  );
}

/**
 * Executes a strictly read-only inspection of the target PostgreSQL database,
 * compares existing records with the desired seed payload, and generates
 * an in-memory reconciliation and conflict report.
 *
 * SAFETY INVARIANT:
 * This function issues SELECT queries only.
 * It NEVER calls create, update, delete, upsert, or transactional writes.
 */
export async function planSeed(prisma: PrismaClient): Promise<SeedPlanReport> {
  const desired = buildDesiredSeedPayload();
  const conflicts: SeedConflict[] = [];

  // 1. Verify Database Identity & Whitelist (Read-only)
  let dbIdentity: DatabaseIdentity | undefined;

  try {
    dbIdentity = await inspectDatabaseIdentity(prisma);
  } catch (err) {
    throw classifyPrismaError(err);
  }

  const identityValidation = validateDatabaseIdentity(dbIdentity);
  if (!identityValidation.isValid) {
    conflicts.push({
      type: 'DATABASE_IDENTITY_REJECTED',
      message: identityValidation.rejectionReason || 'Database identity rejected.',
      entity: 'PostgreSQL',
      identifier: `${dbIdentity.currentDatabase}@${dbIdentity.serverAddr || 'local'}:${dbIdentity.serverPort}`,
      severity: 'BLOCKING',
    });
  }

  // 2. Read-only inspection of System Author
  let systemAuthorStatus: 'EXISTS' | 'NEEDS_CREATION' = 'NEEDS_CREATION';
  let existingAuthor;

  try {
    existingAuthor = await prisma.user.findUnique({
      where: { email: SYSTEM_AUTHOR_EMAIL },
      select: { id: true, email: true, isActive: true, role: true },
    });
  } catch (err) {
    throw classifyPrismaError(err);
  }

  if (existingAuthor) {
    systemAuthorStatus = 'EXISTS';
    if (existingAuthor.isActive) {
      conflicts.push({
        type: 'MANUAL_REVISION_MODIFIED',
        message: `System author (${SYSTEM_AUTHOR_EMAIL}) has isActive=true. Inactive state required for safety.`,
        entity: 'User',
        identifier: existingAuthor.email,
        severity: 'WARNING',
      });
    }
  }

  // 3. Read-only inspection of Departments
  const existingDepartments = await prisma.department.findMany({
    select: { id: true, code: true },
  });
  const existingDeptCodeMap = new Map(existingDepartments.map((d) => [d.code, d.id]));

  let departmentsToCreate = 0;
  for (const dept of desired.departments) {
    if (!existingDeptCodeMap.has(dept.code)) {
      departmentsToCreate++;
    }
  }

  // 4. Read-only inspection of Explore Categories
  const existingCategories = await prisma.exploreCategory.findMany({
    select: { id: true, slug: true },
  });
  const existingCatSlugMap = new Map(existingCategories.map((c) => [c.slug, c.id]));

  let exploreCategoriesToCreate = 0;
  for (const cat of desired.exploreCategories) {
    if (!existingCatSlugMap.has(cat.slug)) {
      exploreCategoriesToCreate++;
    }
  }

  // 5. Read-only inspection of Procedures, Translations, Revisions & Relationships
  const existingProcedures = await prisma.procedure.findMany({
    select: {
      id: true,
      slug: true,
      code: true,
      departments: {
        select: { departmentId: true, isPrimary: true },
      },
      exploreCategories: {
        select: { exploreCategoryId: true },
      },
      translations: {
        select: {
          language: true,
          currentStatus: true,
          publishedRevisionId: true,
          revisions: {
            select: {
              id: true,
              revisionNumber: true,
              contentHash: true,
              authorId: true,
            },
          },
        },
      },
    },
  });

  const existingProcIdMap = new Map(existingProcedures.map((p) => [p.id, p]));
  const existingProcSlugMap = new Map(existingProcedures.map((p) => [p.slug, p]));
  const existingProcCodeMap = new Map(existingProcedures.map((p) => [p.code, p]));

  let proceduresToCreate = 0;
  let procedureDepartmentsToCreate = 0;
  let procedureExploreCategoriesToCreate = 0;
  let translationsToCreate = 0;
  let revisionsToCreate = 0;

  for (const proc of desired.procedures) {
    // Check ID vs Slug / Code consistency
    const existingById = existingProcIdMap.get(proc.id);
    const existingBySlug = existingProcSlugMap.get(proc.slug);
    const existingByCode = existingProcCodeMap.get(proc.code);

    if (existingBySlug && existingBySlug.id !== proc.id) {
      conflicts.push({
        type: 'IDENTITY_MISMATCH',
        message: `Procedure slug '${proc.slug}' matches existing record ${existingBySlug.id}, but static ID is ${proc.id}.`,
        entity: 'Procedure',
        identifier: proc.slug,
        severity: 'BLOCKING',
      });
      continue;
    }

    if (existingByCode && existingByCode.id !== proc.id) {
      conflicts.push({
        type: 'IDENTITY_MISMATCH',
        message: `Procedure code '${proc.code}' matches existing record ${existingByCode.id}, but static ID is ${proc.id}.`,
        entity: 'Procedure',
        identifier: proc.code,
        severity: 'BLOCKING',
      });
      continue;
    }

    if (!existingById) {
      proceduresToCreate++;
      procedureDepartmentsToCreate += 1 + proc.secondaryDepartmentCodes.length;
      procedureExploreCategoriesToCreate += proc.canonicalExploreCategorySlugs.length;
      translationsToCreate += 2;
      revisionsToCreate += 2;
      continue;
    }

    // Procedure exists in DB: check relationships
    const existingDeptIds = new Set(existingById.departments.map((d) => d.departmentId));
    const desiredPrimaryDeptId = existingDeptCodeMap.get(proc.primaryDepartmentCode);
    if (desiredPrimaryDeptId && !existingDeptIds.has(desiredPrimaryDeptId)) {
      procedureDepartmentsToCreate++;
    }

    for (const secCode of proc.secondaryDepartmentCodes) {
      const secDeptId = existingDeptCodeMap.get(secCode);
      if (secDeptId && !existingDeptIds.has(secDeptId)) {
        procedureDepartmentsToCreate++;
      }
    }

    const existingCatIds = new Set(existingById.exploreCategories.map((c) => c.exploreCategoryId));
    for (const catSlug of proc.canonicalExploreCategorySlugs) {
      const catId = existingCatSlugMap.get(catSlug);
      if (catId && !existingCatIds.has(catId)) {
        procedureExploreCategoriesToCreate++;
      }
    }

    // Inspect English and Tamil Translations
    for (const lang of ['en', 'ta'] as const) {
      const existingTranslation = existingById.translations.find((t) => t.language === lang);

      if (!existingTranslation) {
        translationsToCreate++;
        revisionsToCreate++;
        continue;
      }

      // Safe Editorial Invariants Verification
      if (
        existingTranslation.publishedRevisionId !== null ||
        existingTranslation.currentStatus === 'PUBLISHED'
      ) {
        conflicts.push({
          type: 'ALREADY_PUBLISHED',
          message: `Procedure (${proc.slug}) [${lang}] is already PUBLISHED in database. Seed will preserve publication state.`,
          entity: 'ProcedureTranslation',
          identifier: `${proc.slug}:${lang}`,
          severity: 'WARNING',
        });
      }

      const rev1 = existingTranslation.revisions.find((r) => r.revisionNumber === 1);
      const higherRevs = existingTranslation.revisions.filter((r) => r.revisionNumber > 1);

      if (higherRevs.length > 0) {
        conflicts.push({
          type: 'HIGHER_REVISION_EXISTS',
          message: `Procedure (${proc.slug}) [${lang}] has advanced revisions (count: ${higherRevs.length}). Seed will preserve editorial history.`,
          entity: 'ProcedureRevision',
          identifier: `${proc.slug}:${lang}:rev>1`,
          severity: 'WARNING',
        });
      }

      if (!rev1) {
        revisionsToCreate++;
      } else {
        const desiredHash = lang === 'en' ? proc.contentHashEn : proc.contentHashTa;
        if (rev1.contentHash !== desiredHash) {
          conflicts.push({
            type: 'MANUAL_REVISION_MODIFIED',
            message: `Procedure (${proc.slug}) [${lang}] Revision 1 content hash differs from static catalogue. Seed will preserve manual edit.`,
            entity: 'ProcedureRevision',
            identifier: `${proc.slug}:${lang}:rev1`,
            severity: 'WARNING',
          });
        }
      }
    }
  }

  const blockingConflicts = conflicts.filter((c) => c.severity === 'BLOCKING');
  const isExecutable = blockingConflicts.length === 0;

  const summary = [
    `--- DentalVis Seed Planning Report ---`,
    `Database: ${dbIdentity.currentDatabase} (user: ${dbIdentity.currentUser}) @ ${dbIdentity.serverAddr || 'local'}:${dbIdentity.serverPort}`,
    `Mode: Read-Only Plan`,
    `System Author: ${systemAuthorStatus}`,
    `Departments: Desired=${desired.departments.length}, Existing=${existingDepartments.length}, Planned Creates=${departmentsToCreate}`,
    `Explore Categories: Desired=${desired.exploreCategories.length}, Existing=${existingCategories.length}, Planned Creates=${exploreCategoriesToCreate}`,
    `Procedures: Desired=${desired.procedures.length}, Existing=${existingProcedures.length}, Planned Creates=${proceduresToCreate}`,
    `Procedure-Department Joins: Desired=${desired.totalExpectedProcedureDepartments}, Planned Creates=${procedureDepartmentsToCreate}`,
    `Procedure-Category Joins: Desired=${desired.totalExpectedProcedureExploreCategories}, Planned Creates=${procedureExploreCategoriesToCreate}`,
    `Translations: Desired=${desired.totalExpectedTranslations}, Planned Creates=${translationsToCreate}`,
    `Revisions: Desired=${desired.totalExpectedRevisions}, Planned Creates=${revisionsToCreate}`,
    `Conflicts / Warnings: ${conflicts.length} (Blocking: ${blockingConflicts.length})`,
    `Status: ${isExecutable ? 'PLAN VALID — READY FOR EXECUTION AUTHORIZATION' : 'BLOCKED BY CONFLICTS'}`,
  ].join('\n');

  return {
    mode: 'plan',
    timestamp: new Date().toISOString(),
    databaseIdentity: dbIdentity,
    systemAuthorStatus,
    departments: {
      desired: desired.departments.length,
      existing: existingDepartments.length,
      toCreate: departmentsToCreate,
    },
    exploreCategories: {
      desired: desired.exploreCategories.length,
      existing: existingCategories.length,
      toCreate: exploreCategoriesToCreate,
    },
    procedures: {
      desired: desired.procedures.length,
      existing: existingProcedures.length,
      toCreate: proceduresToCreate,
    },
    procedureDepartments: {
      desired: desired.totalExpectedProcedureDepartments,
      existing: desired.totalExpectedProcedureDepartments - procedureDepartmentsToCreate,
      toCreate: procedureDepartmentsToCreate,
    },
    procedureExploreCategories: {
      desired: desired.totalExpectedProcedureExploreCategories,
      existing: desired.totalExpectedProcedureExploreCategories - procedureExploreCategoriesToCreate,
      toCreate: procedureExploreCategoriesToCreate,
    },
    translations: {
      desired: desired.totalExpectedTranslations,
      existing: desired.totalExpectedTranslations - translationsToCreate,
      toCreate: translationsToCreate,
    },
    revisions: {
      desired: desired.totalExpectedRevisions,
      existing: desired.totalExpectedRevisions - revisionsToCreate,
      toCreate: revisionsToCreate,
    },
    conflicts,
    isExecutable,
    summary,
  };
}
