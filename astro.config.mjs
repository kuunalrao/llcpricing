import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import lit from "@astrojs/lit";

// https://astro.build/config
export default defineConfig({
  site: 'https://demo.autoworkflow.us', // Used for canonical URLs and the sitemap
  sitemap: true,
  integrations: [sitemap(), mdx(), lit(), icon()],
});
