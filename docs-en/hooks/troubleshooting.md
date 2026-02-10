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

5.  [Hooks](/docs/hooks)

7.  Troubleshooting

On this page

# Troubleshooting Hooks

### Common issues[](#common-issues)

**Hook Not Triggering**

-   For file-related hooks, verify the file pattern matches your target files
-   Check that the hook is enabled
-   Ensure the event type is correct

**Unexpected Hook Behavior**

-   Review the hook instructions for clarity
-   Check for conflicting hooks
-   Verify file patterns aren't too broad

**Performance Issues**

-   For file-related hooks, limit hook scope with more specific file patterns
-   For hooks with an agent prompt action, simplify any complex hook instructions
-   For hooks with a shell command action, ensure that the command completes quickly
-   Reduce the frequency of triggering events

For additional information, consult the [troubleshooting guide](/docs/troubleshooting)

Page updated: December 18, 2025

[Best practices](/docs/hooks/best-practices/)

[Steering](/docs/steering/)

On this page

-   [Common issues](#common-issues)

* * *