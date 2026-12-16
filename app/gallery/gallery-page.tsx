import type { GalleryPage as GalleryPageData } from "./doodles";
import { GalleryGrid } from "./gallery-grid";

/**
 * A "by Doodle" / "by Subject" page: gallery grid and credits under the
 * shared Header.
 */
export function GalleryPage({ page }: { page: GalleryPageData }) {
  return (
    <main className="gallery-page bg-paper text-ink">
      <GalleryGrid page={page} />

      <footer className="gallery-page__credits font-hand">
        <span className="font-sans">©</span> 2026 The Guidon
      </footer>
    </main>
  );
}
