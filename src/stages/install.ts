import * as core from "@actions/core";
import { exec } from "@actions/exec";
import { findInPath } from "@actions/io";

export const install = async () => {
	core.startGroup("Install Celler client");

	core.info("Installing Celler client");

	const inputsFrom = core.getInput("inputs-from");
	const flakeRef = core.getInput("flake-ref") || "github:blitz/celler#celler";

	try {
		if (inputsFrom) {
			await exec("nix", ["profile", "install", "--inputs-from", inputsFrom, "celler#celler"]);
		} else {
			await exec("nix", ["profile", "install", flakeRef]);
		}
	} catch (e) {
		core.setFailed(`Action failed with error: ${e}`);
	}

	core.endGroup();
};

export const isInstalled = async () => {
	return (await findInPath("celler")).length > 0;
};
