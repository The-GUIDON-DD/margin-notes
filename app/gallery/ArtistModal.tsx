import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CATEGORIES, DOODLES, type Doodle } from "./doodles";
import { ARTISTS } from "./editorial";
import { DoodlePhoto, titleCase } from "./note-card";

const ALL_DOODLES = Object.values(DOODLES);

/**
 * Native modal dialog displaying the artist's name, full story blurb, and an
 * interactive gallery of all drawings credited to that artist.
 */
export function ArtistModal({
  doodle,
  onClose,
}: {
  doodle: Doodle | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [selected, setSelected] = useState<Doodle | null>(doodle);

  useEffect(() => {
    setSelected(doodle);
  }, [doodle]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (doodle) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [doodle]);

  // Progressive enhancement fallback for browsers without native `closedby="any"` (e.g. Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const artistDoodles = useMemo(() => {
    if (!doodle) return [];
    return ALL_DOODLES.filter((item) => item.artist === doodle.artist);
  }, [doodle]);

  const activeDrawing = selected ?? doodle;

  // Auto-advance the artist's drawings showcase every 3 seconds when multiple exist.
  useEffect(() => {
    if (!doodle || !activeDrawing || artistDoodles.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const currentIndex = artistDoodles.findIndex(
      (item) => item.id === activeDrawing.id,
    );
    const nextIndex = (currentIndex + 1) % artistDoodles.length;
    const timer = window.setTimeout(() => {
      setSelected(artistDoodles[nextIndex]);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [doodle, activeDrawing, artistDoodles]);

  const profile = doodle ? ARTISTS[doodle.artist] : undefined;
  const displayName = profile?.name ?? (doodle ? titleCase(doodle.artist) : "");

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
      if (dialog.open) dialog.close();
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="artist-modal m-auto max-h-[90dvh] w-[min(960px,calc(100vw-24px))] overflow-visible border-0 bg-transparent p-0 text-ink"
    >
      {doodle && activeDrawing && (
        <div className="notebook-drop max-h-[90dvh]">
          <div className="notebook-sheet flex max-h-[90dvh] flex-col">
            {/* Accessible close control for screen-reader & keyboard users without cluttering the refill sheet */}
            <button
              type="button"
              onClick={handleClose}
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:rounded-full focus:border-2 focus:border-ink focus:bg-[#fdf2c0] focus:px-4 focus:py-1.5 focus:font-sans focus:text-sm focus:font-semibold"
            >
              Close artist story
            </button>

            {/* Header bar */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-ink/15 pr-5 pl-12 pt-5 pb-3.5 sm:pr-8 sm:pl-14 sm:pt-6 sm:pb-4">
              <h1
                id={titleId}
                className="font-display text-3xl leading-none sm:text-4xl"
              >
                {displayName}
              </h1>
              {profile?.affiliation && (
                <span className="inline-flex items-center rounded-full border-2 border-ink bg-[#fdf2c0] px-3.5 py-1 font-sans text-sm leading-none font-semibold tracking-wide sm:text-base">
                  {profile.affiliation}
                </span>
              )}
            </div>

            {/* Scrollable notebook page body */}
            <div className="grid gap-6 overflow-y-auto pr-5 pl-12 py-5 sm:pr-8 sm:pl-14 sm:py-6 md:grid-cols-[1.05fr_1fr] md:gap-8">
              {/* Artist story */}
              <section
                aria-label="Artist story"
                className="flex min-w-0 flex-col gap-4"
              >
                <div>
                  <h2 className="inline-block font-display text-2xl leading-none sm:text-[1.65rem]">
                    Behind the margins
                  </h2>
                  <svg
                    viewBox="0 0 120 8"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="mt-1 h-1.5 w-36 overflow-visible text-ink/70"
                  >
                    <path
                      d="M1 5C28 3 62 5 119 3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>

                <div className="space-y-3.5 font-hand text-[1.4rem] leading-[1.32] text-ink sm:text-[1.55rem] sm:leading-[1.35]">
                  {profile ? (
                    profile.story.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))
                  ) : (
                    <p>No artist story is available for this sketch yet.</p>
                  )}
                </div>
              </section>

              {/* Artist's gallery of drawings */}
              <section
                aria-label="Gallery of drawings"
                className="flex min-w-0 flex-col gap-3.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl leading-none sm:text-[1.65rem]">
                    Margin drawings
                  </h2>
                  <span className="font-hand text-lg text-ink/75">
                    {artistDoodles.length}{" "}
                    {artistDoodles.length === 1 ? "sketch" : "sketches"}
                  </span>
                </div>

                {/* Active drawing showcase */}
                <div className="flex flex-col items-center rounded-xl border-[1.5px] border-ink/20 bg-white/85 p-3 shadow-xs">
                  <div
                    className="relative max-h-[38dvh] w-full overflow-hidden rounded-lg border border-ink/15 bg-paper"
                    style={{
                      aspectRatio: String(activeDrawing.aspect),
                      maxWidth: `calc(38dvh * ${activeDrawing.aspect})`,
                    }}
                  >
                    <DoodlePhoto doodle={activeDrawing} loading="eager" />
                  </div>
                  <p className="mt-2.5 text-center font-hand text-xl leading-tight text-ink">
                    in {activeDrawing.subject}{" "}
                    <span className="text-ink/60">
                      · {CATEGORIES[activeDrawing.category]}
                    </span>
                  </p>
                </div>

                {/* Thumbnail switcher when the artist has multiple drawings */}
                {artistDoodles.length > 1 && (
                  <ul
                    aria-label={`All drawings by ${displayName}`}
                    className="grid grid-cols-3 gap-2.5 sm:grid-cols-4"
                  >
                    {artistDoodles.map((item) => {
                      const isSelected = item.id === activeDrawing.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setSelected(item)}
                            aria-pressed={isSelected}
                            aria-label={`${item.subject} (${CATEGORIES[item.category]})`}
                            className={`group relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border-[1.5px] p-1.5 transition-all focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 ${
                              isSelected
                                ? "border-ink bg-[#fdf2c0] shadow-xs"
                                : "border-ink/20 bg-white/85 hover:border-ink/60"
                            }`}
                          >
                            <div
                              className="relative overflow-hidden rounded"
                              style={{
                                aspectRatio: String(item.aspect),
                                width: item.aspect >= 1 ? "100%" : "auto",
                                height: item.aspect >= 1 ? "auto" : "100%",
                              }}
                            >
                              <DoodlePhoto doodle={item} />
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
