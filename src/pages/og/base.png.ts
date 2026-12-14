import type { APIRoute } from "astro";
import { renderOgPng } from "@utils/og";

export const GET: APIRoute = async () => {
  const png = await renderOgPng(
    "Hey there! My name is Carol.",
    "And this is my little home on the internet.",
  );
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
