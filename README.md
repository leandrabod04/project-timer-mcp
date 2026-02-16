# Project Timer MCP Server

This MCP server adds a simple task timer capability to Claude Code. It allows users to start and stop timers for named tasks and returns the elapsed time in seconds. This is useful for tracking how long coding, studying, or other development tasks take directly inside an AI-assisted workflow. The server is designed to be lightweight and easy to understand for beginners learning how MCP servers work.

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
Timers persist only as local files and are intended for single-user, short-term task tracking.
