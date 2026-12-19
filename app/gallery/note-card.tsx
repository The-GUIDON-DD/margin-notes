import type { CSSProperties } from "react";
import type { Corner, Doodle } from "./doodles";

export function DoodlePhoto({
  doodle,
  loading = "lazy",
}: {
  doodle: Doodle;
  loading?: "lazy" | "eager";
}) {
  const { crop } = doodle;
  return (
    <img
      src={doodle.src}
      alt={altText(doodle)}
      loading={loading}
      decoding="async"
      className={
        crop === "cover"
          ? "absolute inset-0 size-full max-w-none object-cover"
          : "absolute max-w-none"
      }
      style={
        crop === "cover"
          ? undefined
          : {
              left: `${crop.left}%`,
              top: `${crop.top}%`,
              width: `${crop.width}%`,
              height: `${crop.height}%`,
            }
      }
    />
  );
}

/**
 * Note card (Figma: Artist Archive cards, Default + Variant2).
 *
 * Default: a cropped notebook-page photo. Hover / focus (Variant2): a dark
 * band fades in on one edge and the artist credit appears in that corner.
 * Clicking or activating the card opens the artist's blurb and drawings modal.
 *
 * The card fills its parent, so the gallery grid decides its size. Caption
 * text is sized in --card-u units (one design px), set by the grid.
 */
export function NoteCard({
  doodle,
  onSelect,
}: {
  doodle: Doodle;
  onSelect?: (doodle: Doodle) => void;
}) {
  const { caption } = doodle;
  const isTop = caption.corner.startsWith("t");
  const isRight = caption.corner.endsWith("r");

  const style = {
    "--band-height": `${caption.band}%`,
    "--band-opacity": caption.bandOpacity,
    "--band-angle": `${bandAngle(caption.corner, caption.angle)}deg`,
  } as CSSProperties;

  return (
    <figure className="note-card" data-tone={caption.tone} style={style}>
      <button
        type="button"
        onClick={() => onSelect?.(doodle)}
        aria-label={`View story and drawings by ${titleCase(doodle.artist)} (${doodle.subject})`}
        className="note-card__trigger"
      >
        <div className="note-card__photo">
          <DoodlePhoto doodle={doodle} />
        </div>

        <div
          aria-hidden
          className="note-card__band"
          style={isTop ? { top: 0 } : { bottom: 0 }}
        />

        <figcaption
          className="note-card__credit font-hand"
          style={{
            ...(isTop ? { top: 0 } : { bottom: 0 }),
            ...(isRight
              ? { right: offset(caption.offset), textAlign: "right" }
              : { left: offset(caption.offset), textAlign: "left" }),
          }}
        >
          <span className="note-card__artist">{doodle.artist}</span>
          <span className="note-card__subject">in {doodle.subject}</span>
        </figcaption>
      </button>
    </figure>
  );
}

const offset = (percent?: number) => (percent ? `${percent}%` : 0);

const altText = (d: Doodle) =>
  `Notebook doodle by ${titleCase(d.artist)}, drawn in ${d.subject}`;

export const titleCase = (s: string) =>
  s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Figma draws every band with the same gradient, then rotates/flips the band
 * to the caption's corner. These are the equivalent CSS angles.
 */
function bandAngle(corner: Corner, angle: number) {
  switch (corner) {
    case "br":
      return angle;
    case "bl":
      return 360 - angle;
    case "tl":
      return (angle + 180) % 360;
    case "tr":
      return 180 - angle;
  }
}
