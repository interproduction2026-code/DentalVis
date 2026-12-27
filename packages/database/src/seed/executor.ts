// packages/database/src/seed/executor.ts
// Architecture Baseline v1.9.1 — Phase B3.4.3 Guarded Execution Pathway
//
// STRICT SAFETY INVARIANTS:
// 1. Production seeding is strictly rejected.
// 2. Requires explicit CLI flag: --execute.
// 3. Requires explicit environment variable: DENTALVIS_ALLOW_SEED=true.
// 4. Requires explicit interactive confirmation or --yes.
// 5. Verifies database identity (must match dedicated development whitelist).
// 6. Uses single atomic transaction with PostgreSQL advisory serialization locks acquired before any write.
// 7. Enforces DRAFT status, 0 fake approvals, null publishedRevisionId.
// 8. Protects existing manual revisions, advanced revisions, and publications from overwrite.

import { ContentLanguage, ContentStatus, PrismaClient, UserRole } from '@prisma/client';
import {
  DENTALVIS_SEED_ADVISORY_LOCK_BIGINT,
  SYSTEM_AUTHOR_EMAIL,
  SYSTEM_AUTHOR_ID,
  SYSTEM_AUTHOR_NAME,
  SYSTEM_AUTHOR_PASSWORD_SENTINEL,
} from './constants';
import { buildDesiredSeedPayload } from './payload';
import {
  classifyPrismaError,
  inspectDatabaseIdentity,
  planSeed,
  validateDatabaseIdentity,
} from './planner';
import { SeedCliOptions } from './types';

export class SeedExecutionBlockedError extends Error {
  constructor(message: string) {
    super(`[SEED_EXECUTION_BLOCKED] ${message}`);
    this.name = 'SeedExecutionBlockedError';
  }
}

/**
 * Executes database seed with strict multi-layered safeguards.
 * Must NEVER be called during dry-run / planning milestones.
 */
export async function executeSeed(
  prisma: PrismaClient,
  options: SeedCliOptions
): Promise<void> {
  // Safeguard 1: Mode verification
  if (options.mode !== 'execute') {
    throw new SeedExecutionBlockedError('Cannot execute seed when mode is not "execute".');
  }

  // Safeguard 2: Environment variable guard
  if (!options.allowSeedEnv) {
    throw new SeedExecutionBlockedError(
      'Execution blocked: DENTALVIS_ALLOW_SEED=true environment variable is required.'
    );
  }

  // Safeguard 3: Production rejection (zero exceptions)
  if (options.isProduction || process.env.NODE_ENV === 'production') {
    throw new SeedExecutionBlockedError(
      'CRITICAL: Seed execution is strictly prohibited in production environment.'
    );
  }

  // Safeguard 4: Database Identity & Whitelist Verification
  let dbIdentity;
  try {
    dbIdentity = await inspectDatabaseIdentity(prisma);
  } catch (err) {
    throw classifyPrismaError(err);
  }

  const identityValidation = validateDatabaseIdentity(dbIdentity);
  if (!identityValidation.isValid) {
    throw new SeedExecutionBlockedError(
      `Database identity rejected: ${identityValidation.rejectionReason}`
    );
  }

  // Safeguard 5: Pre-flight plan and conflict verification
  const plan = await planSeed(prisma);
  if (!plan.isExecutable) {
    const blocking = plan.conflicts.filter((c) => c.severity === 'BLOCKING');
    throw new SeedExecutionBlockedError(
      `Execution blocked by ${blocking.length} critical data conflicts: ` +
        blocking.map((b) => b.message).join('; ')
    );
  }

  console.log(`\n======================================================`);
  console.log(
    `AUTHORIZED SEED EXECUTION: TARGET = ${dbIdentity.currentDatabase} (user: ${dbIdentity.currentUser}) @ ${dbIdentity.serverAddr || 'local'}:${dbIdentity.serverPort}`
  );
  console.log(`======================================================\n`);

  const desired = buildDesiredSeedPayload();

  // Safeguard 6: Atomic transactional execution with PostgreSQL advisory serialization lock
  await prisma.$transaction(
    async (tx) => {
      // Concurrency & Serialization Defense: Acquire PostgreSQL transaction-level advisory lock
      // Executed via Prisma row-returning query API ($queryRaw) BEFORE any seed mutations.
      // Cast to ::text is required in Prisma 6 because PostgreSQL void return types cannot be deserialized directly.
      // BigInt lock ID is passed parameterized through tagged template to eliminate SQL injection risks.
      // Silent catch is removed: failure to acquire the advisory lock aborts transaction and fails closed.
      try {
        await tx.$queryRaw<Array<{ pg_advisory_xact_lock: string }>>`
          SELECT pg_advisory_xact_lock(${DENTALVIS_SEED_ADVISORY_LOCK_BIGINT})::text;
        `;
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        throw new Error(`Failed to acquire PostgreSQL advisory transaction lock for seed execution: ${errorMsg}`);
      }

      // 1. Inactive System Author
      const systemAuthor = await tx.user.upsert({
        where: { email: SYSTEM_AUTHOR_EMAIL },
        update: {
          isActive: false,
          deactivatedAt: new Date(),
        },
        create: {
          id: SYSTEM_AUTHOR_ID,
          email: SYSTEM_AUTHOR_EMAIL,
          passwordHash: SYSTEM_AUTHOR_PASSWORD_SENTINEL,
          fullName: SYSTEM_AUTHOR_NAME,
          role: UserRole.CLINICAL_AUTHOR,
          isActive: false,
          deactivatedAt: new Date(),
        },
      });

      // 2. 15 Clinical Departments
      const deptIdMap = new Map<string, string>();
      for (const dept of desired.departments) {
        const createdDept = await tx.department.upsert({
          where: { code: dept.code },
          update: {
            nameEn: dept.nameEn,
            nameTa: dept.nameTa,
            descriptionEn: dept.descriptionEn,
            descriptionTa: dept.descriptionTa,
          },
          create: {
            id: dept.id,
            code: dept.code,
            nameEn: dept.nameEn,
            nameTa: dept.nameTa,
            descriptionEn: dept.descriptionEn,
            descriptionTa: dept.descriptionTa,
          },
        });
        deptIdMap.set(dept.code, createdDept.id);
      }

      // 3. 6 Canonical Explore Categories
      const catIdMap = new Map<string, string>();
      for (const cat of desired.exploreCategories) {
        const createdCat = await tx.exploreCategory.upsert({
          where: { slug: cat.slug },
          update: {
            titleEn: cat.titleEn,
            titleTa: cat.titleTa,
            descriptionEn: cat.descriptionEn,
            descriptionTa: cat.descriptionTa,
            iconName: cat.iconName,
          },
          create: {
            id: cat.id,
            slug: cat.slug,
            titleEn: cat.titleEn,
            titleTa: cat.titleTa,
            descriptionEn: cat.descriptionEn,
            descriptionTa: cat.descriptionTa,
            iconName: cat.iconName,
          },
        });
        catIdMap.set(cat.slug, createdCat.id);
      }

      // 4. 48 Procedures, Relationships, Bilingual Translations & Revisions
      for (const proc of desired.procedures) {
        // Upsert Procedure Core Record
        const createdProc = await tx.procedure.upsert({
          where: { slug: proc.slug },
          update: {
            code: proc.code,
          },
          create: {
            id: proc.id,
            slug: proc.slug,
            code: proc.code,
          },
        });

        // Primary Department
        const primaryDeptId = deptIdMap.get(proc.primaryDepartmentCode);
        if (primaryDeptId) {
          await tx.procedureDepartment.upsert({
            where: {
              procedureId_departmentId: {
                procedureId: createdProc.id,
                departmentId: primaryDeptId,
              },
            },
            update: { isPrimary: true },
            create: {
              procedureId: createdProc.id,
              departmentId: primaryDeptId,
              isPrimary: true,
            },
          });
        }

        // Secondary Departments
        for (const secCode of proc.secondaryDepartmentCodes) {
          const secDeptId = deptIdMap.get(secCode);
          if (secDeptId) {
            await tx.procedureDepartment.upsert({
              where: {
                procedureId_departmentId: {
                  procedureId: createdProc.id,
                  departmentId: secDeptId,
                },
              },
              update: { isPrimary: false },
              create: {
                procedureId: createdProc.id,
                departmentId: secDeptId,
                isPrimary: false,
              },
            });
          }
        }

        // Canonical Explore Categories
        for (const catSlug of proc.canonicalExploreCategorySlugs) {
          const catId = catIdMap.get(catSlug);
          if (catId) {
            await tx.procedureExploreCategory.upsert({
              where: {
                procedureId_exploreCategoryId: {
                  procedureId: createdProc.id,
                  exploreCategoryId: catId,
                },
              },
              update: {},
              create: {
                procedureId: createdProc.id,
                exploreCategoryId: catId,
              },
            });
          }
        }

        // Bilingual Translation Anchors & Revisions (Strictly DRAFT, 0 Approvals)
        for (const lang of ['en', 'ta'] as const) {
          const existingTranslation = await tx.procedureTranslation.findUnique({
            where: {
              procedureId_language: {
                procedureId: createdProc.id,
                language: lang === 'en' ? ContentLanguage.en : ContentLanguage.ta,
              },
            },
            include: {
              revisions: true,
            },
          });

          if (!existingTranslation) {
            // Safe Initial Ingestion: Create Translation Anchor (DRAFT)
            await tx.procedureTranslation.create({
              data: {
                procedureId: createdProc.id,
                language: lang === 'en' ? ContentLanguage.en : ContentLanguage.ta,
                currentStatus: ContentStatus.DRAFT,
                publishedRevisionId: null,
              },
            });

            // Create Initial Revision 1
            await tx.procedureRevision.create({
              data: {
                procedureId: createdProc.id,
                language: lang === 'en' ? ContentLanguage.en : ContentLanguage.ta,
                revisionNumber: 1,
                title: lang === 'en' ? proc.titleEn : proc.titleTa,
                slug: proc.slug,
                summary: lang === 'en' ? proc.summaryEn : proc.summaryTa,
                overviewHtml: lang === 'en' ? proc.overviewHtmlEn : proc.overviewHtmlTa,
                snapshotData:
                  lang === 'en'
                    ? (proc.snapshotDataEn as any)
                    : (proc.snapshotDataTa as any),
                contentHash: lang === 'en' ? proc.contentHashEn : proc.contentHashTa,
                sanitizerVersion: 'DOMPurify-3.2',
                authorId: systemAuthor.id,
                coverMediaId: null,
                model3DMediaId: null,
              },
            });
          }
          // Editorial Protection: If translation already exists, it is untouched.
        }
      }
    },
    { timeout: 60000, maxWait: 15000 }
  );

  console.log('✅ Seed execution completed successfully inside atomic transaction.');
}
