'use client';

import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';

/**
 * Premium smooth scrolling via Lenis. Disabled entirely under reduced motion
 * (native scroll + assistive tech never fought). Note: we intentionally do NOT
 * wrap the tree in <MotionConfig reducedMotion="user"> — that setting freezes
 * opacity/transform at their initial values under reduced motion, which would
 * hide entrance-animated content. The subtle JS entrances are short and calm;
 * CSS transitions are already neutralised by the reduced-motion @media rule.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      }}
    >
      {children}
    </ReactLenis>
  );
}
