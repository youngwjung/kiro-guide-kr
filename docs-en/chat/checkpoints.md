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

7.  Checkpoints

On this page

# Checkpoints

Each time you send a prompt to Kiro, it creates a “checkpoint”. Checkpoints appear as markers in your chat history. You can hit **Restore** on a checkpoint marker to rewind both your codebase and Kiro’s context back to that point in time. Any changes made to your codebase by Kiro after that checkpoint are reverted, and any context additions (chat interactions) after that point are discarded as well.

Checkpoints act as a safety net that enables you to confidently explore multiple approaches to a problem, try different models for a given task, recover from mistakes or misunderstandings by the agent, etc.

Checkpoints work by snapshotting the contents of a file each time the Kiro agent modifies it using one of its built-in file modification tools, and then restoring that snapshot when you revert to that checkpoint.

Note that Kiro does not track any changes to a file made *outside* of the Kiro agent. This means that if Kiro snapshots a file and then you, for example, manually edit that same file or run a code formatting tool on it, when you revert to that checkpoint, your changes will be lost. Kiro also does not track file changes made by any MCP tools or bash commands that it may run as part of its execution.

### Reverts vs. checkpoints[](#reverts-vs-checkpoints)

Whenever the Kiro agent modifies one or more files and then completes its turn, immediately above the chat input box, you will see an option to **Revert** the changes made by the agent.

Reverts are similar to checkpoints, but differ in two key aspects. First, reverts only undo changes made by the *latest* turn of the agent, whereas checkpoints can undo changes made over multiple turns. Second, reverts only revert *file* changes, whereas checkpoints undo file changes as well as discard context additions past the checkpoint.

Page updated: November 16, 2025

[Agent notifications](/docs/chat/notifications/)

[Summarization](/docs/chat/summarization/)

On this page

-   [Reverts vs. checkpoints](#reverts-vs-checkpoints)

* * *