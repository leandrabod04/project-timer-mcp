# Project Timer MCP Server

This MCP server adds a simple task timer to Claude Code. It allows starting and stopping timers for named tasks and returns the elapsed time. This is useful for tracking how long coding or study tasks take directly inside an AI coding workflow.

## Installation
1. Clone the repository
2. Run `npm install`
3. Register the server using:
   `claude mcp add --transport stdio project-timer-mcp -- node /full/path/index.js`
4. Reconnect MCP in Claude Code using `/mcp`

## Usage Examples
- Start a timer for a task: `start_timer("homework")`
- Stop the timer and get elapsed time: `stop_timer("homework")`
- Track multiple tasks by using different task names

## Limitations
Timers persist only as local files and are not meant for long-term tracking or concurrent users.