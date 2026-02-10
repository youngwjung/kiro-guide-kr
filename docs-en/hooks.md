IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

[Powers](/docs/powers/)

[Hooks](/docs/hooks/)

[Hook triggers](/docs/hooks/types/)

[Hook actions](/docs/hooks/actions/)

[Examples](/docs/hooks/examples/)

[Management](/docs/hooks/management/)

[Best practices](/docs/hooks/best-practices/)

[Troubleshooting](/docs/hooks/troubleshooting/)

[Steering](/docs/steering/)[Agent Skills](/docs/skills/)

[MCP](/docs/mcp/)

[Guides](/docs/guides/)

[Billing for individuals](/docs/billing/)

[Enterprise billing](/docs/enterprise/getting-started/)

[Troubleshooting](/docs/troubleshooting/)

[Privacy and security](/docs/privacy-and-security/)

1.  [Docs](/docs)

3.  [IDE](/docs)

5.  Hooks

On this page

# Hooks

Agent hooks are powerful automation tools that streamline your development workflow by automatically executing predefined agent actions when specific events occur in your IDE. With hooks, you eliminate the need to manually request routine tasks and ensure consistency across your codebase.

## What are agent hooks?[](#what-are-agent-hooks)

Agent hooks are automated triggers that execute predefined agent prompts or shell commands when specific events occur in your IDE. Rather than manually asking for routine tasks to be performed, hooks set up automated responses to events such as:

-   Saving files
-   Creating new files
-   Deleting files
-   User prompt submission
-   Agent turn completion

Agent hooks transform your development workflow through intelligent automation. By setting up hooks for common tasks, you can:

-   Maintain consistent code quality
-   Prevent security vulnerabilities
-   Reduce manual overhead
-   Standardize team processes
-   Create faster development cycles

Whether you're working on a small project or managing a large codebase, agent hooks help ensure that routine tasks are handled automatically and consistently, allowing you to focus on building great software.

## How agent hooks work[](#how-agent-hooks-work)

The agent hook system follows a simple two-step process:

1.  **Event Detection**: The system monitors for specific events in your IDE
2.  **Automated Action**: When an event occurs, an action — either a predefined agent prompt or a shell command — is executed

This automation flow eliminates repetitive tasks and ensures consistency across your codebase.

## Setting up agent hooks[](#setting-up-agent-hooks)

Creating and managing hooks is straightforward:

### Using the explorer view[](#using-the-explorer-view)

1.  Navigate to the **Agent Hooks** section in the Kiro panel
2.  Click the **+** button to create a new hook
3.  Define the hook workflow using natural language in the input field
4.  Press **Enter** or click **Submit** to proceed
5.  Configure the hook settings and save

### Using the command palette[](#using-the-command-palette)

You can also use the Command Palette to navigate to the Hook UI:

1.  Open the command palette with `Cmd + Shift + P` (Mac) or `Ctrl + Shift + P` (Windows/Linux)
2.  Type `Kiro: Open Kiro Hook UI`
3.  Follow the on-screen instructions to create your hook

## Next steps[](#next-steps)

Now that you have created a hook file, you can further learn about hooks here:

-   **[Hook Types](/docs/hooks/types)** - Learn about different trigger types and their use cases
-   **[Hook Actions](/docs/hooks/actions)** - Learn about different hook actions and their use cases
-   **[Management](/docs/hooks/management)** - Learn how to organize, edit, and maintain your hooks
-   **[Best Practices](/docs/hooks/best-practices)** - Follow patterns for effective hook design
-   **[Examples](/docs/hooks/examples)** - See examples and templates you can use

Page updated: January 12, 2026

[Create powers](/docs/powers/create/)

[Hook triggers](/docs/hooks/types/)

On this page

-   [What are agent hooks?](#what-are-agent-hooks)
-   [How agent hooks work](#how-agent-hooks-work)
-   [Setting up agent hooks](#setting-up-agent-hooks)
-   [Using the explorer view](#using-the-explorer-view)
-   [Using the command palette](#using-the-command-palette)
-   [Next steps](#next-steps)

* * *