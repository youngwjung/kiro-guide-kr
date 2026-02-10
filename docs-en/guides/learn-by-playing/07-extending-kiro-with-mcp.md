IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

[Powers](/docs/powers/)

[Hooks](/docs/hooks/)

[Steering](/docs/steering/)[Agent Skills](/docs/skills/)

[MCP](/docs/mcp/)

[Guides](/docs/guides/)

[Language support](/docs/guides/languages-and-frameworks/)

[Learn by playing](/docs/guides/learn-by-playing/)

[Setup dev environment and launch the game](/docs/guides/learn-by-playing/00-setup/)

[Steering Kiro, and improving the game homepage](/docs/guides/learn-by-playing/01-improve-the-homepage/)

[Fixing a subtle physics bug](/docs/guides/learn-by-playing/02-physics-bug/)

[Fixing an interactions bug across several files](/docs/guides/learn-by-playing/03-interactions-bug/)

[Vibe refactoring is 50% of vibe coding](/docs/guides/learn-by-playing/04-dry-code-refactor/)

[Using specifications for complex work](/docs/guides/learn-by-playing/05-using-specs-for-complex-work/)

[Managing game assets with agent hooks](/docs/guides/learn-by-playing/06-managing-assets-with-agent-hooks/)

[Extending Kiro with MCP](/docs/guides/learn-by-playing/07-extending-kiro-with-mcp/)

[Conclusion](/docs/guides/learn-by-playing/99-conclusion/)

[Migrating from VSCode](/docs/guides/migrating-from-vscode/)

[Billing for individuals](/docs/billing/)

[Enterprise billing](/docs/enterprise/getting-started/)

[Troubleshooting](/docs/troubleshooting/)

[Privacy and security](/docs/privacy-and-security/)

1.  [Docs](/docs)

3.  [IDE](/docs)

5.  [Guides](/docs/guides)

7.  [Learn by playing](/docs/guides/learn-by-playing)

9.  Extending Kiro with MCP

# Extending Kiro with MCP

This module assumes you have already launched the game locally, by following [the setup instructions](../00-setup).

In previous modules we:

-   [Wrote HTML and CSS to improve the homepage](../01-improve-the-homepage)
-   [Fixed a physics bug in the core of the game's physics engine](../02-physics-bug)
-   [Fixed an interactions bug through an logic refactor](../03-interactions-bug)
-   [Did a DRY refactor across many components](../04-dry-code-refactor/)
-   [Built a more complex feature using specifications](../05-using-specs-for-complex-work/)
-   [Setup an automation for asset management using agent hooks](../06-managing-assets-with-agent-hooks/)

Now it's time to customize Kiro itself, to adjust it's behavior for more advanced use cases. To do this, we are going to add some new abilities to Kiro via [Model Context Protocol](https://modelcontextprotocol.io/introduction) (MCP).

1

#### Setup an MCP server

Kiro comes with built-in MCP support. Click the Kiro "ghost" tab and look for "MCP Servers" on the list. Click "+" to start adding an MCP server.

![alt !!alt](../../assets/images/9537472a.png)

Modify the contents of the `mcp.json` file that is opened. Because this guide is using Podman throughout, we are going to run the MCP server as a container using Podman. This will help keep the MCP server isolated from our host machine:

json

`{   "mcpServers": {    "memory": {      "enabled": true,      "command": "podman",      "args": [        "run",        "-i",        "--rm",        "-v",        "memories:/memories",        "--env",        "MEMORY_FILE_PATH=/memories/memory.json",        "mcp/memory"      ],      "autoApprove": [        "create_entities",        "create_relations",        "add_observations",        "delete_entities",        "delete_observations",        "delete_relations",        "read_graph",        "search_nodes",        "open_nodes"      ]    },    "sequentialthinking": {      "command": "podman",      "args": [        "run",        "-i",        "--rm",        "mcp/sequentialthinking"      ],      "autoApprove": [        "sequentialthinking"      ]    }  } }`

This configuration adds two new MCP servers to Kiro.

The first MCP server contains tools for tracking and querying long term memories. The memories will be stored in a local Podman volume, and can therefore persist across Kiro sessions. You can even reuse these memories from outside of Kiro or bring in memories that were generated from other external sources.

The second server helps Kiro to extend it's thinking and spend more time planning prior to getting to work on a task.

2

#### Add memories to Kiro

You can now modify Kiro's behaviors to make use of the new MCP server tools.

Create a file at `.kiro/steering/behavior.md`

Put the following content into the file:

md

  ``Each time you start working, put a `user_request`  type entity into the knowledge graph using the `create_entities` tool.  After you work, add observations to that entity  about what you did, how many files you touched, how many lines, etc.``

Now ask Kiro to do something in the project:

`Rewrite the README.md as if it was written by a pirate.`

![alt !!alt](../../assets/images/ece7d4e6.png)

Now you can use a followup prompt to query the knowledge graph:

`Search nodes for user_request and write me a commit message based on what you see`

Example output:

md

`docs: transform README.md with pirate-themed language - Rewrote entire README.md in pirate style - Added nautical references and pirate slang throughout - Maintained all original information and links - Changed section titles to pirate-appropriate terms - Added humorous pirate expressions and threats - Preserved functionality while enhancing user experience with thematic language`

3

#### Modify thinking behavior

Modify the file at `.kiro/steering/behavior.md`

Put the following content into the file:

md

`When planning how to do something, use the sequentialthinking tool to plan the next several steps.`

Now try asking the chat:

`Let's do something super cool in this project`

![alt !!alt](../../assets/images/56dc7d9e.png)

4

#### Find more MCP servers

-   [Awesome MCP Servers](https://github.com/wong2/awesome-mcp-servers)
-   [AWS MCP Servers](https://awslabs.github.io/mcp/)

In this module you have learned the basics of how to extend Kiro with additional context sources, tools, and behaviors. There are countless MCP servers available, and they can be combined together in fascinating ways to augment Kiro's abilities to work on your project.

Go have fun!

Onward to the [conclusion](../99-conclusion)

Page updated: November 18, 2025

[Managing game assets with agent hooks](/docs/guides/learn-by-playing/06-managing-assets-with-agent-hooks/)

[Conclusion](/docs/guides/learn-by-playing/99-conclusion/)

* * *