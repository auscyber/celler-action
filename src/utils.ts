import { getInput } from "@actions/core";
import { exec } from "@actions/exec";

import { readFile } from "node:fs/promises";

export const INTERNAL_DRY_RUN = ["true", "1", "yes"].includes(
	getInput("__internal-dry-run", { required: false, trimWhitespace: true }),
);

export const saveStorePaths = async () => {
	await exec("sh", [
		"-c",
		// Lix doesn't have the `--json-format` flag (that's a later
		// upstream-Nix-only addition), so this relies on the older/only
		// `--json` schema: an array of objects, each with a `path` field.
		"nix path-info --all --json > ${RUNNER_TEMP:-/tmp}/attic-action-store-paths",
	]);
};

export const getStorePaths = async () => {
	const raw: unknown = JSON.parse(
		await readFile(`${process.env["RUNNER_TEMP"] || "/tmp"}/attic-action-store-paths`, "utf8"),
	);

	// Lix's `nix path-info --all --json` returns an array of objects, each
	// with a `path` field. Upstream Nix's default `--json` schema instead
	// returns an object keyed by store path, so `raw` isn't an array there.
	if (Array.isArray(raw)) {
		return (raw as Array<{ path: string }>).map((entry) => entry.path);
	}

	return Object.keys(raw as Record<string, unknown>);
};
