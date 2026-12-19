/**
 * Editorial copy from the Margin Notes article ("Intro", artist blurbs, and
 * "Part of a bigger picture").
 */

export const INTRO_COPY = {
  byline: "By Aldea Hao",
  paragraphs: [
    "Beyond the structured notes and lecture summaries lies an unofficial archive of student life: a collection of stray lines, spontaneous doodles, and personal habits inked onto paper. To flip through these pages is to step into the mind of an Atenean on a random day.",
    "The small drawings scattered along the margins of a notebook often carry far more memories than we realize. They are intimate, unscripted fragments of a student’s years in Ateneo, capturing moments no one ever thought to save. But as the majority of classes rapidly go paperless, we are left to wonder: when physical notebooks disappear, what happens to the fleeting thoughts we used to leave in the margins?",
  ],
} as const;

export const ENDING_COPY = {
  title: "Part of a bigger picture",
  paragraphs: [
    "Doodling in the margin of the notebook or reading serves a purpose deeper than simple distraction. Though these sketches often begin on a whim—a wandering line during a Theology lecture, a spiked circle in History class, or a fineliner outline drawn over highlighter—they end up preserving far more than the lecture itself. What starts as an idle impulse eventually captures the intangible atmosphere and living memories created within the four corners of an Ateneo classroom.",
    "Today’s learning environment is quickly transitioning toward digital note-taking, where mistakes and typos are seamlessly erased and screens flatten our thoughts into neat rows of pixels. In the midst of this shift, these paper archives remind Ateneans of what is at risk of being lost.",
    "The muscle memory of handwriting and raw permanence of ink cannot be easily replicated on a screen. As fragile relics of one’s college years, these doodles stand as proof that genuine learning happens not just in what is typed, but in what is left in the margins.",
  ],
} as const;

export type ArtistProfile = {
  name: string;
  affiliation: string;
  story: readonly string[];
};

/**
 * Artist profiles keyed by `Doodle.artist` (uppercase string in `doodles.ts`).
 * Note: Bianx del Rosario's blurb is included for completeness once her doodle
 * scans are added to `DOODLES`.
 */
export const ARTISTS: Record<string, ArtistProfile> = {
  "INGRID ONG": {
    name: "Ingrid Ong",
    affiliation: "3 BS HS",
    story: [
      "For Ingrid Ong (3 BS HS), whose style leans toward realism, margins are often populated by detailed animal drawings alongside her lecture notes. During one biochemistry class covering human DNA, her pen drifted into sketching a dragon inspired by the lesson.",
      "“It’s [drawings are] really more nostalgic and endearing to look back at,” Ingrid shares, “because it sort of shows what I was feeling at the moment when I was doing those drawings.”",
      "These sketches capture a unique contrast in her student life: the adult student navigating heavy science lecture notes, and the kid at heart still drawing dragons at the back of her notebook.",
    ],
  },
  "JULIA AL MHITHAWI": {
    name: "Julia Al Mhithawi",
    affiliation: "2 BS CpE",
    story: [
      "It was during the pandemic when Julia Al Mhithawi (2 BS CpE) found herself doodling far more often—a habit that followed her back into the classroom.",
      "Her sticky notes and notebook margins became home to facial features, patterns, and illusions. A page from her Circuits class reveals these very marks, drawn to relieve stress and ground herself against anxious thoughts.",
      "Tucked into the back pocket of her notebook, these small drawings on loose pieces of paper show years of artistic development and personal growth. Julia thus holds onto every page for a reason: “They remind me that even the smallest things, like those doodles, can become a record or a piece of me.”",
    ],
  },
  "S ONGTAO": {
    name: "S Ongtao",
    affiliation: "4 BFA ID",
    story: [
      "What S Ongtao (4 BFA ID) doodles in class is often inspired by his surroundings. It’s a therapeutic practice he’s gotten used to, especially when sitting in the front row.",
      "In a Theology lecture, a sudden gust of wind outside the window prompted him to sketch an abstract piece on a folded index card, keeping him focused and calm.",
      "For Ong, these cards are personal time capsules. “Sometimes, memories are immortalized in these doodles,” he reflects. “To me, since they’re tied to a memory, I can look back on them immediately and remember how I was feeling and who I was with [during that time].”",
    ],
  },
  "ENRICO CRUEL": {
    name: "Enrico Cruel",
    affiliation: "4 BS CS",
    story: [
      "Enrico Cruel (4 BS CS) often has a story he wants to tell. He doodles between lectures as a way to world-build. When a class topic sparks his imagination, he translates the lesson directly onto the page, sketching characters beside his notes to make complex concepts easier to recall.",
      "For Cruel, who is interested in digital game design, those margin sketches serve a larger creative vision. “The reason why I tend to doodle these characters is because I want to make a story come to life in a game,” he explains, cultivating a habit that helps him refine the narratives he hopes to tell.",
      "Now that most of his classes rely on digital note-taking, he misses the spontaneous freedom of pen on paper.",
    ],
  },
  "JUNIPER ACERON": {
    name: "Juniper Aceron",
    affiliation: "4 BFA ID",
    story: [
      "Juniper Aceron (4 BFA ID) has doodled since grade school to express herself in ways digital formats cannot replicate. Her pages are often filled with her recurring persona—a spiked circle drawn almost by instinct—alongside stylized typography of words that catch her ear during lectures.",
      "In one History class, this manifested as bold lettering drawn next to a werewolf. Aceron prefers working in pen, embracing the messiness of ink’s permanent, unerasable mistakes.",
      "Looking back, she finds liberation in unguided lines. “In art, you want everything to be intentional [...] but sometimes, when it’s just lines, letting go of that intentionality, or letting it be what it is, is freeing.”",
    ],
  },
  "BIANX DEL ROSARIO": {
    name: "Bianx del Rosario",
    affiliation: "4 BFA ID",
    story: [
      "Doodling allows Bianx del Rosario (4 BFA ID) to soothe her mind and stay concentrated in class. Her drawings rarely follow a set path; instead, her pen wanders freely, filling empty margins line by line.",
      "Drawing these sketches helped her process and retain lectures during her elective classes. Returning to these pages feels “refreshing,” bringing back vivid classroom memories and the stories embedded within them.",
      "In that sense, her old notes unearth moments of genuine learning, keeping her grounded in her purpose and preserving the spark that “[drives her] more to pursue what [she is] doing.”",
    ],
  },
  "LIZ SWA": {
    name: "Liz Swa",
    affiliation: "4 BFA ID",
    story: [
      "Recently, Liz Swa (4 BFA ID) has taken to drawing abstract shapes, layering highlighter underneath crisp fineliner outlines. These shapes usually emerge during lecture-heavy, gadget-free classes.",
      "As Swa puts it, “The college experience of physical note-taking and doodling feels more physical and ingrained in one’s muscle memory.” Unlike digital devices, handwritten notes leave her walking away with a deeper retention of the lesson—a reminder of a time when she felt fully present in her learning.",
      "Revisiting those old sketches hence inspires a desire to return to the practice and pick up the pen more often.",
    ],
  },
};
