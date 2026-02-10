IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

[Model selection](/docs/chat/model-selection/)

[Autopilot](/docs/chat/autopilot/)

[Vibe vs. Spec](/docs/chat/vibe/)

[Slash commands](/docs/chat/slash-commands/)

[Terminal](/docs/chat/terminal/)

[Dev servers](/docs/chat/dev-servers/)

[Diagnostics tool](/docs/chat/diagnostics/)

[Agent notifications](/docs/chat/notifications/)

[Checkpoints](/docs/chat/checkpoints/)

[Summarization](/docs/chat/summarization/)

[Subagents](/docs/chat/subagents/)

[Web tools](/docs/chat/webtools/)

[Powers](/docs/powers/)

[Hooks](/docs/hooks/)

[Steering](/docs/steering/)[Agent Skills](/docs/skills/)

[MCP](/docs/mcp/)

[Guides](/docs/guides/)

[Billing for individuals](/docs/billing/)

[Enterprise billing](/docs/enterprise/getting-started/)

[Troubleshooting](/docs/troubleshooting/)

[Privacy and security](/docs/privacy-and-security/)

1.  [Docs](/docs)

3.  [IDE](/docs)

5.  [Chat](/docs/chat)

7.  Slash commands

On this page

# Slash commands

Slash commands let you run [hooks](/docs/hooks) and pull in [steering files](/docs/steering) on demand, directly from the chat. Type `/` in the chat input to see available commands and execute them instantly.

## Command types[](#command-types)

### Hooks[](#hooks)

[Hooks](/docs/hooks) with manual triggers appear in the slash command menu. When you select a hook, Kiro executes it immediately in your current session. Here are some examples of hooks you might create:

| Command | Description |
| --- | --- |
| `/sync-source-to-docs` | Syncs source file changes to documentation |
| `/run-tests` | Executes your configured test suite |
| `/generate-changelog` | Creates changelog from recent commits |

### Steering files[](#steering-files)

[Steering files](/docs/steering) configured with [manual inclusion](/docs/steering#manual-inclusion) appear as slash commands. Unlike always-on steering that's automatically included in every conversation, manual steering files let you pull in specific guidance only when you need it. When selected, the file's contents are added to your current conversation context. Here are some examples:

| Command | Description |
| --- | --- |
| `/accessibility` | Accessibility guidelines for UI components |
| `/code-review` | Code review checklist and feedback principles |
| `/performance` | React and Next.js performance optimization tips |
| `/refactor` | Refactoring rules and common patterns |
| `/testing` | Testing standards and Jest/RTL conventions |

## How it works[](#how-it-works)

### Adding hooks[](#adding-hooks)

To add a hook as a slash command, set its trigger type to **Manual**. See [Hook types](/docs/hooks/types) for details.

### Adding steering files[](#adding-steering-files)

To add a steering file as a slash command, set `inclusion: manual` in the frontmatter. See [Steering](/docs/steering#manual-inclusion) for configuration options.

### Using slash commands[](#using-slash-commands)

1.  Type `/` in the chat input field
2.  Browse or search the available commands
3.  Select a command and press Enter

## Best practices[](#best-practices)

-   **Use descriptive names** — Clear names like `/run-e2e-tests` or `/accessibility` make commands easy to find
-   **Context switching** — Create [steering files](/docs/steering) for different workflows (frontend, backend, testing) and switch between them as needed
-   **Combine with `#` providers** — Slash commands work alongside [context providers](/docs/chat#context-management) for maximum control

Page updated: December 3, 2025

[Vibe vs. Spec](/docs/chat/vibe/)

[Terminal](/docs/chat/terminal/)

On this page

-   [Command types](#command-types)
-   [Hooks](#hooks)
-   [Steering files](#steering-files)
-   [How it works](#how-it-works)
-   [Adding hooks](#adding-hooks)
-   [Adding steering files](#adding-steering-files)
-   [Using slash commands](#using-slash-commands)
-   [Best practices](#best-practices)

* * *