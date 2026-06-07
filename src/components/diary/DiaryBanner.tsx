"use client";

import type { DiarySectionId } from "./types";
import { diarySections } from "./types";

type DiaryBannerProps = {
  active: DiarySectionId | null;
  onSelect: (id: DiarySectionId) => void;
};

export function DiaryBanner({ active, onSelect }: DiaryBannerProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-accent-blue/30 bg-accent-blue-deep shadow-md">
      <div className="mx-auto max-w-3xl px-2 pt-3 sm:px-3">
        <p className="mb-2 text-center font-hand text-sm text-yellow-200">
          — open a page —
        </p>
        <nav
          className="flex items-end justify-center gap-1 sm:gap-2"
          aria-label="Journal sections"
        >
          {diarySections.map((section) => {
            const isActive = active === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelect(section.id)}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative font-hand text-base transition sm:text-lg",
                  "rounded-t-lg border border-b-0 px-3 py-2 sm:px-4 sm:py-2.5",
                  isActive
                    ? "z-10 -mb-px border-accent-yellow/60 bg-tab-active text-ink shadow-page"
                    : "border-accent-blue/30 bg-tab-idle text-ink hover:bg-paper hover:text-accent-blue-deep",
                ].join(" ")}
              >
                <span className="sm:hidden">
                  {section.tabShort ?? section.tab}
                </span>
                <span className="hidden min-[480px]:inline">{section.tab}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
