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

7.  Agent notifications

On this page

# Agent Notifications

Kiro agent notifications provide native system notifications for important agent execution events. These OS-level notifications ensure you stay informed about agent progress even when Kiro is running in the background or you're working in other applications.

![Kiro Agent Notification Setting](../assets/images/03a4496d.png)

**Tip**

You can also configure usage notifications to help you monitor your credit consumption and avoid unexpected charges. For more information, see [Managing proactive usage notifications](/docs/billing/proactive-usage-notifications).

### Agent notification types[](#agent-notification-types)

-   **Action Required** - Agent needs user input or approval to continue (e.g., permission to run shell commands)
-   **Success** - Agent execution completes successfully (e.g., spec task completion, code generation finished)
-   **Failure** - Agent execution encounters an error or fails (e.g., spec creation failure)

### Configuring agent notifications[](#configuring-agent-notifications)

1.  Open Settings: **Command Palette** (`⌘`/`Ctrl` + `Shift` + `P`).
2.  Search for `Agent: Notifications`. The various Agent notification types will be listed.
3.  Select the specific Agent notification types that you'd like to enable.

You can disable notifications by unselecting the checkbox next to each notification type.

### Troubleshooting agent notifications[](#troubleshooting-agent-notifications)

#### Agent notifications not appearing[](#agent-notifications-not-appearing)

1.  **Check notification settings** - Ensure notifications are enabled in Kiro settings
2.  **Verify system permissions** - Grant notification permissions to Kiro in your OS settings
3.  **Check Do Not Disturb** - Ensure your system's Do Not Disturb mode isn't blocking notifications
4.  **Focus state** - Remember that notifications are suppressed when Kiro is focused (if enabled)
5.  **Restart if needed** - Restart Kiro if notifications stop working after system changes

Page updated: November 15, 2025

[Diagnostics tool](/docs/chat/diagnostics/)

[Checkpoints](/docs/chat/checkpoints/)

On this page

-   [Agent notification types](#agent-notification-types)
-   [Configuring agent notifications](#configuring-agent-notifications)
-   [Troubleshooting agent notifications](#troubleshooting-agent-notifications)
-   [Agent notifications not appearing](#agent-notifications-not-appearing)

* * *