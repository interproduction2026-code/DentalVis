// apps/web/src/app/explore/[category]/page.tsx
// DentalVis 2.0 — Explore Specialty / Category Detail Route (RSC)
// Architecture Baseline v1.9.1 — Phase B4.4: Explore Route Integration

import React from 'react';
import { notFound } from 'next/navigation';
import { getProcedureRepository } from '@/server/procedureRepository';
import DepartmentOrCategoryClientView from './CategoryClientView';

interface ExploreDetailPageProps {
  params: Promise<{
    category: string;
  }>;
}

export const dynamic = 'force-dynamic';

export default async function ExploreDetailPage({ params }: ExploreDetailPageProps) {
  const { category: slug } = await params;
  const repository = getProcedureRepository();

  // 1. Check if the slug corresponds to one of the 15 canonical clinical departments
  const department = await repository.getDepartmentBySlugOrCode(slug);
  if (department) {
    const relatedProcedures = await repository.getVisibleProceduresByDepartment(department.code);
    return (
      <DepartmentOrCategoryClientView
        itemType="department"
        department={department}
        relatedProcedures={relatedProcedures}
      />
    );
  }

  // 2. Backward compatibility: check if the slug corresponds to an explore symptom category
  const category = await repository.getExploreCategoryBySlug(slug);
  if (category) {
    const visibleProcedures = await repository.getVisibleProcedures();
    const relatedProcedures = visibleProcedures.filter((p) =>
      p.exploreCategorySlugs.includes(category.slug)
    );
    return (
      <DepartmentOrCategoryClientView
        itemType="category"
        category={category}
        relatedProcedures={relatedProcedures}
      />
    );
  }

  // 3. If neither department nor category exists, return clean 404
  notFound();
}
