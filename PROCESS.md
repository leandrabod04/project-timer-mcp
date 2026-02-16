## What I Built
I built a simple MCP server that adds task timing functionality to Claude Code. The server provides two tools: one to start a timer and another to stop it and calculate elapsed time. I chose this design because it is simple, useful, and demonstrates how MCP tools interact with local files.

## How Claude Code Helped
Claude Code generated the initial server structure, including the MCP SDK setup and tool definitions. A prompt asking for a simple two-tool server worked well. Claude also helped fix a file path issue when saving timer data.

## Debugging Journey
I encountered an error related to file paths when testing the server. The timer files were not being created correctly. I fixed this by ensuring the directory existed before writing files. Testing with `node index.js` helped confirm the server ran without errors.

## How MCP Works
MCP servers expose tools that AI coding tools can call. The server runs locally and communicates with Claude Code through standard input/output. Each tool is defined with parameters and a handler function that performs actions like reading or writing files.

## What I’d Do Differently
Next time, I would add better error handling for missing timers and possibly return formatted time instead of just seconds.