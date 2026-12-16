import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFile } from "node:fs/promises";
import path from "node:path";

const fontPath = path.join(
  process.cwd(),
  "public/fonts/test-epicene-display-medium-italic.woff2",
);

// Satori wants an ArrayBuffer, not a Node Buffer
const bytes = await readFile(fontPath);
const fontData = bytes.buffer.slice(
  bytes.byteOffset,
  bytes.byteOffset + bytes.byteLength,
);

function card(title: string, subtitle: string) {
  return {
    type: "div",
    props: {
      style: {
        display: "grid",
        gridTemplateRows: "1fr auto",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        padding: 50,
        background: "#f7f3e3",
        color: "#412722",
        fontFamily: "EpiceneDisplay",
      },
      children: [
        {
          type: "div",
          props: {
            style: {
              border: "1px solid hotpink",
            },
            children: [
              {
                type: "h1",
                props: {
                  style: {
                    fontSize: 88,
                    lineHeight: 1.1,
                    fontWeight: 700,
                  },
                  children: [title],
                },
              },
              {
                type: "h2",
                props: {
                  style: {
                    marginTop: 32,
                    fontSize: 40,
                    fontStyle: "italic",
                  },
                  children: [subtitle],
                },
              },
            ],
          },
        },
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              justifyContent: "flex-end",
            },
            children: [
              {
                type: "svg",
                props: {
                  xmlns: "http://www.w3.org/2000/svg",
                  viewBox: "0 0 100 100",
                  width: "50",
                  height: "50",
                  children: [
                    {
                      type: "circle",
                      props: {
                        cx: "50",
                        cy: "50",
                        r: "46",
                        fill: "#412722",
                      },
                    },
                    {
                      type: "path",
                      props: {
                        fill: "#f7f3e3",
                        transform:
                          "translate(50 50) scale(1.6) translate(-16.675 -34.45)",
                        d: "M22.25 17.30C28.45 17.30 31.30 22.85 31.40 29.60L31.80 29.30L31.75 21.65L33.35 19.85C31.00 18.05 26.70 16.70 22.45 16.70C10.60 16.70-0.05 27.05 0 39.05C0.05 47.20 5.55 52.20 13.10 52.20C19.50 52.20 24.80 48.65 27.80 43.40L27.60 43.05C24.90 46.95 20.90 48.65 17 48.65C11.15 48.65 7.30 44.20 7.30 36.70C7.30 27.20 13.80 17.30 22.25 17.30Z",
                      },
                    },
                  ],
                },
              },
              {
                type: "span",
                props: {
                  style: {
                    fontSize: 32,
                    paddingRight: 20,
                    border: "1px solid hotpink",
                  },
                  children: ["carol.gg"],
                },
              },
            ],
          },
        },
      ],
    },
  };
}

export async function renderOgPng(
  title: string,
  subtitle: string,
): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(card(title, subtitle), {
    width: 1200,
    height: 630,
    fonts: [
      { name: "EpiceneDisplay", data: fontData, weight: 500, style: "italic" },
    ],
  });
  return new Uint8Array(new Resvg(svg).render().asPng());
}
