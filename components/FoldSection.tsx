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
          <summary className="cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden">
            <span className="sec-label">{label}</span>
            <div className="mt-2 flex items-center gap-3">
              <h2 className="sec-title">{title}</h2>
              <svg className="fold-star shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C13.2 6.8 17.2 10.8 24 12C17.2 13.2 13.2 17.2 12 24C10.8 17.2 6.8 13.2 0 12C6.8 10.8 10.8 6.8 12 0Z" />
              </svg>
            </div>
            {intro && <div className="mt-4">{intro}</div>}
          </summary>
          <div className="fold-body">{children}</div>
        </details>
      </div>
    </section>
  );
}
