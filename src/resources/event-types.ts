import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface ActionOpts {
  json?: boolean;
  format?: string;
  fields?: string;
  eventSlug?: string;
  title?: string;
  slug?: string;
  lengthInMinutes?: string;
  description?: string;
  locations?: string;
  bookingFields?: string;
  disableGuests?: boolean;
  slotInterval?: string;
  minimumBookingNotice?: string;
  beforeEventBuffer?: string;
  afterEventBuffer?: string;
  scheduleId?: string;
}

export const eventTypesResource = new Command("event-types")
  .description("Manage event types");

// ── LIST ──────────────────────────────────────────────
eventTypesResource
  .command("list")
  .description("List all event types")
  .option("--event-slug <slug>", "Filter by event slug")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .option("--fields <cols>", "Comma-separated columns to display")
  .addHelpText("after", "\nExample:\n  calcom-cli event-types list --json")
  .action(async (opts: ActionOpts) => {
    try {
      const params: Record<string, string> = {};
      if (opts.eventSlug) params.eventSlug = opts.eventSlug;
      
      const response = await client.get("/event-types", undefined, "2024-06-14", params) as any;
      const data = response?.data ?? response;
      const fields = opts.fields?.split(",");
      output(data, { json: opts.json, format: opts.format, fields });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── GET ───────────────────────────────────────────────
eventTypesResource
  .command("get")
  .description("Get a specific event type by ID")
  .argument("<id>", "Event type ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExample:\n  calcom-cli event-types get 12345")
  .action(async (id: string, opts: ActionOpts) => {
    try {
      const response = await client.get(`/event-types/${id}`, undefined, "2024-06-14") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── CREATE ────────────────────────────────────────────
eventTypesResource
  .command("create")
  .description("Create a new event type")
  .requiredOption("--title <title>", "Event type title")
  .requiredOption("--slug <slug>", "Event type slug (URL-friendly)")
  .requiredOption("--length-in-minutes <n>", "Duration in minutes")
  .option("--description <desc>", "Event description")
  .option("--locations <json>", "Locations as JSON array")
  .option("--booking-fields <json>", "Booking fields as JSON array")
  .option("--disable-guests", "Disable guests from being added")
  .option("--slot-interval <n>", "Slot interval in minutes")
  .option("--minimum-booking-notice <n>", "Minimum booking notice in minutes")
  .option("--before-event-buffer <n>", "Buffer before event in minutes")
  .option("--after-event-buffer <n>", "Buffer after event in minutes")
  .option("--schedule-id <id>", "Schedule ID to use")
  .option("--json", "Output as JSON")
  .addHelpText("after", '\nExample:\n  calcom-cli event-types create --title "30min Meeting" --slug "30min" --length-in-minutes 30')
  .action(async (opts: ActionOpts) => {
    try {
      const body: Record<string, unknown> = {
        title: opts.title,
        slug: opts.slug,
        lengthInMinutes: parseInt(opts.lengthInMinutes!),
      };
      if (opts.description) body.description = opts.description;
      if (opts.locations) body.locations = JSON.parse(opts.locations);
      if (opts.bookingFields) body.bookingFields = JSON.parse(opts.bookingFields);
      if (opts.disableGuests !== undefined) body.disableGuests = opts.disableGuests;
      if (opts.slotInterval) body.slotInterval = parseInt(opts.slotInterval);
      if (opts.minimumBookingNotice) body.minimumBookingNotice = parseInt(opts.minimumBookingNotice);
      if (opts.beforeEventBuffer) body.beforeEventBuffer = parseInt(opts.beforeEventBuffer);
      if (opts.afterEventBuffer) body.afterEventBuffer = parseInt(opts.afterEventBuffer);
      if (opts.scheduleId) body.scheduleId = opts.scheduleId;
      
      const response = await client.post("/event-types", body, "2024-06-14") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── UPDATE ────────────────────────────────────────────
eventTypesResource
  .command("update")
  .description("Update an existing event type")
  .argument("<id>", "Event type ID")
  .option("--title <title>", "Event type title")
  .option("--slug <slug>", "Event type slug")
  .option("--length-in-minutes <n>", "Duration in minutes")
  .option("--description <desc>", "Event description")
  .option("--locations <json>", "Locations as JSON array")
  .option("--booking-fields <json>", "Booking fields as JSON array")
  .option("--disable-guests", "Disable guests from being added")
  .option("--slot-interval <n>", "Slot interval in minutes")
  .option("--minimum-booking-notice <n>", "Minimum booking notice in minutes")
  .option("--before-event-buffer <n>", "Buffer before event in minutes")
  .option("--after-event-buffer <n>", "Buffer after event in minutes")
  .option("--schedule-id <id>", "Schedule ID to use")
  .option("--json", "Output as JSON")
  .addHelpText("after", '\nExample:\n  calcom-cli event-types update 12345 --title "Updated Meeting"')
  .action(async (id: string, opts: ActionOpts) => {
    try {
      const body: Record<string, unknown> = {};
      if (opts.title) body.title = opts.title;
      if (opts.slug) body.slug = opts.slug;
      if (opts.lengthInMinutes) body.lengthInMinutes = parseInt(opts.lengthInMinutes);
      if (opts.description) body.description = opts.description;
      if (opts.locations) body.locations = JSON.parse(opts.locations);
      if (opts.bookingFields) body.bookingFields = JSON.parse(opts.bookingFields);
      if (opts.disableGuests !== undefined) body.disableGuests = opts.disableGuests;
      if (opts.slotInterval) body.slotInterval = parseInt(opts.slotInterval);
      if (opts.minimumBookingNotice) body.minimumBookingNotice = parseInt(opts.minimumBookingNotice);
      if (opts.beforeEventBuffer) body.beforeEventBuffer = parseInt(opts.beforeEventBuffer);
      if (opts.afterEventBuffer) body.afterEventBuffer = parseInt(opts.afterEventBuffer);
      if (opts.scheduleId) body.scheduleId = opts.scheduleId;
      
      const response = await client.patch(`/event-types/${id}`, body, "2024-06-14") as any;
      const data = response?.data ?? response;
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// ── DELETE ────────────────────────────────────────────
eventTypesResource
  .command("delete")
  .description("Delete an event type")
  .argument("<id>", "Event type ID")
  .option("--json", "Output as JSON")
  .addHelpText("after", "\nExample:\n  calcom-cli event-types delete 12345")
  .action(async (id: string, opts: ActionOpts) => {
    try {
      await client.delete(`/event-types/${id}`, "2024-06-14");
      output({ deleted: true, id }, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
