import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { renderOgPng } from "@utils/og";

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection("posts");
  return posts.map((post) => ({
    params: { post: post.id },
    props: { title: post.data.title, subtitle: post.data.subtitle },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgPng(props.title, props.subtitle);
  return new Response(png, {
    status: 200,
    headers: { "Content-Type": "image/png" },
  });
};
