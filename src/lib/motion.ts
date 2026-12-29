import type { CSSProperties } from 'react';

/** Position in a staggered group; `.reveal` and `.enter` turn it into a delay. */
export const stagger = (index: number): CSSProperties => ({ '--i': index }) as CSSProperties;

export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
