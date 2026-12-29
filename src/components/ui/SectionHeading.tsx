import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  children?: ReactNode;
  /** Link or controls aligned opposite the title on wide screens. */
  aside?: ReactNode;
}

export const SectionHeading = ({ title, children, aside }: SectionHeadingProps) => (
  <div className="reveal mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between md:gap-8">
    <div className="max-w-2xl">
      <h2 className="text-title leading-[1.08] font-semibold tracking-[-0.03em] text-balance">{title}</h2>
      {children && <p className="mt-4 max-w-[58ch] text-lg text-mute">{children}</p>}
    </div>
    {aside && <div className="shrink-0">{aside}</div>}
  </div>
);
