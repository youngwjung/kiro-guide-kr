IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

[Powers](/docs/powers/)

[Hooks](/docs/hooks/)

[Steering](/docs/steering/)[Agent Skills](/docs/skills/)

[MCP](/docs/mcp/)

[Configuration](/docs/mcp/configuration/)

[Server directory](/docs/mcp/servers/)

[Tools](/docs/mcp/usage/)

[Best practices](/docs/mcp/security/)

[Guides](/docs/guides/)

[Billing for individuals](/docs/billing/)

[Enterprise billing](/docs/enterprise/getting-started/)

[Troubleshooting](/docs/troubleshooting/)

[Privacy and security](/docs/privacy-and-security/)

1.  [Docs](/docs)

3.  [IDE](/docs)

5.  MCP

On this page

# Model context protocol (MCP)

Model Context Protocol (MCP) extends Kiro's capabilities by connecting to specialized servers that provide additional tools and context. This guide helps you set up, configure, and use MCP servers with Kiro.

## What is MCP?[](#what-is-mcp)

MCP is a protocol that allows Kiro to communicate with external servers to access specialized tools and information. For example, the AWS Documentation MCP server provides tools to search, read, and get recommendations from AWS documentation directly within Kiro.

With MCP, you can:

-   Access specialized knowledge bases and documentation
-   Integrate with external services and APIs
-   Extend Kiro's capabilities with domain-specific tools
-   Create custom tools for your specific workflows

## Setting up MCP[](#setting-up-mcp)

### Prerequisites[](#prerequisites)

Before using MCP, make sure you have:

1.  The latest version of Kiro installed
2.  Any specific prerequisites for the MCP servers you want to use (listed in each server's documentation)

## Managing MCP servers[](#managing-mcp-servers)

### Enabling MCP support[](#enabling-mcp-support)

After creating your configuration file:

1.  Open Settings with `Cmd + ,` (Mac) or `Ctrl + ,` (Windows/Linux)
2.  Search for "MCP"
3.  Enable the MCP support setting

### Using the MCP servers tab[](#using-the-mcp-servers-tab)

The Kiro panel includes an MCP servers tab that shows:

-   All configured MCP servers
-   Connection status indicators
-   Quick access to server tools

To use this feature:

1.  Select the Kiro icon in the activity bar
2.  Navigate to the MCP servers tab
3.  Click any tool name to insert a placeholder prompt in the chat

## Troubleshooting[](#troubleshooting)

If you encounter issues with MCP servers:

### Checking MCP logs[](#checking-mcp-logs)

1.  Open the Kiro panel
2.  Select the Output tab
3.  Choose "Kiro - MCP Logs" from the dropdown

### Common issues and solutions[](#common-issues-and-solutions)

| Issue | Solution |
| --- | --- |
| Connection failures | Verify prerequisites are installed correctly |
| Permission errors | Check that tokens and API keys are valid |
| Tool not responding | Review MCP logs for specific error messages |
| Configuration not loading | Validate JSON syntax and save the config file |

## Additional resources[](#additional-resources)

-   [Official MCP Documentation](https://modelcontextprotocol.io/introduction)

## Next steps[](#next-steps)

Now that you have created a MCP server, you can further learn about MCP servers here:

-   **[Configuring MCPs](/docs/mcp/configuration/)** - Learn about configuring Model Context Protocol (MCP) servers
-   **[MCP Server management](/docs/mcp/servers/)** - Learn how to use common MCP servers with examples
-   **[Using MCP Tools](/docs/mcp/usage/)** - Learn how to effectively use MCP tools with Kiro
-   **[Best Practices](/docs/mcp/security/)** - Best practices for effective MCP usage

Page updated: December 11, 2025

[Agent Skills](/docs/skills/)

[Configuration](/docs/mcp/configuration/)

On this page

-   [What is MCP?](#what-is-mcp)
-   [Setting up MCP](#setting-up-mcp)
-   [Prerequisites](#prerequisites)
-   [Managing MCP servers](#managing-mcp-servers)
-   [Enabling MCP support](#enabling-mcp-support)
-   [Using the MCP servers tab](#using-the-mcp-servers-tab)
-   [Troubleshooting](#troubleshooting)
-   [Checking MCP logs](#checking-mcp-logs)
-   [Common issues and solutions](#common-issues-and-solutions)
-   [Additional resources](#additional-resources)
-   [Next steps](#next-steps)

* * *