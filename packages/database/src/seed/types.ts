// packages/database/src/seed/types.ts
// Architecture Baseline v1.9.1 — Phase B3.4.2 Seed Planning & Safe Tooling Types

export interface SeedCliOptions {
  mode: 'plan' | 'execute';
  allowSeedEnv: boolean;
  isProduction: boolean;
  yes: boolean;
}

export interface DatabaseIdentity {
  currentDatabase: string;
  currentUser: string;
  serverAddr: string | null;
  serverPort: number;
}

export interface DesiredDepartment {
  id: string;
  code: string;
  nameEn: string;
  nameTa: string;
  descriptionEn?: string;
  descriptionTa?: string;
}

export interface DesiredExploreCategory {
  id: string;
  slug: string;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  iconName: string;
}

export interface DesiredProcedure {
  id: string;
  slug: string;
  code: string;
  primaryDepartmentCode: string;
  secondaryDepartmentCodes: string[];
  canonicalExploreCategorySlugs: string[];
  rawExploreCategorySlugs: string[];
  governanceTier?: string;
  durationMinutes?: number;
  anesthesiaType?: string;
  has3DModel: boolean;
  model3DId?: string;
  interactiveStepsCount: number;
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  overviewHtmlEn: string;
  overviewHtmlTa: string;
  contentHashEn: string;
  contentHashTa: string;
  snapshotDataEn: Record<string, unknown>;
  snapshotDataTa: Record<string, unknown>;
}

export interface DesiredSeedPayload {
  departments: DesiredDepartment[];
  exploreCategories: DesiredExploreCategory[];
  procedures: DesiredProcedure[];
  totalExpectedProcedureDepartments: number;
  totalExpectedProcedureExploreCategories: number;
  totalExpectedTranslations: number;
  totalExpectedRevisions: number;
}

export interface SeedConflict {
  type:
    | 'IDENTITY_MISMATCH'
    | 'DATABASE_IDENTITY_REJECTED'
    | 'MANUAL_REVISION_MODIFIED'
    | 'HIGHER_REVISION_EXISTS'
    | 'ALREADY_PUBLISHED'
    | 'FOREIGN_KEY_MISSING'
    | 'DATABASE_UNREACHABLE';
  message: string;
  entity: string;
  identifier: string;
  severity: 'BLOCKING' | 'WARNING';
}

export interface SeedPlanReport {
  mode: 'plan' | 'execute';
  timestamp: string;
  databaseIdentity?: DatabaseIdentity;
  systemAuthorStatus: 'EXISTS' | 'NEEDS_CREATION';
  departments: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  exploreCategories: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  procedures: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  procedureDepartments: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  procedureExploreCategories: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  translations: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  revisions: {
    desired: number;
    existing: number;
    toCreate: number;
  };
  conflicts: SeedConflict[];
  isExecutable: boolean;
  summary: string;
}
