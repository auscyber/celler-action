import * as core from "@actions/core";
import { exec } from "@actions/exec";
import { INTERNAL_DRY_RUN, saveStorePaths } from "../utils";

export const configure = async () => {
	core.startGroup("Configure Celler");

	try {
		const endpoint = core.getInput("endpoint");
		const cache = core.getInput("cache");
		const token = core.getInput("token");
		const skipUse = core.getInput("skip-use");

		core.info("Logging in to Celler cache");
		if (!INTERNAL_DRY_RUN) await exec("celler", ["login", "--set-default", cache, endpoint, token]);

		if (skipUse === "true") {
			core.info("Not adding Celler cache to substituters as skip-use is set to true");
		} else {
			core.info("Adding Celler cache to substituters");
			if (!INTERNAL_DRY_RUN) await exec("celler", ["use", cache]);
		}

		core.info("Collecting store paths before build");
		await saveStorePaths();
	} catch (e) {
		core.setFailed(`Action failed with error: ${e}`);
	}

	core.endGroup();
};
