// apps/web/src/server/procedureRepository.ts
// DentalVis 2.0 — Server-Only Procedure Repository Provider
// Architecture Baseline v1.9.1 — Phase B4.3: Server-Side Database Wiring
//
// STRICT ARCHITECTURAL INVARIANTS:
// 1. Enforced Server-Only Boundary: 'server-only' ensures this module and its dependencies
//    (Prisma Client, PostgreSQL connection, database credentials) are NEVER bundled into client code.
// 2. Explicit Provider Selection via DENTALVIS_PROCEDURE_PROVIDER:
//    - Default / Unset: 'static' (serves canonical in-memory catalogue with 4 published procedures).
//    - Explicit 'database': serves DatabaseProcedureRepository (connecting to PostgreSQL).
// 3. Fail-Closed Error Policy:
//    - Invalid provider values throw a sanitized server-side error immediately.
//    - In database mode, connection/query errors throw sanitized DatabaseConnectionError;
//      they NEVER silently fall back to static catalogue data.
// 4. Zero Client Credential Exposure:
//    - Client components receive only serializable ProcedureDetail DTOs via Server Component props.

import 'server-only';
import { IProcedureRepository, getProcedureRepository as getStaticRepository } from '@dentalvis/common';
import { DatabaseProcedureRepository, prisma } from '@dentalvis/database';

export type ProcedureProviderType = 'static' | 'database';

/**
 * Custom error thrown when the DENTALVIS_PROCEDURE_PROVIDER configuration value is invalid.
 * Fails closed without exposing internal server secrets.
 */
export class InvalidProviderConfigurationError extends Error {
  constructor(invalidValue: string) {
    super(
      `[DentalVis Server Configuration Error] Unsupported DENTALVIS_PROCEDURE_PROVIDER="${invalidValue}". Supported values are "static" or "database".`
    );
    this.name = 'InvalidProviderConfigurationError';
  }
}

/**
 * Resolves the procedure repository provider from environment configuration.
 * Rules:
 * - Unset or empty -> 'static' (default)
 * - 'static' (case-insensitive) -> 'static'
 * - 'database' (case-insensitive) -> 'database'
 * - Any other string -> throws InvalidProviderConfigurationError (fails closed)
 */
export function resolveProcedureProvider(providerEnv?: string): ProcedureProviderType {
  const envVal = providerEnv ?? process.env.DENTALVIS_PROCEDURE_PROVIDER;

  if (!envVal || envVal.trim() === '') {
    return 'static';
  }

  const normalized = envVal.trim().toLowerCase();
  if (normalized === 'static') {
    return 'static';
  }

  if (normalized === 'database') {
    return 'database';
  }

  throw new InvalidProviderConfigurationError(envVal);
}

// Module-level singleton instance for DatabaseProcedureRepository to ensure connection pooling efficiency
let databaseRepoInstance: DatabaseProcedureRepository | null = null;

/**
 * Authoritative server-side factory returning the active IProcedureRepository implementation.
 *
 * In 'static' mode (default), delegates to StaticProcedureRepository in @dentalvis/common.
 * In 'database' mode, delegates to DatabaseProcedureRepository in @dentalvis/database, reusing
 * the global Prisma singleton.
 *
 * If DENTALVIS_PROCEDURE_PROVIDER is invalid, fails closed by throwing an error.
 */
export function getProcedureRepository(): IProcedureRepository {
  const provider = resolveProcedureProvider();

  if (provider === 'database') {
    if (!databaseRepoInstance) {
      databaseRepoInstance = new DatabaseProcedureRepository(prisma);
    }
    return databaseRepoInstance;
  }

  return getStaticRepository();
}
