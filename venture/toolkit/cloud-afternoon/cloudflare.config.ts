import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "postai-toolkit",
		// Today's date in UTC when this step was built (21 December 2026).
		compatibilityDate: "2026-12-21",
		entrypoint,
		env: {
			// The Worker's own Neon role (no BYPASSRLS). Local: .dev.vars. Deployed: a Worker secret.
			DATABASE_URL: bindings.secret(),
		},
		exports: {
			// One SQLite-backed Durable Object class; each company gets its own named instance.
			CompanyCounter: exports.durableObject({ storage: "sqlite" }),
		},
	},
});
