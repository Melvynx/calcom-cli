import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface ActionOpts {
  json?: boolean;
  format?: string;
  fields?: string;
  startTime?: string;
  endTime?: string;
  eventTypeId?: string;
  eventTypeSlug?: string;
  duration?: string;
  timeZone?: string;
}

export const slotsResource = new Command("slots")
  .description("Query available time slots");

// ── LIST ──────────────────────────────────────────────
slotsResource
  .command("list")
  .description("List available time slots")
  .requiredOption("--start-time <datetime>", "Start time (ISO 8601)")
  .requiredOption("--end-time <datetime>", "End time (ISO 8601)")
  .option("--event-type-id <id>", "Event type ID")
  .option("--event-type-slug <slug>", "Event type slug")
  .option("--duration <minutes>", "Duration in minutes")
  .option("--time-zone <tz>", "Time zone (e.g., America/New_York)")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .option("--fields <cols>", "Comma-separated columns to display")
  .addHelpText("after", '\nExample:\n  calcom-cli slots list --start-time "2024-01-15T00:00:00Z" --end-time "2024-01-16T00:00:00Z" --event-type-id 123')
  .action(async (opts: ActionOpts) => {
    try {
      const params: Record<string, string> = {
        startTime: opts.startTime!,
        endTime: opts.endTime!,
      };
      if (opts.eventTypeId) params.eventTypeId = opts.eventTypeId;
      if (opts.eventTypeSlug) params.eventTypeSlug = opts.eventTypeSlug;
      if (opts.duration) params.duration = opts.duration;
      if (opts.timeZone) params.timeZone = opts.timeZone;
      
      const response = await client.get("/slots/available", params) as any;
      const data = response?.data ?? response;
      const fields = opts.fields?.split(",");
      output(data, { json: opts.json, format: opts.format, fields });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
