// packages/database/src/seed/payload.ts
// Architecture Baseline v1.9.1 — Phase B3.4 Static Catalogue to Relational Payload Builder

import crypto from 'crypto';
import {
  CANONICAL_DEPARTMENTS,
  CANONICAL_EXPLORE_CATEGORIES,
  CANONICAL_PROCEDURES,
  CLINICAL_DISCLAIMER_EN,
  CLINICAL_DISCLAIMER_TA,
} from '@dentalvis/common';
import { DesiredProcedure, DesiredSeedPayload } from './types';

/**
 * Computes deterministic RFC 8785-like canonical JSON string.
 * Recursively sorts object keys and serializes primitive arrays deterministically.
 */
export function canonicalJsonStringify(obj: unknown): string {
  if (obj === null || typeof obj !== 'object') {
    return JSON.stringify(obj);
  }
  if (Array.isArray(obj)) {
    return '[' + obj.map(canonicalJsonStringify).join(',') + ']';
  }
  const record = obj as Record<string, unknown>;
  const sortedKeys = Object.keys(record).sort();
  return (
    '{' +
    sortedKeys
      .map((k) => JSON.stringify(k) + ':' + canonicalJsonStringify(record[k]))
      .join(',') +
    '}'
  );
}

/**
 * Computes a SHA-256 hex digest of the canonical JSON string.
 */
export function computeSnapshotContentHash(snapshot: Record<string, unknown>): string {
  const canon = canonicalJsonStringify(snapshot);
  return crypto.createHash('sha256').update(canon, 'utf8').digest('hex');
}

/**
 * Builds the complete desired seed payload from the authoritative static catalogue.
 * Strictly adheres to B3.3.2 reconciliation decisions:
 * - 15 departments
 * - 6 canonical Explore categories
 * - 48 unique procedures
 * - 99 procedure-department relationships (48 primary + 51 secondary)
 * - 52 valid canonical procedure-category relationships
 * - 96 translations (all DRAFT, publishedRevisionId = null)
 * - 96 revisions (revisionNumber = 1, authorId = system author, model3DMediaId = null, coverMediaId = null)
 * - Preserves 12 invalid legacy category tags in snapshotData only
 */
export function buildDesiredSeedPayload(): DesiredSeedPayload {
  const canonicalCategorySlugSet = new Set(
    CANONICAL_EXPLORE_CATEGORIES.map((cat) => cat.slug)
  );

  let totalProcedureDepartments = 0;
  let totalProcedureExploreCategories = 0;

  const procedures: DesiredProcedure[] = CANONICAL_PROCEDURES.map((proc) => {
    const rawCategories = proc.exploreCategorySlugs || [];
    const canonicalCategories = rawCategories.filter((slug) =>
      canonicalCategorySlugSet.has(slug)
    );

    const primaryDept = proc.primaryDepartmentCode || 'GENL';
    const secondaryDepts = proc.secondaryDepartmentCodes || [];

    // ProcedureDepartment count: 1 primary + N secondary
    totalProcedureDepartments += 1 + secondaryDepts.length;
    // ProcedureExploreCategory count: only valid canonical categories
    totalProcedureExploreCategories += canonicalCategories.length;

    // Build English Immutable Snapshot
    const snapshotDataEn: Record<string, unknown> = {
      procedureId: proc.id,
      language: 'en',
      revisionNumber: 1,
      title: proc.titleEn,
      slug: proc.slug,
      summary: proc.summaryEn,
      overviewHtml: proc.overviewHtmlEn,
      governanceTier: proc.governanceTier,
      durationMinutes: proc.durationMinutes,
      anesthesiaType: proc.anesthesiaType,
      disclaimer: CLINICAL_DISCLAIMER_EN,
      has3DModel: proc.has3DModel,
      model3DId: proc.model3DId,
      interactiveStepsCount: proc.interactiveStepsCount,
      exploreCategorySlugs: rawCategories, // Preserves legacy tags
      primaryDepartmentCode: primaryDept,
      secondaryDepartmentCodes: secondaryDepts,
    };

    // Build Tamil Immutable Snapshot (100% independent language content)
    const snapshotDataTa: Record<string, unknown> = {
      procedureId: proc.id,
      language: 'ta',
      revisionNumber: 1,
      title: proc.titleTa,
      slug: proc.slug,
      summary: proc.summaryTa,
      overviewHtml: proc.overviewHtmlTa,
      governanceTier: proc.governanceTier,
      durationMinutes: proc.durationMinutes,
      anesthesiaType: proc.anesthesiaType,
      disclaimer: CLINICAL_DISCLAIMER_TA,
      has3DModel: proc.has3DModel,
      model3DId: proc.model3DId,
      interactiveStepsCount: proc.interactiveStepsCount,
      exploreCategorySlugs: rawCategories, // Preserves legacy tags
      primaryDepartmentCode: primaryDept,
      secondaryDepartmentCodes: secondaryDepts,
    };

    const contentHashEn = computeSnapshotContentHash(snapshotDataEn);
    const contentHashTa = computeSnapshotContentHash(snapshotDataTa);

    return {
      id: proc.id,
      slug: proc.slug,
      code: proc.code,
      primaryDepartmentCode: primaryDept,
      secondaryDepartmentCodes: secondaryDepts,
      canonicalExploreCategorySlugs: canonicalCategories,
      rawExploreCategorySlugs: rawCategories,
      governanceTier: proc.governanceTier,
      durationMinutes: proc.durationMinutes,
      anesthesiaType: proc.anesthesiaType,
      has3DModel: proc.has3DModel,
      model3DId: proc.model3DId,
      interactiveStepsCount: proc.interactiveStepsCount,
      titleEn: proc.titleEn,
      titleTa: proc.titleTa,
      summaryEn: proc.summaryEn,
      summaryTa: proc.summaryTa,
      overviewHtmlEn: proc.overviewHtmlEn,
      overviewHtmlTa: proc.overviewHtmlTa,
      contentHashEn,
      contentHashTa,
      snapshotDataEn,
      snapshotDataTa,
    };
  });

  return {
    departments: CANONICAL_DEPARTMENTS.map((dept) => ({
      id: dept.id,
      code: dept.code,
      nameEn: dept.nameEn,
      nameTa: dept.nameTa,
      descriptionEn: dept.descriptionEn,
      descriptionTa: dept.descriptionTa,
    })),
    exploreCategories: CANONICAL_EXPLORE_CATEGORIES.map((cat) => ({
      id: cat.id,
      slug: cat.slug,
      titleEn: cat.titleEn,
      titleTa: cat.titleTa,
      descriptionEn: cat.descriptionEn,
      descriptionTa: cat.descriptionTa,
      iconName: cat.iconName,
    })),
    procedures,
    totalExpectedProcedureDepartments: totalProcedureDepartments,
    totalExpectedProcedureExploreCategories: totalProcedureExploreCategories,
    totalExpectedTranslations: procedures.length * 2, // 48 * 2 = 96
    totalExpectedRevisions: procedures.length * 2,    // 48 * 2 = 96
  };
}
