#!/usr/bin/env bun
import { Command } from "commander";
import { globalFlags } from "./lib/config.js";
import { authCommand } from "./commands/auth.js";
import { schedulesResource } from "./resources/schedules.js";
import { bookingsResource } from "./resources/bookings.js";
import { eventTypesResource } from "./resources/event-types.js";
import { slotsResource } from "./resources/slots.js";
import { meResource } from "./resources/me.js";

const program = new Command();

program
  .name("calcom-cli")
  .description("CLI for the Cal.com API v2")
  .version("0.1.0")
  .option("--json", "Output as JSON", false)
  .option("--format <fmt>", "Output format: text, json, csv, yaml", "text")
  .option("--verbose", "Enable debug logging", false)
  .option("--no-color", "Disable colored output")
  .option("--no-header", "Omit table/csv headers (for piping)")
  .hook("preAction", (_thisCmd, actionCmd) => {
    const root = actionCmd.optsWithGlobals();
    globalFlags.json = root.json ?? false;
    globalFlags.format = root.format ?? "text";
    globalFlags.verbose = root.verbose ?? false;
    globalFlags.noColor = root.color === false;
    globalFlags.noHeader = root.header === false;
  });

// Built-in commands
program.addCommand(authCommand);

// Cal.com API resources
program.addCommand(schedulesResource);
program.addCommand(bookingsResource);
program.addCommand(eventTypesResource);
program.addCommand(slotsResource);
program.addCommand(meResource);

program.parse();
