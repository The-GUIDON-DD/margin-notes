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
  const touchStartX = useRef<number | null>(null);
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

  const currentIndex = useMemo(() => {
    if (!activeDrawing || artistDoodles.length === 0) return 0;
    const idx = artistDoodles.findIndex((item) => item.id === activeDrawing.id);
    return Math.max(idx, 0);
  }, [activeDrawing, artistDoodles]);

  const goTo = (index: number) => {
    if (artistDoodles.length === 0) return;
    const wrapped = (index + artistDoodles.length) % artistDoodles.length;
    setSelected(artistDoodles[wrapped]);
  };

  // Auto-advance the artist's drawings showcase every 3 seconds when multiple exist.
  useEffect(() => {
    if (!doodle || artistDoodles.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setSelected(artistDoodles[(currentIndex + 1) % artistDoodles.length]);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [doodle, currentIndex, artistDoodles]);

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
      className="artist-modal m-auto max-h-[84dvh] w-[min(920px,calc(100vw-28px))] overflow-visible border-0 bg-transparent p-0 text-ink sm:max-h-[90dvh]"
    >
      {doodle && activeDrawing && (
        <div className="notebook-drop h-[min(84dvh,640px)] outline-none md:h-[min(600px,90dvh)]">
          <div className="notebook-sheet flex h-full flex-col">
            {/* Header sits cleanly on the first two 36px grid rows (72px) */}
            <div className="flex min-h-[72px] shrink-0 items-center justify-between gap-2 pr-3 pl-9 py-2 sm:gap-3 sm:pr-6 sm:pl-14">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-3.5">
                <h1
                  id={titleId}
                  className="font-display text-2xl leading-none sm:text-4xl"
                >
                  {displayName}
                </h1>
                {profile?.affiliation && (
                  <span className="inline-flex items-center rounded-full border-[1.5px] border-ink bg-[#fdf2c0] px-2.5 py-0.5 font-sans text-xs leading-none font-semibold tracking-wide sm:border-2 sm:px-3.5 sm:py-1 sm:text-base">
                    {profile.affiliation}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-[#fdf2c0] text-ink transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 sm:size-10 sm:border-2"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
            </div>

            {/* Notebook page body (carousel first on mobile, two columns on md+) */}
            <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto pr-4 pl-9 pt-3 pb-5 sm:pr-8 sm:pl-14 sm:pt-5 sm:pb-6 md:grid-cols-[1.05fr_1fr] md:gap-8">
              {/* Artist story */}
              <section
                aria-label="Artist story"
                className="flex min-w-0 flex-col gap-3"
              >
                <div>
                  <h2 className="inline-block font-display text-[1.4rem] leading-none sm:text-[1.65rem]">
                    Behind the margins
                  </h2>
                  <svg
                    viewBox="0 0 120 8"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="mt-1 h-1.5 w-32 overflow-visible text-ink/70 sm:w-36"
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

                <div className="space-y-3 font-hand text-[1.65rem] leading-[1.28] text-ink sm:space-y-3.5 sm:text-[1.95rem] sm:leading-[1.3]">
                  {profile ? (
                    profile.story.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))
                  ) : (
                    <p>No artist story is available for this sketch yet.</p>
                  )}
                </div>
              </section>

              {/* Artist's gallery carousel (fixed stage size; shown first on mobile) */}
              <section
                aria-label="Gallery of drawings"
                className="order-first flex min-w-0 flex-col gap-2.5 md:order-last md:gap-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-[1.4rem] leading-none sm:text-[1.65rem]">
                    Margin drawings
                  </h2>
                  <span className="font-hand text-lg text-ink/75 sm:text-xl">
                    {artistDoodles.length}{" "}
                    {artistDoodles.length === 1 ? "sketch" : "sketches"}
                  </span>
                </div>

                {/* Fixed-size drawing stage with touch swipe */}
                <div
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (
                      touchStartX.current === null ||
                      artistDoodles.length <= 1
                    )
                      return;
                    const deltaX =
                      (e.changedTouches[0]?.clientX ?? touchStartX.current) -
                      touchStartX.current;
                    touchStartX.current = null;
                    if (Math.abs(deltaX) > 36) {
                      goTo(currentIndex + (deltaX < 0 ? 1 : -1));
                    }
                  }}
                  className="relative flex h-[200px] w-full touch-pan-y items-center justify-center rounded-xl border-[1.5px] border-ink/20 bg-white/85 px-10 py-2.5 shadow-xs sm:h-[330px] sm:px-11 sm:py-3"
                >
                  {artistDoodles.length > 1 && (
                    <span
                      aria-live="polite"
                      className="absolute top-2 right-2 z-10 rounded-full border border-ink/80 bg-[#fdf2c0] px-2 py-0.5 font-sans text-[11px] leading-none font-semibold tabular-nums text-ink sm:top-2.5 sm:right-2.5 sm:px-2.5 sm:text-xs"
                    >
                      {currentIndex + 1} / {artistDoodles.length}
                    </span>
                  )}

                  {artistDoodles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => goTo(currentIndex - 1)}
                      aria-label="Previous drawing"
                      className="absolute top-1/2 left-2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-paper/95 text-ink shadow-xs transition-colors hover:bg-[#fdf2c0] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 sm:left-2.5"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12.5 5.5L7.5 10l5 4.5" />
                      </svg>
                    </button>
                  )}

                  <div
                    className="relative flex size-full items-center justify-center"
                    style={{ containerType: "size" }}
                  >
                    <div
                      className="relative overflow-hidden rounded-lg border border-ink/15 bg-paper"
                      style={{
                        aspectRatio: String(activeDrawing.aspect),
                        width: `min(100cqw, calc(100cqh * ${activeDrawing.aspect}))`,
                        height: `min(100cqh, calc(100cqw / ${activeDrawing.aspect}))`,
                      }}
                    >
                      <DoodlePhoto doodle={activeDrawing} loading="eager" />
                    </div>
                  </div>

                  {artistDoodles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => goTo(currentIndex + 1)}
                      aria-label="Next drawing"
                      className="absolute top-1/2 right-2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-paper/95 text-ink shadow-xs transition-colors hover:bg-[#fdf2c0] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 sm:right-2.5"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7.5 5.5L12.5 10l-5 4.5" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* Slide indicator dots + subject metadata */}
                <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                  {artistDoodles.length > 1 && (
                    <ul
                      aria-label={`Choose drawing by ${displayName}`}
                      className="flex flex-wrap items-center justify-center gap-1.5"
                    >
                      {artistDoodles.map((item, idx) => {
                        const isSelected = idx === currentIndex;
                        return (
                          <li key={item.id} className="flex">
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              aria-label={`Drawing ${idx + 1} of ${artistDoodles.length}: ${item.subject}`}
                              onClick={() => goTo(idx)}
                              className={`cursor-pointer rounded-full border border-ink transition-all focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 ${
                                isSelected
                                  ? "h-2.5 w-5 bg-ink"
                                  : "size-2 bg-paper hover:bg-[#fdf2c0]"
                              }`}
                            />
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <p className="text-center font-hand text-xl leading-tight text-ink sm:text-2xl">
                    in {activeDrawing.subject}{" "}
                    <span className="text-ink/60">
                      · {CATEGORIES[activeDrawing.category]}
                    </span>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
