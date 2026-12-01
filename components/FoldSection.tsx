"use client";

import type { ReactNode } from "react";

export default function FoldSection({
  id,
  label,
  title,
  intro,
  className = "",
  children,
  open = false,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <section id={id} className={`border-b border-gold/15 ${className}`}>
      <div className="mx-auto max-w-phi px-5 py-6 md:py-8">
        <details className="sec-fold group" open={open}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-3 [&::-webkit-details-marker]:hidden">
            <div>
              <span className="sec-label">{label}</span>
              <h2 className="mt-2 sec-title">{title}</h2>
              {intro && <div className="mt-4">{intro}</div>}
            </div>
            <svg className="fold-star shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C13.2 6.8 17.2 10.8 24 12C17.2 13.2 13.2 17.2 12 24C10.8 17.2 6.8 13.2 0 12C6.8 10.8 10.8 6.8 12 0Z" />
            </svg>
          </summary>
          <div className="fold-body">{children}</div>
        </details>
      </div>
    </section>
  );
}
