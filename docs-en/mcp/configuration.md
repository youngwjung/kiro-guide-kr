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

5.  [MCP](/docs/mcp)

7.  Configuration

On this page

# Configuration

This guide provides detailed information on configuring Model Context Protocol (MCP) servers with Kiro, including configuration file structure, server setup, and best practices.

## Configuration file structure[](#configuration-file-structure)

MCP configuration files use JSON format with the following structure:

json

`{   "mcpServers": {    "local-server-name": {      "command": "command-to-run-server",      "args": ["arg1", "arg2"],      "env": {        "ENV_VAR1": "hard-coded-variable",        "ENV_VAR2": "${EXPANDED_VARIABLE}"      },      "disabled": false,      "autoApprove": ["tool_name1", "tool_name2"],      "disabledTools": ["tool_name3"]    },    "remote-server-name": {      "url": "https://endpoint.to.connect.to",      "headers": {        "HEADER1": "value1",        "HEADER2": "value2"      },      "disabled": false,      "autoApprove": ["tool_name1", "tool_name2"],      "disabledTools": ["tool_name3"]    }  } }`

### Configuration properties[](#configuration-properties)

#### Remote server[](#remote-server)

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `url` | String | Yes | HTTPS endpoint for the remote MCP server (or HTTP endpoint for localhost) |
| `headers` | Object | No | Headers to pass to the MCP server during connection |
| `env` | Object | No | Environment variables for the server process |
| `disabled` | Boolean | No | Whether the server is disabled (default: false) |
| `autoApprove` | Array | No | Tool names to auto-approve without prompting (use "\*" to auto-approve all tools) |
| `disabledTools` | Array | No | Tool names to omit when calling the Agent |

#### Local server[](#local-server)

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `command` | String | Yes | The command to run the MCP server |
| `args` | Array | Yes | Arguments to pass to the command |
| `env` | Object | No | Environment variables for the server process |
| `disabled` | Boolean | No | Whether the server is disabled (default: false) |
| `autoApprove` | Array | No | Tool names to auto-approve without prompting (use "\*" to auto-approve all tools) |
| `disabledTools` | Array | No | Tool names to omit when calling the Agent |

## Configuration locations[](#configuration-locations)

You can configure MCP servers at two levels:

1.  **Workspace Level**: `.kiro/settings/mcp.json`
    
    -   Applies only to the current workspace
    -   Ideal for project-specific MCP servers
2.  **User Level**: `~/.kiro/settings/mcp.json`
    
    -   Applies globally across all workspaces
    -   Best for MCP servers you use frequently

If both files exist, configurations are merged with workspace settings taking precedence.

## Creating configuration files[](#creating-configuration-files)

### Using the command palette[](#using-the-command-palette)

1.  Open the command palette:
    
    -   Mac: `Cmd + Shift + P`
    -   Windows/Linux: `Ctrl + Shift + P`
2.  Search for "MCP" and select one of these options:
    
    -   **Kiro: Open workspace MCP config (JSON)** - For workspace-level configuration
    -   **Kiro: Open user MCP config (JSON)** - For user-level configuration

### Using the Kiro panel[](#using-the-kiro-panel)

1.  Open the Kiro panel
2.  Select the **Open MCP Config** icon

json

`{   "mcpServers": {    "web-search": {      "command": "npx",      "args": [        "-y",        "@modelcontextprotocol/server-bravesearch"      ],      "env": {        "BRAVE_API_KEY": "${BRAVE_API_KEY}"      }    }  } }`

## Environment variables[](#environment-variables)

Many MCP servers require environment variables for authentication or configuration:

json

`{   "mcpServers": {    "server-name": {      "env": {        "API_KEY": "${YOUR_API_KEY}",        "DEBUG": "true",        "TIMEOUT": "30000"      }    }  } }`

## Disabling servers temporarily[](#disabling-servers-temporarily)

To temporarily disable an MCP server without removing its configuration:

json

`{   "mcpServers": {    "server-name": {      "disabled": true    }  } }`

## Security considerations[](#security-considerations)

When configuring MCP servers, follow security best practices to protect your credentials and system:

-   Use environment variable references (e.g., `${API_TOKEN}`) instead of hardcoding sensitive values
-   Never commit configuration files with credentials to version control
-   Only connect to trusted remote servers
-   Review tool permissions before adding them to `autoApprove`

For comprehensive security guidance, see the [MCP Security Best Practices](/docs/mcp/security) page.

## Troubleshooting configuration issues[](#troubleshooting-configuration-issues)

If your MCP configuration isn't working:

1.  **Validate JSON syntax**:
    
    -   Ensure your JSON is valid with no syntax errors
    -   Check for missing commas, quotes, or brackets
2.  **Verify command paths**:
    
    -   Make sure the command specified exists in your PATH
    -   Try running the command directly in your terminal
3.  **Check environment variables**:
    
    -   Verify that all required environment variables are set
    -   Check for typos in environment variable names
4.  **Save configuration changes**:
    
    -   Changes to MCP configuration apply automatically when you save the file
    -   Simply save the config file (Cmd+S) and servers will reconnect

Page updated: January 15, 2026

[MCP](/docs/mcp/)

[Server directory](/docs/mcp/servers/)

On this page

-   [Configuration file structure](#configuration-file-structure)
-   [Configuration properties](#configuration-properties)
-   [Remote server](#remote-server)
-   [Local server](#local-server)
-   [Configuration locations](#configuration-locations)
-   [Creating configuration files](#creating-configuration-files)
-   [Using the command palette](#using-the-command-palette)
-   [Using the Kiro panel](#using-the-kiro-panel)
-   [Environment variables](#environment-variables)
-   [Disabling servers temporarily](#disabling-servers-temporarily)
-   [Security considerations](#security-considerations)
-   [Troubleshooting configuration issues](#troubleshooting-configuration-issues)

* * *