// packages/database/prisma/seed-env.ts
// Single Source of Truth (Architecture Baseline v1.9.1 / Phase B3.5.2):
// The root repository .env is the single authoritative environment configuration.
// Subpackage environment files (packages/database/.env) are strictly prohibited and never loaded.
//
// CRITICAL: This module MUST be imported before any '@prisma/client' import across the seed pipeline,
// so that process.env.DATABASE_URL is established from the authoritative root .env BEFORE
// @prisma/client's internal module initialization attempts to locate any local directory .env.

import fs from 'fs';
import path from 'path';

export function findRootRepositoryDir(startDir: string = process.cwd()): string | null {
  let current = path.resolve(startDir);
  while (current !== path.dirname(current)) {
    const pkgPath = path.join(current, 'package.json');
    if (fs.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
        if (pkg.name === 'dentalvis') {
          return current;
        }
      } catch {
        // Continue searching upwards
      }
    }
    current = path.dirname(current);
  }
  return null;
}

export function loadRootEnvIfPresent(): void {
  const rootDir = findRootRepositoryDir(process.cwd()) || findRootRepositoryDir(__dirname);
  if (!rootDir) {
    throw new Error('Unable to locate DentalVis root repository directory.');
  }

  const rootEnvPath = path.join(rootDir, '.env');
  if (fs.existsSync(rootEnvPath)) {
    if (typeof process.loadEnvFile === 'function') {
      try {
        // Node.js process.loadEnvFile populates process.env from root .env without overwriting external vars
        process.loadEnvFile(rootEnvPath);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`[seed] Warning: Failed to parse root .env at ${rootEnvPath}: ${msg}`);
      }
    }
  } else {
    throw new Error(`Authoritative root .env file not found at ${rootEnvPath}. Cannot proceed safely.`);
  }
}

// Execute immediately upon module evaluation:
loadRootEnvIfPresent();
