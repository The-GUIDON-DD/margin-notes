import { CategoryBubble } from "../gallery/CategoryBubble";
import { type CategoryGroup, categoryGroups } from "../gallery/categories";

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
  let index = 0;

  return (
    <>
      {/* Sizes are fluid and tuned against the 1440px wireframe: the two groups
          sit at the edges of a ~73vw band, bubble text ~2.5vw. Everything inside
          scales with `em`. Stacked (< lg), the text scales with the phone width. */}
      <main className="mx-auto flex w-full flex-col items-center gap-y-[2.2em] px-4 pt-[clamp(2.5rem,6vw,6rem)] pb-14 text-[clamp(1.5rem,5.4vw,2rem)] sm:px-8 lg:w-[73vw] lg:max-w-[1400px] lg:flex-row lg:items-start lg:justify-between lg:px-0 lg:text-[min(2.5vw,2.75rem)]">
        {categoryGroups.map((group, g) => (
          <section
            key={group.group}
            aria-labelledby={`group-${group.group}`}
            className="flex flex-col items-center"
          >
            <GroupHeading group={group} accent={g === 0 ? "dashes" : "burst"} />
            <ul className="mt-[1.4em] flex w-fit max-w-full flex-col items-start gap-y-[0.55em]">
              {pairs(group.items).map((row) => (
                <li
                  key={row[0].slug}
                  className="flex flex-wrap items-center gap-x-[0.6em] gap-y-[0.55em]"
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
