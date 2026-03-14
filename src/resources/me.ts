import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface ActionOpts {
  json?: boolean;
  format?: string;
}

export const meResource = new Command("me")
  .description("Get current user profile");

// ── GET ───────────────────────────────────────────────
meResource
  .command("get")
  .description("Get your user profile")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExample:\n  calcom-cli me get --json")
  .action(async (opts: ActionOpts) => {
    try {
      const response = await client.get("/me") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
