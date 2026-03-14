import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface ActionOpts {
  json?: boolean;
  format?: string;
  fields?: string;
  name?: string;
  timeZone?: string;
  isDefault?: boolean;
  availability?: string;
}

export const schedulesResource = new Command("schedules")
  .description("Manage schedules");

// ── LIST ──────────────────────────────────────────────
schedulesResource
  .command("list")
  .description("List all schedules")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .option("--fields <cols>", "Comma-separated columns to display")
  .addHelpText("after", "\nExample:\n  calcom-cli schedules list --json")
  .action(async (opts: ActionOpts) => {
    try {
      const response = await client.get("/schedules", undefined, "2024-06-11") as any;
      const data = response?.data ?? response;
      const fields = opts.fields?.split(",");
      output(data, { json: opts.json, format: opts.format, fields });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
schedulesResource
  .command("get")
  .description("Get a specific schedule by ID")
  .argument("<id>", "Schedule ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExample:\n  calcom-cli schedules get 12345")
  .action(async (id: string, opts: ActionOpts) => {
    try {
      const response = await client.get(`/schedules/${id}`, undefined, "2024-06-11") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CREATE ────────────────────────────────────────────
schedulesResource
  .command("create")
  .description("Create a new schedule")
  .requiredOption("--name <name>", "Name for the schedule")
  .requiredOption("--time-zone <tz>", "Time zone (e.g., America/New_York)")
  .option("--is-default", "Set as default schedule")
  .option("--availability <json>", "Availability rules as JSON string")
  .option("--json", "Output as JSON")
  .addHelpText("after", '\nExample:\n  calcom-cli schedules create --name "Work Hours" --time-zone "America/New_York"')
  .action(async (opts: ActionOpts) => {
    try {
      const body: Record<string, unknown> = {
        name: opts.name,
        timeZone: opts.timeZone,
      };
      if (opts.isDefault !== undefined) body.isDefault = opts.isDefault;
      if (opts.availability) body.availability = JSON.parse(opts.availability);
      
      const response = await client.post("/schedules", body, "2024-06-11") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── UPDATE ────────────────────────────────────────────
schedulesResource
  .command("update")
  .description("Update an existing schedule")
  .argument("<id>", "Schedule ID")
  .option("--name <name>", "New name")
  .option("--time-zone <tz>", "New time zone")
  .option("--is-default", "Set as default schedule")
  .option("--availability <json>", "Availability rules as JSON string")
  .option("--json", "Output as JSON")
  .addHelpText("after", '\nExample:\n  calcom-cli schedules update 12345 --name "Updated Hours"')
  .action(async (id: string, opts: ActionOpts) => {
    try {
      const body: Record<string, unknown> = {};
      if (opts.name) body.name = opts.name;
      if (opts.timeZone) body.timeZone = opts.timeZone;
      if (opts.isDefault !== undefined) body.isDefault = opts.isDefault;
      if (opts.availability) body.availability = JSON.parse(opts.availability);
      
      const response = await client.patch(`/schedules/${id}`, body, "2024-06-11") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── DELETE ────────────────────────────────────────────
schedulesResource
  .command("delete")
  .description("Delete a schedule")
  .argument("<id>", "Schedule ID")
  .option("--json", "Output as JSON")
  .addHelpText("after", "\nExample:\n  calcom-cli schedules delete 12345")
  .action(async (id: string, opts: ActionOpts) => {
    try {
      await client.delete(`/schedules/${id}`, "2024-06-11");
      output({ deleted: true, id }, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
