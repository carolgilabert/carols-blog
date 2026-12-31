import { getCollection, type CollectionEntry } from "astro:content";
import { UI, type Lang } from "@consts";

export type Post = CollectionEntry<"posts">;

/** Posts to list in a language. Posts without a translation appear in both. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(
    "posts",
    ({ data }) => data.lang === lang || !data.translation,
  );
  return posts.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      a.data.title.localeCompare(b.data.title),
  );
}

export const formatDate = (date: Date, lang: Lang): string =>
  new Intl.DateTimeFormat(UI[lang].locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(date);
