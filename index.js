// =============================================================
// project-timer-mcp — A simple MCP server for Claude Code
//
// This server exposes two tools:
//   1. start_timer  – begins tracking time for a named task
//   2. stop_timer   – stops the timer and returns elapsed seconds
//
// Timer data is stored as small JSON files in ~/mcp-timers/
// =============================================================

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs";
import path from "path";
import os from "os";

// --- Directory where we persist timer files ---
const TIMERS_DIR = path.join(os.homedir(), "mcp-timers");

// Create the timers directory if it doesn't exist yet
if (!fs.existsSync(TIMERS_DIR)) {
  fs.mkdirSync(TIMERS_DIR, { recursive: true });
}

// Helper: build the file path for a given task name
function timerFilePath(taskName) {
  // Replace any characters that aren't safe for filenames
  const safeName = taskName.replace(/[^a-zA-Z0-9_-]/g, "_");
  return path.join(TIMERS_DIR, `${safeName}.json`);
}

// --- Create the MCP server ---
const server = new McpServer({
  name: "project-timer",   // human-readable server name
  version: "1.0.0",
});

// ========================
// Tool 1: start_timer
// ========================
// Saves the current timestamp so we can measure elapsed time later.
server.tool(
  "start_timer",                          // tool name
  "Start a timer for a task",             // description shown to Claude
  { task_name: z.string() },              // input schema (validated with Zod)
  async ({ task_name }) => {
    const startTime = Date.now();         // current time in milliseconds

    // Write a small JSON file: { "task": "...", "startTime": 1234567890 }
    const data = { task: task_name, startTime };
    fs.writeFileSync(timerFilePath(task_name), JSON.stringify(data, null, 2));

    return {
      content: [
        {
          type: "text",
          text: `Timer started for "${task_name}" at ${new Date(startTime).toLocaleTimeString()}.`,
        },
      ],
    };
  }
);

// ========================
// Tool 2: stop_timer
// ========================
// Reads the saved start time, calculates the elapsed duration, and cleans up.
server.tool(
  "stop_timer",                           // tool name
  "Stop a timer and return elapsed time", // description shown to Claude
  { task_name: z.string() },              // input schema
  async ({ task_name }) => {
    const filePath = timerFilePath(task_name);

    // Make sure a timer was actually started for this task
    if (!fs.existsSync(filePath)) {
      return {
        content: [
          {
            type: "text",
            text: `No running timer found for "${task_name}". Did you start one first?`,
          },
        ],
        isError: true,
      };
    }

    // Read the saved start time
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const elapsedMs = Date.now() - data.startTime;
    const elapsedSec = (elapsedMs / 1000).toFixed(2);

    // Clean up — remove the timer file now that we're done
    fs.unlinkSync(filePath);

    return {
      content: [
        {
          type: "text",
          text: `Timer stopped for "${task_name}". Elapsed time: ${elapsedSec} seconds.`,
        },
      ],
    };
  }
);

// --- Start the server using stdio transport ---
// Claude Code communicates with MCP servers over stdin/stdout.
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("project-timer MCP server is running");  // stderr so it doesn't interfere with MCP protocol on stdout
}

main();
