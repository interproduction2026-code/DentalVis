import React from 'react';
import { Container } from '@dentalvis/ui';

/**
 * Route-level loading boundary for DentalVis procedures and complex interactive views.
 * Provides immediate visual feedback during dynamic route resolution with shimmering
 * translucent Liquid Glass skeleton panels.
 */
export default function Loading() {
  return (
    <div className="py-10 space-y-12 relative overflow-hidden animate-pulse">
      {/* Soft Ambient Shimmer Orbs */}
      <div className="absolute top-10 left-1/4 w-[36rem] h-[36rem] bg-[#BFE9E2]/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 -right-20 w-[32rem] h-[32rem] bg-[#DCEFF5]/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Skeleton Hero Surface */}
        <div className="liquid-glass-primary rounded-3xl p-8 sm:p-12 space-y-6 max-w-4xl mx-auto shadow-md">
          <div className="w-40 h-6 rounded-full bg-[#145B59]/10" />
          <div className="w-3/4 h-10 sm:h-12 rounded-2xl bg-[#145B59]/15" />
          <div className="w-full h-20 rounded-xl bg-[#587477]/10" />
        </div>

        {/* Skeleton Content Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="liquid-glass-secondary rounded-3xl p-6 sm:p-7 space-y-4 shadow-sm"
            >
              <div className="w-full h-44 rounded-2xl bg-[#145B59]/10" />
              <div className="w-2/3 h-6 rounded-lg bg-[#145B59]/15" />
              <div className="w-full h-12 rounded-lg bg-[#587477]/10" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
