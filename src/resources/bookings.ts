import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface ActionOpts {
  json?: boolean;
  format?: string;
  fields?: string;
  status?: string;
  eventTypeId?: string;
  afterStart?: string;
  beforeEnd?: string;
  attendeeEmail?: string;
  attendeeName?: string;
  teamsIds?: string;
  eventTypeIds?: string;
  sortStart?: string;
  sortEnd?: string;
  sortCreated?: string;
  cursor?: string;
  limit?: string;
  cancellationReason?: string;
  start?: string;
  rescheduleReason?: string;
}

export const bookingsResource = new Command("bookings")
  .description("Manage bookings");

// ── LIST ──────────────────────────────────────────────
bookingsResource
  .command("list")
  .description("List all bookings")
  .option("--status <status>", "Filter by status")
  .option("--event-type-id <id>", "Filter by event type ID")
  .option("--after-start <date>", "Filter bookings starting after date")
  .option("--before-end <date>", "Filter bookings ending before date")
  .option("--attendee-email <email>", "Filter by attendee email")
  .option("--attendee-name <name>", "Filter by attendee name")
  .option("--teams-ids <ids>", "Filter by team IDs (comma-separated)")
  .option("--event-type-ids <ids>", "Filter by event type IDs (comma-separated)")
  .option("--sort-start <order>", "Sort by start time (asc/desc)")
  .option("--sort-end <order>", "Sort by end time (asc/desc)")
  .option("--sort-created <order>", "Sort by created time (asc/desc)")
  .option("--cursor <cursor>", "Pagination cursor")
  .option("--limit <n>", "Max results to return")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .option("--fields <cols>", "Comma-separated columns to display")
  .addHelpText("after", "\nExample:\n  calcom-cli bookings list --status upcoming --limit 10 --json")
  .action(async (opts: ActionOpts) => {
    try {
      const params: Record<string, string> = {};
      if (opts.status) params.status = opts.status;
      if (opts.eventTypeId) params.eventTypeId = opts.eventTypeId;
      if (opts.afterStart) params.afterStart = opts.afterStart;
      if (opts.beforeEnd) params.beforeEnd = opts.beforeEnd;
      if (opts.attendeeEmail) params.attendeeEmail = opts.attendeeEmail;
      if (opts.attendeeName) params.attendeeName = opts.attendeeName;
      if (opts.teamsIds) params.teamsIds = opts.teamsIds;
      if (opts.eventTypeIds) params.eventTypeIds = opts.eventTypeIds;
      if (opts.sortStart) params.sortStart = opts.sortStart;
      if (opts.sortEnd) params.sortEnd = opts.sortEnd;
      if (opts.sortCreated) params.sortCreated = opts.sortCreated;
      if (opts.cursor) params.cursor = opts.cursor;
      if (opts.limit) params.limit = opts.limit;
      
      const response = await client.get("/bookings", params) as any;
      const data = response?.data ?? response;
      const fields = opts.fields?.split(",");
      output(data, { json: opts.json, format: opts.format, fields });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
bookingsResource
  .command("get")
  .description("Get a specific booking by UID")
  .argument("<uid>", "Booking UID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExample:\n  calcom-cli bookings get abc123")
  .action(async (uid: string, opts: ActionOpts) => {
    try {
      const response = await client.get(`/bookings/${uid}`) as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CANCEL ────────────────────────────────────────────
bookingsResource
  .command("cancel")
  .description("Cancel a booking")
  .argument("<uid>", "Booking UID")
  .option("--cancellation-reason <reason>", "Reason for cancellation")
  .option("--json", "Output as JSON")
  .addHelpText("after", '\nExample:\n  calcom-cli bookings cancel abc123 --cancellation-reason "Schedule conflict"')
  .action(async (uid: string, opts: ActionOpts) => {
    try {
      const body: Record<string, unknown> = {};
      if (opts.cancellationReason) body.cancellationReason = opts.cancellationReason;
      
      const response = await client.post(`/bookings/${uid}/cancel`, body) as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── RESCHEDULE ────────────────────────────────────────
bookingsResource
  .command("reschedule")
  .description("Reschedule a booking")
  .argument("<uid>", "Booking UID")
  .requiredOption("--start <datetime>", "New start time (ISO 8601)")
  .option("--reschedule-reason <reason>", "Reason for rescheduling")
  .option("--json", "Output as JSON")
  .addHelpText("after", '\nExample:\n  calcom-cli bookings reschedule abc123 --start "2024-01-15T10:00:00Z"')
  .action(async (uid: string, opts: ActionOpts) => {
    try {
      const body: Record<string, unknown> = {
        start: opts.start,
      };
      if (opts.rescheduleReason) body.rescheduleReason = opts.rescheduleReason;
      
      const response = await client.post(`/bookings/${uid}/reschedule`, body) as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CONFIRM ───────────────────────────────────────────
bookingsResource
  .command("confirm")
  .description("Confirm a booking")
  .argument("<uid>", "Booking UID")
  .option("--json", "Output as JSON")
  .addHelpText("after", "\nExample:\n  calcom-cli bookings confirm abc123")
  .action(async (uid: string, opts: ActionOpts) => {
    try {
      const response = await client.post(`/bookings/${uid}/confirm`, {}) as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
