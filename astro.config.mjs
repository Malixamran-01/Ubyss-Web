import react from "@astrojs/react";
import { defineConfig } from "astro/config";

try { process.loadEnvFile(); } catch { /* .env is optional */ }
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  integrations: [react()],
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: "github-dark-default" } },
});
