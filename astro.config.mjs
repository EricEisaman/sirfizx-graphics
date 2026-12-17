import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";
import UnoCSS from "@unocss/astro";
import icon from "astro-icon";

import solidJs from "@astrojs/solid-js";
import { remarkReadingTime } from "./src/lib/remark-reading-time.mjs";

import svelte from "@astrojs/svelte";

import { unified } from "@astrojs/markdown-remark";

const envSiteUrl = process.env.SITE_URL ?? "https://ericeisaman.github.io/sirfizx-graphics/";
const parsedSiteUrl = new URL(envSiteUrl);
const site = parsedSiteUrl.origin;
const base = parsedSiteUrl.pathname.replace(/\/$/, "") || "/";
const siteRoot = `${site}${base === "/" ? "" : base}`;

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: "CabinetGrotesk",
      cssVariable: "--font-cabinet-grotesk",
      display: "swap",
      fallbacks: ["system-ui", "sans-serif"],
      optimizedFallbacks: true,
      options: {
        variants: [
          {
            weight: "100 1000",
            style: "normal",
            src: ["./src/assets/fonts/CabinetGrotesk-Variable.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Satoshi",
      cssVariable: "--font-satoshi",
      display: "swap",
      fallbacks: ["system-ui", "sans-serif"],
      optimizedFallbacks: true,
      options: {
        variants: [
          {
            weight: "100 1000",
            style: "normal",
            src: ["./src/assets/fonts/Satoshi-Variable.woff2"],
          },
          {
            weight: "100 1000",
            style: "italic",
            src: ["./src/assets/fonts/Satoshi-VariableItalic.woff2"],
          },
        ],
      },
    },
  ],
  site,
  base,
  integrations: [
    sitemap(),
    robotsTxt({
      sitemap: [
        `${siteRoot}/sitemap-index.xml`,
        `${siteRoot}/sitemap-0.xml`,
      ],
    }),
    solidJs(),
    UnoCSS({ injectReset: true }),
    icon(),
    svelte(),
  ],
  markdown: unified({
    remarkPlugins: [remarkReadingTime],
  }),
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  output: "static",
});
