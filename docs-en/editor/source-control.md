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

7.  Source control

On this page

# Source Control

Kiro's Source Control view provides comprehensive Git integration with AI-enhanced features to streamline your version control workflow.

## Commit message generation[](#commit-message-generation)

Kiro automatically generates meaningful commit messages based on your staged changes using AI analysis of your code modifications.

### How to generate commit messages[](#how-to-generate-commit-messages)

1.  **Stage your changes** in the Source Control panel
2.  **Click 🪄** button next to the commit message input field
3.  **Review the generated message** - Kiro analyzes your changes and creates a descriptive commit message
4.  **Edit if needed** - You can modify the generated message before committing
5.  **Commit your changes** using the generated or edited message

**Tip:** You can set up a custom keyboard shortcut for `Kiro: Generate Commit Message` in your keyboard settings for faster access.

### Message format[](#message-format)

Kiro follows the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) format with detailed body sections:

`<type>(<scope>): <subject> - First change or addition - Second change or improvement - Third change if applicable - Why this change was needed (if relevant)`

### Conventional commit types[](#conventional-commit-types)

-   **feat**: New features
-   **fix**: Bug fixes
-   **docs**: Documentation changes
-   **style**: Formatting changes
-   **refactor**: Code restructuring
-   **test**: Adding/updating tests
-   **chore**: Maintenance tasks
-   **perf**: Performance improvements
-   **ci**: CI/CD changes

### Example[](#example)

`feat(docs): add comprehensive Source Control documentation - Create new documentation page for Source Control features - Update interface documentation to link to Source Control page - Provide detailed explanation of AI-powered commit message generation - Describe diff context provider and commit message generation process`

## Git diff context provider[](#git-diff-context-provider)

You can include your current git changes in any chat conversation by typing `#Git Diff`. This allows Kiro to see your staged and unstaged changes, making it easier to get contextual help with your modifications.

### Example usage[](#example-usage)

`Hey Kiro, can you fix the merge conflicts? #Git Diff`

## Troubleshooting[](#troubleshooting)

### Git operations failing[](#git-operations-failing)

-   Check your Git configuration and credentials
-   Ensure you have proper permissions for the repository

Page updated: November 16, 2025

[Codebase indexing](/docs/editor/codebase-indexing/)

[Multi-root workspaces](/docs/editor/multi-root-workspaces/)

On this page

-   [Commit message generation](#commit-message-generation)
-   [How to generate commit messages](#how-to-generate-commit-messages)
-   [Message format](#message-format)
-   [Conventional commit types](#conventional-commit-types)
-   [Example](#example)
-   [Git diff context provider](#git-diff-context-provider)
-   [Example usage](#example-usage)
-   [Troubleshooting](#troubleshooting)
-   [Git operations failing](#git-operations-failing)

* * *