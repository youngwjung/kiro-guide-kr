IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Interface](/docs/editor/interface/)

[Keyboard shortcuts](/docs/editor/keyboard-shortcuts/)

[Codebase indexing](/docs/editor/codebase-indexing/)

[Source control](/docs/editor/source-control/)

[Multi-root workspaces](/docs/editor/multi-root-workspaces/)

[Kiroignore](/docs/editor/kiroignore/)

[Extension registry](/docs/editor/extension-registry/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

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

5.  [Editor](/docs/editor/interface)

7.  Codebase indexing

On this page

# Codebase indexing

Kiro automatically indexes your codebase and documentation to provide intelligent code suggestions, navigation, and context-aware assistance. This guide explains how indexing works and how to manage it.

## When indexing occurs[](#when-indexing-occurs)

### Automatic indexing[](#automatic-indexing)

Kiro performs indexing automatically in these scenarios:

1.  **Project Import**: When you first open a project in Kiro, it automatically begins indexing all files in your workspace
2.  **File Changes**: When new files are created or added to your project, they are automatically indexed
3.  **External Changes**: When files are modified outside of Kiro (e.g., through git operations), they are re-indexed

### Manual indexing[](#manual-indexing)

You can trigger indexing manually when needed using the Command Palette (`Cmd+Shift+P` on macOS or `Ctrl+Shift+P` on Windows/Linux).

## Available indexing commands[](#available-indexing-commands)

Kiro provides several commands to manage indexing through the Command Palette:

![Kiro indexing commands in Command Palette](../assets/images/bcca1929.png)

### Codebase indexing[](#codebase-indexing)

-   **`Kiro: Codebase Force Re-Index`**: Forces a complete re-indexing of your entire codebase. Use this when:
    
    -   You suspect the index is corrupted or incomplete
    -   Major structural changes have been made to your project
    -   Kiro's code suggestions seem outdated
-   **`Kiro: Rebuild codebase index`**: Completely rebuilds the codebase index from scratch. This is more thorough than force re-indexing and should be used when:
    
    -   The index appears severely corrupted
    -   You're experiencing persistent issues with code navigation or suggestions

### Documentation indexing[](#documentation-indexing)

-   **`Kiro: Docs Index`**: Initiates indexing of documentation files in your project
-   **`Kiro: Docs Force Re-Index`**: Forces a complete re-indexing of all documentation files

## Monitoring indexing progress[](#monitoring-indexing-progress)

You can monitor the indexing process through the Kiro Logs panel:

1.  Access the Output panel in Kiro
2.  Select "Kiro Logs" from the dropdown menu
3.  View real-time indexing progress and status updates

![Kiro Logs showing indexing progress](../assets/images/a273456e.png)

The logs show:

-   When indexing starts and completes
-   Number of files found and processed
-   Progress percentage for large codebases
-   Completion time for indexing operations

## Indexed content[](#indexed-content)

Kiro indexes various types of content to provide intelligent assistance:

-   **Source Code**: All programming language files in your workspace
-   **Documentation**: Markdown, MDX, and other documentation formats
-   **Configuration**: Project configuration files and manifests
-   **Dependencies**: Package definitions and dependency information

The indexed data enables features like:

-   Intelligent code completion
-   Cross-file navigation
-   Context-aware suggestions
-   Documentation lookup
-   Code refactoring assistance

Page updated: November 16, 2025

[Keyboard shortcuts](/docs/editor/keyboard-shortcuts/)

[Source control](/docs/editor/source-control/)

On this page

-   [When indexing occurs](#when-indexing-occurs)
-   [Automatic indexing](#automatic-indexing)
-   [Manual indexing](#manual-indexing)
-   [Available indexing commands](#available-indexing-commands)
-   [Codebase indexing](#codebase-indexing)
-   [Documentation indexing](#documentation-indexing)
-   [Monitoring indexing progress](#monitoring-indexing-progress)
-   [Indexed content](#indexed-content)

* * *