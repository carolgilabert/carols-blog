import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { UI } from "@consts";
import { getPosts } from "../posts";

export async function GET(context: APIContext) {
  const posts = await getPosts("en");
  return rss({
    title: UI.en.siteTitle,
    description: UI.en.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/posts/${post.slug}/`,
    })),
    customData: "<language>en-gb</language>",
  });
}
