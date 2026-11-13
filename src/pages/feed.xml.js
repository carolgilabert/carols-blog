import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_TITLE, SITE_DESCRIPTION } from "@consts";

export async function GET(context) {
  const posts = await getCollection("posts");
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => {
      const link = `/blog/${post.id}/`;
      return {
        title: post.data.title,
        description: post.data.subtitle,
        pubDate: post.data.date,
        link,
        content: `<p>${post.data.subtitle}</p><p><a href="${new URL(link, context.site).href}">Read the full post</a></p>`,
      };
    }),
    customData: `<language>en-gb</language>`,
  });
}
