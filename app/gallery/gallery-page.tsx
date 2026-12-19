import { useState } from "react";
import { ArtistModal } from "./ArtistModal";
import type { Doodle, GalleryPage as GalleryPageData } from "./doodles";
import { GalleryGrid } from "./gallery-grid";

/**
 * A "by Doodle" / "by Subject" page: gallery grid, artist story modal, and
 * credits under the shared Header.
 */
export function GalleryPage({ page }: { page: GalleryPageData }) {
  const [selectedDoodle, setSelectedDoodle] = useState<Doodle | null>(null);

  return (
    <main className="gallery-page bg-paper text-ink">
      <GalleryGrid page={page} onSelectDoodle={setSelectedDoodle} />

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
