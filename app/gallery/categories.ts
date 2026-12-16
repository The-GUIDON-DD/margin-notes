import { CATEGORIES, SUBJECTS } from "./doodles";

export interface Category {
  slug: string;
  label: string;
}

export interface CategoryGroup {
  /** Route prefix: /:group/:slug */
  group: "doodles" | "subjects";
  heading: string;
  items: Category[];
}

const toItems = (entries: Record<string, string>): Category[] =>
  Object.entries(entries).map(([slug, label]) => ({ slug, label }));

export const categoryGroups: CategoryGroup[] = [
  {
    group: "doodles",
    heading: "by Doodle:",
    items: toItems(CATEGORIES),
  },
  {
    group: "subjects",
    heading: "by Subject:",
    items: toItems(SUBJECTS),
  },
];
