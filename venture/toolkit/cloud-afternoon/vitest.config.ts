import { existsSync, readFileSync } from "node:fs";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

// TESTS ONLY: the table owner's connection string, read from the git-ignored .dev.vars.
// It is given to the test runtime here and is never a binding of the deployed Worker.
// (After cleanup .dev.vars is gone, so the database tests can't run until it is made again.)
const devVars = new URL("./.dev.vars", import.meta.url);
const owner = existsSync(devVars)
	? (readFileSync(devVars, "utf8").match(/^OWNER_DATABASE_URL=(.*)$/m)?.[1].trim() ?? "")
	: "";

export default defineConfig({
	plugins: [
		cloudflareTest({
			config: true,
			miniflare: { bindings: { OWNER_DATABASE_URL: owner } },
		}),
	],
});
