// apps/web/src/app/procedures/[slug]/page.tsx
// DentalVis 2.0 — Procedure Detail Server Component (RSC)
// Architecture Baseline v1.9.1 — Phase B4.5: Procedure Detail Route Integration

import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProcedureRepository } from '../../../server/procedureRepository';
import ProcedureDetailClientView from './ProcedureDetailClientView';

interface ProcedurePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Ensure dynamic rendering when requested at runtime
export const dynamic = 'force-dynamic';

/**
 * Generate static params based on currently published procedures from the active repository provider.
 * Under default static mode: returns the 4 published baseline procedures.
 * Under database mode: returns [] (0 approved procedures), preventing any draft content from being baked into static builds.
 */
export async function generateStaticParams() {
  const repository = getProcedureRepository();
  const publishedProcedures = await repository.getVisibleProcedures();
  return publishedProcedures.map((p) => ({
    slug: p.slug,
  }));
}

/**
 * Generate SEO metadata strictly for visible, published procedures.
 * Fails closed for unpublished drafts or missing slugs, returning safe fallback metadata without leaking draft titles.
 */
export async function generateMetadata({ params }: ProcedurePageProps): Promise<Metadata> {
  const { slug } = await params;
  const repository = getProcedureRepository();
  const procedure = await repository.getVisibleProcedureBySlug(slug);

  if (!procedure) {
    return {
      title: 'Procedure Not Found | DentalVis',
      description: 'The requested dental procedure guide is not available.',
    };
  }

  return {
    title: `${procedure.titleEn} | DentalVis Educational Guide`,
    description: procedure.summaryEn,
    alternates: {
      canonical: `/procedures/${procedure.slug}`,
    },
    openGraph: {
      title: `${procedure.titleEn} | DentalVis`,
      description: procedure.summaryEn,
      type: 'article',
    },
  };
}

export default async function ProcedureDetailPage({ params }: ProcedurePageProps) {
  const { slug } = await params;
  const repository = getProcedureRepository();

  // 1. Strict publication gating: resolve requested slug through active repository contract
  const procedure = await repository.getVisibleProcedureBySlug(slug);
  if (!procedure) {
    notFound();
  }

  // 2. Retrieve related published procedures from the active repository
  const allVisible = await repository.getVisibleProcedures();
  const relatedProcedures = allVisible
    .filter((p) => p.id !== procedure.id)
    .slice(0, 3);

  // 3. Pass serializable DTOs to interactive client view
  return (
    <ProcedureDetailClientView
      procedure={procedure}
      relatedProcedures={relatedProcedures}
    />
  );
}
