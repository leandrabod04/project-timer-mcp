## What I Built
I built a simple MCP server that adds task timing functionality to Claude Code. The server provides two tools: one to start a timer and another to stop it and calculate elapsed time for a named task. I chose this design because it is simple, practical, and clearly demonstrates how MCP tools interact with the local file system. Each timer is stored as a file, which made the logic easy to follow and debug.

## How Claude Code Helped
Claude Code helped generate the initial structure of the MCP server, including importing the MCP SDK and defining tool schemas. A prompt asking for a simple two-tool server worked well and produced readable, commented code. Claude Code also helped adjust file handling logic when I needed to ensure timer data was saved and retrieved correctly.

## Debugging Journey
During testing, I encountered an issue where timer files were not being created properly. This caused the stop_timer tool to fail because it could not find the saved start time. I debugged this by running the server locally with `node index.js` and reviewing the file paths. The issue was resolved by ensuring the directory existed before writing files.

## How MCP Works
MCP servers run locally and expose tools that AI coding tools like Claude Code can call. Communication happens through standard input and output. Each tool has defined parameters and a handler function that performs actions such as reading or writing files and returning results.

## What I’d Do Differently
If I had more time, I would improve error handling, add formatted time output, and allow multiple timers to run simultaneously.