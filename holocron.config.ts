import type { HolocronConfig } from "@theholocron/cli";
import { defineConfig } from "@theholocron/cli";
import { compose, withCapabilities } from "@theholocron/cli/presets";

const { withNode } = withCapabilities;
const preset = compose(withNode());
export default defineConfig({
	...preset,
	description: "The Holocron Archives.",
	homepage: "https://docs.theholocron.dev/",
	repo: {
		...preset.repo,
		teams: [{ slug: "gatekeepers", permission: "maintain" }],
		topics: ["astro", "docs", "starlight"],
	},
	tasks: ["lint:code", "typecheck", "measure:bundle", "scan:secrets", "mark-stale", "greet", "update-deps", "label"],
	providers: {
		...preset.providers,
		secrets: "github",
	},
	agent: "claude",
	skills: ["git-safety", "pr-workflow", "commit-standards", "security-review"],
} satisfies HolocronConfig);
