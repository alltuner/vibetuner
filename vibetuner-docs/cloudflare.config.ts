// ABOUTME: Deployment config for vibetuner.alltuner.com, an assets-only Worker (vibetuner-alltuner-com) serving ./site.
// ABOUTME: Workers Builds runs `cf deploy ./site` on the production branch and `cf previews deploy ./site` on others.
import { defineConfig } from "cf/config";

export default defineConfig({
	accountId: "7c68c577dbb1358c9476cf9eb252ea2d",
	worker: {
		name: "vibetuner-alltuner-com",
		compatibilityDate: "2026-10-26",
		// Branch preview URLs live on workers.dev and need it enabled; a custom
		// domain would otherwise switch both off.
		workersDev: true,
		previewUrls: true,
		assets: {
			notFoundHandling: "404-page",
		},
		domains: ["vibetuner.alltuner.com"],
	},
});
