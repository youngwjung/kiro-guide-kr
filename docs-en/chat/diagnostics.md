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

7.  Diagnostics tool

On this page

# Diagnostics tool

## Overview[](#overview)

Kiro's diagnostics tool helps the agent understand and work with your code by integrating with your installed IDE extensions. This integration provides real-time error detection, syntax validation, and code analysis that improves AI assistance quality.

## How it works[](#how-it-works)

The diagnostics tool integrates with your installed IDE extensions to provide code analysis. When you have language extensions installed, Kiro can access:

-   **Real-time error detection** - Syntax errors, type mismatches, and compilation issues
-   **Language-specific insights** - Language semantics, imports, and dependencies
-   **Code quality analysis** - Linting rules, style violations, and best practices
-   **Contextual awareness** - Project structure, available APIs, and type definitions

## Getting started[](#getting-started)

1.  **Install Language Extensions** for your programming languages. See our language-specific guides for recommended extensions:
    
    -   [Python Guide](/docs/guides/languages-and-frameworks/python-guide/#extensions)
    -   [TypeScript/JavaScript Guide](/docs/guides/languages-and-frameworks/typescript-javascript-guide/#suggested-extensions)
    -   [Java Guide](/docs/guides/languages-and-frameworks/java-guide/#suggested-extensions)
2.  **Open a file** in your target language to activate the language server
    

The tool works automatically during agent execution - no additional configuration needed.

## Troubleshooting[](#troubleshooting)

If the agent isn't detecting code issues:

-   **Check Extension Status**: Verify the extension is enabled in the Extensions panel
-   **Review Output Panel**: Look for error messages from language servers
-   **Reload Window**: Use the command palette to reload if the language server isn't starting
-   **Update Extensions**: Keep extensions current for the latest capabilities

## Next steps[](#next-steps)

-   Explore our [language guides](/docs/guides/languages-and-frameworks) for language-specific setup
-   Learn about [combining diagnostics with dev servers](/docs/chat/dev-servers/#combining-with-code-diagnostics) for a complete development workflow

Page updated: November 16, 2025

[Dev servers](/docs/chat/dev-servers/)

[Agent notifications](/docs/chat/notifications/)

On this page

-   [Overview](#overview)
-   [How it works](#how-it-works)
-   [Getting started](#getting-started)
-   [Troubleshooting](#troubleshooting)
-   [Next steps](#next-steps)

* * *