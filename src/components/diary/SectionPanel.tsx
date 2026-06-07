"use client";

import { useEffect, useId, useRef } from "react";
import type { DiarySectionId } from "./types";
import { diarySections } from "./types";
import { PlacesContent } from "./PlacesContent";
import { StoriesContent } from "./StoriesContent";
import { TipsContent } from "./TipsContent";
import { BookTourContent } from "./BookTourContent";
import { WaveDivider } from "./WaveDivider";

type SectionPanelProps = {
  section: DiarySectionId;
  onClose: () => void;
};

export function SectionPanel({ section, onClose }: SectionPanelProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const meta = diarySections.find((s) => s.id === section)!;

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, section]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close page"
        className="absolute inset-0 bg-accent-blue-deep/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-paper shadow-panel sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-accent-blue/25 bg-tab-active px-4 py-3 sm:px-6">
          <h2 id={titleId} className="font-hand text-2xl text-accent-blue-deep sm:text-3xl">
            {meta.label}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="font-hand text-lg text-accent-blue-deep underline decoration-dotted decoration-accent-yellow underline-offset-4 hover:text-accent-blue"
          >
            close ✕
          </button>
        </div>

        <WaveDivider className="shrink-0 bg-tab-active text-accent-blue/35" />

        <div className="diary-panel-body overflow-y-auto">
          {section === "places" && <PlacesContent />}
          {section === "stories" && <StoriesContent />}
          {section === "before-going" && <TipsContent />}
          {section === "book" && <BookTourContent />}
        </div>
      </div>
    </div>
  );
}
