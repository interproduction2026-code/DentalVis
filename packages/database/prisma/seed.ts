// packages/database/prisma/seed.ts
// DentalVis — Safe Seed Tooling & Planning Runner
// Architecture Baseline v1.9.1 — Phase B3.4.2 Seed Implementation & Dry-Run Validation
//
// STRICT SAFETY INVARIANTS:
// 1. DEFAULT EXECUTION MODE IS READ-ONLY PLANNING (DRY-RUN).
// 2. Planning mode issues read-only queries only (no INSERT/UPDATE/DELETE/tx rollback).
// 3. Execution mode (--execute) is strictly gated:
//    - DENTALVIS_ALLOW_SEED=true is mandatory.
//    - Production is unconditionally prohibited.
//    - Terminal confirmation required without --yes.
//    - Database identity is strictly checked against authorized development whitelist.

// Single Source of Truth (Architecture Baseline v1.9.1 / Phase B3.5.2):
// The root repository .env is the single authoritative environment configuration.
// Subpackage environment files (packages/database/.env) are strictly prohibited and never loaded.
import './seed-env';
export { findRootRepositoryDir, loadRootEnvIfPresent } from './seed-env';

import readline from 'readline';
import { PrismaClient } from '@prisma/client';
import { executeSeed, planSeed, SeedCliOptions } from '../src/seed';

const prisma = new PrismaClient();

function parseCliArgs(): SeedCliOptions {
  const args = process.argv.slice(2);

  const hasExecute = args.includes('--execute');
  const hasPlan = args.includes('--plan') || args.includes('--dry-run');
  const hasYes = args.includes('--yes') || args.includes('-y');

  const isProduction = process.env.NODE_ENV === 'production';
  const allowSeedEnv = process.env.DENTALVIS_ALLOW_SEED === 'true';

  // Default mode is strictly 'plan'
  const mode: 'plan' | 'execute' = hasExecute && !hasPlan ? 'execute' : 'plan';

  return {
    mode,
    allowSeedEnv,
    isProduction,
    yes: hasYes,
  };
}

async function promptInteractiveConfirmation(questionText: string): Promise<boolean> {
  // If stdin is not a TTY (non-interactive environment) and --yes was not provided, fail safely.
  if (!process.stdin.isTTY) {
    console.error(
      '❌ Execution blocked: Non-interactive terminal detected without --yes flag. Failing safely.'
    );
    return false;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(`${questionText} (yes/no): `, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase() === 'yes');
    });
  });
}

async function main(): Promise<void> {
  const options = parseCliArgs();

  console.log(`\n======================================================`);
  console.log(`DentalVis Seed Tool — Architecture Baseline v1.9.1`);
  console.log(`Mode: ${options.mode.toUpperCase()}`);
  console.log(`======================================================\n`);

  if (options.mode === 'plan') {
    console.log(`Executing read-only planning dry-run (0 database writes)...`);
    const plan = await planSeed(prisma);
    console.log(`\n${plan.summary}\n`);

    if (plan.conflicts.length > 0) {
      console.log(`Detected ${plan.conflicts.length} conflict(s):`);
      plan.conflicts.forEach((c) => {
        const icon = c.severity === 'BLOCKING' ? '❌ [BLOCKING]' : '⚠️ [WARNING]';
        console.log(`  ${icon} ${c.entity} (${c.identifier}): ${c.message}`);
      });
      console.log('');
    }

    if (!plan.isExecutable) {
      console.error(`❌ Plan has blocking conflicts. Seed execution cannot proceed.`);
      process.exit(1);
    } else {
      console.log(`✅ Plan is valid and executable.`);
      console.log(
        `ℹ️  To execute, explicit authorization and flags (--execute + DENTALVIS_ALLOW_SEED=true) are required.`
      );
    }
    return;
  }

  // Execution pathway
  if (options.mode === 'execute') {
    if (!options.allowSeedEnv) {
      console.error(
        `❌ Execution blocked: DENTALVIS_ALLOW_SEED=true environment variable is required.`
      );
      process.exit(1);
    }

    if (options.isProduction) {
      console.error(`❌ Execution blocked: Seeding in production is strictly prohibited.`);
      process.exit(1);
    }

    console.log(`Generating pre-execution plan and validating database identity...`);
    const plan = await planSeed(prisma);

    if (!plan.isExecutable) {
      console.error(`❌ Execution blocked by pre-flight plan conflicts.`);
      process.exit(1);
    }

    console.log(`\nTarget Database: ${plan.databaseIdentity?.currentDatabase} (user: ${plan.databaseIdentity?.currentUser})`);
    console.log(`Target Server:   ${plan.databaseIdentity?.serverAddr || 'local'}:${plan.databaseIdentity?.serverPort}`);
    console.log(`Planned Creates: ${plan.procedures.toCreate} procedures, ${plan.departments.toCreate} depts, ${plan.exploreCategories.toCreate} categories, ${plan.translations.toCreate} translations, ${plan.revisions.toCreate} revisions.`);
    console.log(`Preserved Data:  ${plan.conflicts.filter(c => c.severity === 'WARNING').length} existing records/revisions will be preserved.\n`);

    // Interactive Terminal Confirmation
    if (!options.yes) {
      const confirmed = await promptInteractiveConfirmation(
        '⚠️  Do you authorize executing the seed transaction against the local development database?'
      );

      if (!confirmed) {
        console.log('⛔ Seed execution aborted by user.');
        process.exit(0);
      }
    } else {
      console.log('ℹ️  Interactive prompt bypassed via --yes flag (all authorization gates verified).');
    }

    console.log(`Executing authorized database seed...`);
    await executeSeed(prisma, options);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('Seed tool failed with error:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
