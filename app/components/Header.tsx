import { useEffect, useState } from "react";
import { Link, type UIMatch, useLocation, useMatches } from "react-router";

/**
 * Routes set the header subtitle through their `handle` export:
 *
 *   export const handle: RouteHandle = { title: "Animals" };
 *
 * or, for dynamic routes, derive it from the match:
 *
 *   export const handle: RouteHandle = {
 *     title: (match) => match.params.category,
 *   };
 *
 * The deepest matching route that defines a title wins.
 */
export interface RouteHandle {
  title?: string | ((match: UIMatch) => string | undefined);
}

function usePageTitle(): string | undefined {
  const matches = useMatches();

  for (let i = matches.length - 1; i >= 0; i--) {
    const match = matches[i];
    const title = (match.handle as RouteHandle | undefined)?.title;
    const resolved = typeof title === "function" ? title(match) : title;
    if (resolved) return resolved;
  }

  return undefined;
}

export function Header() {
  const pageTitle = usePageTitle();
  const { pathname } = useLocation();
  const [seenIntro, setSeenIntro] = useState(false);

  // Re-check on route transitions so clicking "Margin Notes" skips the intro once seen.
  useEffect(() => {
    if (pathname && sessionStorage.getItem("mn-intro-seen") === "1") {
      setSeenIntro(true);
    }
  }, [pathname]);

  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-start gap-x-2 px-4 pt-6 pb-4 sm:gap-x-4 sm:px-8 md:px-12 md:pt-8">
      <nav className="justify-self-start pt-0.5 sm:pt-1 md:pt-1.5">
        <Link
          to="/navigation"
          className="font-hand text-3xl leading-none uppercase transition-opacity [-webkit-text-stroke:0.35px_currentColor] hover:opacity-60 md:text-[2.125rem]"
        >
          Explore
        </Link>
      </nav>

      <div className="col-start-2 flex flex-col items-center text-center">
        <Link
          to={seenIntro ? "/#doodles" : "/"}
          className="whitespace-nowrap font-display text-[2rem] leading-none sm:text-4xl md:text-5xl"
        >
          Margin Notes
        </Link>
        {pageTitle && (
          <h1 className="mt-1.5 font-hand text-[1.75rem] leading-none uppercase [-webkit-text-stroke:0.3px_currentColor] sm:text-3xl md:text-[2.125rem]">
            {pageTitle}
          </h1>
        )}
      </div>
    </header>
  );
}
