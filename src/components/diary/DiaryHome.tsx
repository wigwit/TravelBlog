"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { DiaryBanner } from "./DiaryBanner";
import { SectionPanel } from "./SectionPanel";
import { WaveDivider } from "./WaveDivider";
import type { DiarySectionId } from "./types";

export function DiaryHome() {
  const [openSection, setOpenSection] = useState<DiarySectionId | null>(null);

  const handleSelect = (id: DiarySectionId) => {
    setOpenSection(id);
  };

  const handleClose = () => {
    setOpenSection(null);
  };

  return (
    <>
      <DiaryBanner active={openSection} onSelect={handleSelect} />

      <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <article className="ruled-paper shadow-page px-6 py-10 sm:px-10 sm:pl-16">
          <p className="font-hand text-lg text-ink-faint">{site.region}</p>
          <h1 className="mt-2 font-hand text-4xl leading-tight text-ink sm:text-5xl">
            {site.diaryTitle}
          </h1>
          <p className="mt-1 font-hand text-2xl text-ink-muted">
            — {site.author}
          </p>

          <WaveDivider className="my-8" />

          <p className="diary-note text-lg leading-loose">{site.coverNote}</p>

          <p className="mt-8 font-hand text-lg text-ink-faint">
            started {site.startedYear} · still adding pages
          </p>

          <p className="mt-10 font-hand text-base text-ink-muted">
            Pick a tab above to open a page. Press{" "}
            <kbd className="rounded border border-accent-blue/30 bg-tab-idle px-1.5 py-0.5 font-sans text-xs text-ink">
              Esc
            </kbd>{" "}
            to close.
          </p>
        </article>

        <footer className="mt-12 text-center">
          <WaveDivider className="mx-auto mb-8 max-w-xs" />
          <button
            type="button"
            onClick={() => handleSelect("book")}
            className="font-hand text-xl text-accent-blue-deep underline decoration-wavy decoration-accent-yellow underline-offset-4 hover:text-accent-blue"
          >
            Book a tour with me →
          </button>
        </footer>
      </main>

      {openSection && (
        <SectionPanel section={openSection} onClose={handleClose} />
      )}
    </>
  );
}
