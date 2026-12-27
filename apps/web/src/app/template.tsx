import React from 'react';

/**
 * Route-level transition boundary for Next.js App Router.
 * Re-mounts on every route navigation to provide an Apple-inspired fluid entrance.
 * Pure CSS hardware-accelerated transforms (opacity, translateY, subtle scale)
 * with zero layout shift and automatic prefers-reduced-motion compatibility.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-page-enter w-full">
      {children}
    </div>
  );
}
