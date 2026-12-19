import { useEffect, useRef, useState } from "react";
import { CategoryBubble } from "../gallery/CategoryBubble";
import { type CategoryGroup, categoryGroups } from "../gallery/categories";
import { ENDING_COPY } from "../gallery/editorial";
import {
  breakLines,
  HandwritingDefs,
  HandwrittenParagraph,
  planHandwriting,
} from "../landing/handwriting";

const u = (n: number) => `calc(var(--u) * ${n})`;

const ENDING_PARAGRAPHS = ENDING_COPY.paragraphs.map((p) => breakLines(p, 94));
const ENDING_PLAN = planHandwriting(ENDING_PARAGRAPHS, {
  startMs: 150,
  pauseMs: 220,
});

export function meta() {
  return [
    { title: "Explore · Margin Notes" },
    {
      name: "description",
      content: "Browse margin doodles by what was drawn or by subject.",
    },
  ];
}

export default function Navigation() {
  const endingRef = useRef<HTMLElement>(null);
  const [endingVisible, setEndingVisible] = useState(false);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    const el = endingRef.current;
    if (!el || endingVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEndingVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEndingVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [endingVisible]);

  let index = 0;

  return (
    <>
      <main className="mx-auto w-full px-4 sm:px-8">
        {/* Initial screen: "by Doodle" & "by Subject" navigation + Scroll cue */}
        <div className="flex min-h-[calc(100svh-5.5rem)] flex-col items-center justify-center gap-y-4 pb-6 lg:justify-between lg:pb-8">
          {/* Sizes are fluid and tuned against the 1440px wireframe: the two groups
              sit at the edges of a ~73vw band, bubble text ~2.5vw. Everything inside
              scales with `em`. Stacked (< lg), spacing stays snug so large bubbles + Scroll fit cleanly. */}
          <div className="mx-auto flex w-full flex-col items-center gap-y-[1.3em] pt-[clamp(1.25rem,3.5vw,2rem)] pb-2 text-[clamp(1.45rem,5.1vw,1.95rem)] lg:w-[73vw] lg:max-w-[1400px] lg:flex-row lg:items-start lg:justify-between lg:gap-y-[2.2em] lg:pt-[clamp(2.25rem,5.5vw,5.5rem)] lg:pb-10 lg:text-[min(2.5vw,2.75rem)]">
            {categoryGroups.map((group, g) => (
              <section
                key={group.group}
                aria-labelledby={`group-${group.group}`}
                className="flex flex-col items-center"
              >
                <GroupHeading
                  group={group}
                  accent={g === 0 ? "dashes" : "burst"}
                />
                <ul className="mt-[0.95em] flex w-fit max-w-full flex-col items-start gap-y-[0.42em] lg:mt-[1.4em] lg:gap-y-[0.55em]">
                  {pairs(group.items).map((row) => (
                    <li
                      key={row[0].slug}
                      className="flex flex-wrap items-center gap-x-[0.5em] gap-y-[0.42em] lg:gap-x-[0.6em] lg:gap-y-[0.55em]"
                    >
                      {row.map((item) => (
                        <CategoryBubble
                          key={item.slug}
                          to={`/${group.group}/${item.slug}`}
                          label={item.label}
                          index={index++}
                        />
                      ))}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              const reduced = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              endingRef.current?.scrollIntoView({
                behavior: reduced ? "instant" : "smooth",
              });
            }}
            className="scroll-cue flex cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent pt-2 font-hand text-2xl leading-none text-ink transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4 sm:gap-2.5 sm:pt-4 sm:text-4xl"
          >
            <img
              src="/landing/scroll-arrow.svg"
              alt=""
              className="scroll-arrow h-7 w-4 max-w-none sm:h-10 sm:w-5"
            />
            <span>Scroll</span>
          </button>
        </div>

        {/* Ending section: "Part of a bigger picture" */}
        <section
          ref={endingRef}
          id="ending"
          aria-labelledby="editorial-ending-title"
          className="mx-auto flex min-h-[75svh] w-full flex-col items-center justify-center py-16 sm:py-24"
        >
          <HandwritingDefs text={ENDING_COPY.paragraphs.join("")} />

          <div className="flex w-full flex-col items-center text-center">
            <h2
              id="editorial-ending-title"
              className="font-display text-3xl leading-tight sm:text-5xl"
            >
              {ENDING_COPY.title}
            </h2>
            <svg
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="mt-2 h-2 w-48 overflow-visible text-ink/75 sm:w-64"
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

          <div
            className="mx-auto mt-8 flex w-fit flex-col font-hand text-ink"
            style={{
              maxWidth: `min(${u(805.33)}, 100% - 32px)`,
              fontSize: u(42),
              lineHeight: u(56.45),
            }}
          >
            {ENDING_PLAN.paragraphs.map((plan, idx) => (
              <p
                key={ENDING_COPY.paragraphs[idx]?.slice(0, 32) ?? idx}
                className={endingVisible ? "handwritten" : "opacity-0"}
                style={idx > 0 ? { marginTop: u(41.18) } : undefined}
              >
                <HandwrittenParagraph plan={plan} />
              </p>
            ))}
          </div>
        </section>
      </main>
      <footer className="pb-10 text-center font-hand text-2xl text-ink md:text-3xl">
        <span className="mr-[0.15em] font-sans text-[0.55em]">©</span>2026 The
        Guidon
      </footer>
    </>
  );
}

/** Wireframe lays bubbles out two per row, left-aligned. */
function pairs<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}

function GroupHeading({
  group,
  accent,
}: {
  group: CategoryGroup;
  accent: "dashes" | "burst";
}) {
  return (
    <h2
      id={`group-${group.group}`}
      className="bubble-in relative font-hand text-[1.35em] leading-none lg:text-[1.05em]"
    >
      {group.heading}
      {/* Hand-drawn underline */}
      <svg
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -bottom-[0.3em] -left-[0.3em] h-[0.25em] w-[calc(100%+0.6em)] overflow-visible"
      >
        <path
          d="M1 5C20 3.5 45 4.5 60 3.8S90 3 99 4.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {accent === "dashes" ? <Dashes /> : <Burst />}
    </h2>
  );
}

/** Three small outlined teardrop accents, top-left of the heading. */
function Dashes() {
  return (
    <svg
      viewBox="0 0 36 28"
      aria-hidden="true"
      className="absolute -top-[1.05em] -left-[0.85em] h-[1.1em] w-[1.4em] overflow-visible text-ink/60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M11 21C7 19 2 15 3.5 12C5 9.5 8.5 13 11 21Z"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M16 19C13 13 11 5.5 13.5 4.5C16 3.5 17.5 11.5 16 19Z"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M21.5 19C20.5 14 21 8.5 23.5 8.5C25.5 8.5 24 14.5 21.5 19Z"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Hand-drawn crown burst accent, top-right of the heading. */
function Burst() {
  return (
    <svg
      viewBox="0 0 34 26"
      aria-hidden="true"
      className="absolute -top-[1.05em] -right-[1.3em] h-[1.1em] w-[1.4em] overflow-visible text-ink/60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M4 16C3 11 2.5 6.5 4.5 6C6.5 5.5 8.5 10.5 10.5 12C11.5 8 13 2.5 15 2.5C17 2.5 17.5 8.5 18.5 12C22 9.5 26.5 6.5 28 7.5C29.5 8.5 25.5 13 22.5 15.5C26.5 16.5 31 18 30.5 19.8C30 21.5 25.5 21.5 22 21.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
