import { useState } from "react";
import { Link } from "react-router";
import { ArtistModal } from "./ArtistModal";
import type { Doodle, GalleryPage as GalleryPageData } from "./doodles";
import { ENDING_COPY } from "./editorial";
import { GalleryGrid } from "./gallery-grid";

/**
 * A "by Doodle" / "by Subject" page: gallery grid, artist story modal,
 * editorial closing ("Part of a bigger picture"), and credits under the shared
 * Header.
 */
export function GalleryPage({ page }: { page: GalleryPageData }) {
  const [selectedDoodle, setSelectedDoodle] = useState<Doodle | null>(null);

  return (
    <main className="gallery-page bg-paper text-ink">
      <GalleryGrid page={page} onSelectDoodle={setSelectedDoodle} />

      <section
        aria-labelledby="editorial-ending-title"
        className="mx-auto mt-10 mb-6 max-w-2xl px-4 sm:mt-14 sm:px-6"
      >
        <div className="rounded-2xl border-2 border-ink bg-paper/95 px-6 py-7 shadow-[0_6px_22px_rgb(39_38_38/0.07)] sm:px-9 sm:py-8">
          <div className="flex flex-col items-start">
            <h2
              id="editorial-ending-title"
              className="font-display text-3xl leading-tight sm:text-4xl"
            >
              {ENDING_COPY.title}
            </h2>
            <svg
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="mt-1.5 h-2 w-48 overflow-visible text-ink/75 sm:w-56"
            >
              <path
                d="M1 6C45 3.5 115 6.5 199 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="mt-5 space-y-4 font-sans text-[15px] leading-[1.75] text-ink/90 sm:text-base">
            {ENDING_COPY.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Link
              to="/navigation"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-5 py-2 font-sans text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-[#fdf2c0] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 sm:text-base"
            >
              <span>Explore more margins</span>
              <span aria-hidden="true" className="text-base">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="gallery-page__credits font-hand">
        <span className="font-sans">©</span> 2026 The Guidon
      </footer>

      <ArtistModal
        doodle={selectedDoodle}
        onClose={() => setSelectedDoodle(null)}
      />
    </main>
  );
}
