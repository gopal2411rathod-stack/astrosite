import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
export default defineConfig({
  site: "https://hegrix.com",
  trailingSlash: "always",
  output: "server",
  adapter: vercel(),
  compressHTML: true,
});
