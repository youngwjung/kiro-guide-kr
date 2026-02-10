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

7.  Kiroignore

On this page

# Kiroignore

The `.kiroignore` file prevents Kiro from reading specific files in your workspace. Using familiar gitignore syntax, you define patterns for files that should remain private—credentials, secrets, or content you prefer to keep out of agent context.

## Why use .kiroignore?[](#why-use-kiroignore)

-   **Security** - Prevent Kiro from accessing files containing credentials, API keys, or other sensitive data
-   **Privacy** - Exclude confidential information from AI interactions
-   **Compliance** - Ensure Kiro doesn't access files that shouldn't be shared with external services
-   **Focus** - Keep Kiro's context relevant by excluding large files or build artifacts

## Setting up workspace ignore[](#setting-up-workspace-ignore)

To exclude files in a specific project:

1.  Create a `.kiroignore` file in your project root (or any subdirectory)
2.  Add patterns for files you want to exclude:

bash

`# Secrets and credentials .env .env.* !.env.example *.pem *.key # Private directories secrets/ private/`

3.  Open Settings (`Cmd+,` on Mac or `Ctrl+,` on Windows/Linux)
4.  Search for **Agent Ignore Files** (setting: `kiroAgent.agentIgnoreFiles`)
5.  Add `.kiroignore` to the array

Kiro will now skip any files matching your patterns.

**Tip**

Start with credentials and secrets—these are the highest priority files to protect. You can always expand your patterns as your project evolves.

### Setting options[](#setting-options)

The `kiroAgent.agentIgnoreFiles` setting accepts an array of filenames:

-   Use multiple ignore file types simultaneously: `[".gitignore", ".kiroignore"]`
-   Set to `[]` to disable workspace-level ignore files

### Subdirectory ignore files[](#subdirectory-ignore-files)

Like `.gitignore`, you can place `.kiroignore` files in subdirectories to override or extend patterns from parent directories. Patterns in subdirectory ignore files take precedence for files within that subdirectory.

## Global ignore files[](#global-ignore-files)

Kiro automatically honors global ignore files if they exist—no configuration needed:

-   `~/.kiro/settings/kiroignore` - Your global Kiro ignore patterns
-   Git's global ignore file (configured via `core.excludesfile` in your git config) - only applied in git repositories

Use global ignore files for patterns you want applied across all your projects.

## Pattern syntax[](#pattern-syntax)

`.kiroignore` uses standard gitignore syntax:

| Pattern | Effect |
| --- | --- |
| `file.txt` | Ignore specific file |
| `*.log` | Ignore by extension |
| `folder/` | Ignore directory |
| `**/temp` | Ignore in any subdirectory |
| `!keep.txt` | Don't ignore (negation) |

**Info**

You cannot re-include a file if a parent directory is excluded. For example, if you ignore `secrets/`, adding `!secrets/public.txt` won't work. To include specific files from a directory, use more specific patterns instead of excluding the entire directory.

## Examples[](#examples)

### Protecting API keys and secrets[](#protecting-api-keys-and-secrets)

bash

`# Environment files with credentials .env .env.local .env.production # Keep the template accessible !.env.example # Certificate and key files *.pem *.key *.p12 credentials/`

### Excluding build artifacts and data files[](#excluding-build-artifacts-and-data-files)

bash

`# Build outputs dist/ build/ .next/ # Data files *.sql *.dump data/exports/`

### Team compliance setup[](#team-compliance-setup)

bash

`# Customer data directories customer-data/ pii/ # Audit and compliance docs compliance/internal/ audit-reports/`

**Info**

Use `.kiroignore` when you need different rules for agent access vs. version control, or to block files that are tracked in git but shouldn't be read by Kiro.

## Best practices[](#best-practices)

-   Use comments to document why files are ignored—helpful for team members
-   Test patterns by asking Kiro to read an ignored file—it will indicate access is blocked
-   Review patterns periodically as your project structure evolves
-   Coordinate with your team on global patterns for consistent behavior across workspaces

Page updated: December 18, 2025

[Multi-root workspaces](/docs/editor/multi-root-workspaces/)

[Extension registry](/docs/editor/extension-registry/)

On this page

-   [Why use .kiroignore?](#why-use-kiroignore)
-   [Setting up workspace ignore](#setting-up-workspace-ignore)
-   [Setting options](#setting-options)
-   [Subdirectory ignore files](#subdirectory-ignore-files)
-   [Global ignore files](#global-ignore-files)
-   [Pattern syntax](#pattern-syntax)
-   [Examples](#examples)
-   [Protecting API keys and secrets](#protecting-api-keys-and-secrets)
-   [Excluding build artifacts and data files](#excluding-build-artifacts-and-data-files)
-   [Team compliance setup](#team-compliance-setup)
-   [Best practices](#best-practices)

* * *