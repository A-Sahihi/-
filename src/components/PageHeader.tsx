import type { ReactNode } from 'react';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <section className="border-b border-neutral-800/80 bg-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 lg:py-12 space-y-5">
        <Breadcrumb items={breadcrumbs} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-[#D4AF37]">{eyebrow}</p>
            <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-[#F5F5F5] leading-snug">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.9]">
              {description}
            </p>
          </div>

          {actions && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
