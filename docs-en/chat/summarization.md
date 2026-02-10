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

7.  Summarization

# Summarization

All language models have a "context window", which is the maximum amount of text that the model can handle at one time. The context window length varies by model.

When you have a conversation with Kiro, it remembers and sends all previous messages in that conversation as context to the model, so the model can take those into account when generating its latest response. As your conversation gets long, it will start to bump up against the model's context window limit. When this happens, Kiro will automatically summarize all the messages in the conversation to bring the context length back below the limit.

You can use the context usage meter in the chat panel to stay informed on what percentage of the model's context limit is being used. When usage reaches 80% of the model's limit, Kiro will automatically summarize the conversation.

![Kiro Context Usage Meter](../assets/images/58b7356e.png)

Page updated: December 2, 2025

[Checkpoints](/docs/chat/checkpoints/)

[Subagents](/docs/chat/subagents/)

* * *