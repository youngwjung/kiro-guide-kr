IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

[Powers](/docs/powers/)

[Install powers](/docs/powers/installation/)

[Create powers](/docs/powers/create/)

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

5.  Powers

On this page

# Powers

Kiro powers give your AI agent instant access to specialized knowledge for any technology. Powers package your tools, workflows, and best practices into a format that Kiro can activate on-demand. When you mention relevant keywords, Kiro loads the power's context and tools automatically.

## Get Started[](#get-started)

[

Explore powers

Browse curated powers from our launch partners and install them with one click





](https://kiro.dev/powers)

[

Install power

Install powers from the marketplace or GitHub repositories





](/docs/powers/installation/)

[

Create power

Build your own powers and share them with the community





](/docs/powers/create/)

## Concept[](#concept)

### The problem: context overload[](#the-problem-context-overload)

**Without framework context, agents guess.** Your agent can call Stripe APIs, but does it know to use idempotent keys? It can query Neon, but does it understand connection pooling for serverless? Without built-in expertise, you're both manually reading documentation and refining approaches until the output is right. Powers give your agent—and by extension, you—instant access to specialized knowledge, so you can work in unfamiliar domains faster.

**With too much context, agents slow down.** Connect five MCP servers and your agent loads 100+ tool definitions before writing a single line of code. Five servers might consume 50,000+ tokens—40% of your context window—before your first prompt. More tools should mean better results, but unstructured context overwhelms the agent, leading to slower responses and lower quality output.

#mermaid-x0p1l6{font-family:inherit;font-size:14px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-x0p1l6 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-x0p1l6 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-x0p1l6 .error-icon{fill:#a44141;}#mermaid-x0p1l6 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-x0p1l6 .edge-thickness-normal{stroke-width:1px;}#mermaid-x0p1l6 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-x0p1l6 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-x0p1l6 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-x0p1l6 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-x0p1l6 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-x0p1l6 .marker{fill:#52525b;stroke:#52525b;}#mermaid-x0p1l6 .marker.cross{stroke:#52525b;}#mermaid-x0p1l6 svg{font-family:inherit;font-size:14px;}#mermaid-x0p1l6 p{margin:0;}#mermaid-x0p1l6 .label{font-family:inherit;color:#fafafa;}#mermaid-x0p1l6 .cluster-label text{fill:#F9FFFE;}#mermaid-x0p1l6 .cluster-label span{color:#F9FFFE;}#mermaid-x0p1l6 .cluster-label span p{background-color:transparent;}#mermaid-x0p1l6 .label text,#mermaid-x0p1l6 span{fill:#fafafa;color:#fafafa;}#mermaid-x0p1l6 .node rect,#mermaid-x0p1l6 .node circle,#mermaid-x0p1l6 .node ellipse,#mermaid-x0p1l6 .node polygon,#mermaid-x0p1l6 .node path{fill:#18181b;stroke:#ccc;stroke-width:1px;}#mermaid-x0p1l6 .rough-node .label text,#mermaid-x0p1l6 .node .label text,#mermaid-x0p1l6 .image-shape .label,#mermaid-x0p1l6 .icon-shape .label{text-anchor:middle;}#mermaid-x0p1l6 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-x0p1l6 .rough-node .label,#mermaid-x0p1l6 .node .label,#mermaid-x0p1l6 .image-shape .label,#mermaid-x0p1l6 .icon-shape .label{text-align:center;}#mermaid-x0p1l6 .node.clickable{cursor:pointer;}#mermaid-x0p1l6 .root .anchor path{fill:#52525b!important;stroke-width:0;stroke:#52525b;}#mermaid-x0p1l6 .arrowheadPath{fill:lightgrey;}#mermaid-x0p1l6 .edgePath .path{stroke:#52525b;stroke-width:2.0px;}#mermaid-x0p1l6 .flowchart-link{stroke:#52525b;fill:none;}#mermaid-x0p1l6 .edgeLabel{background-color:#09090b;text-align:center;}#mermaid-x0p1l6 .edgeLabel p{background-color:#09090b;}#mermaid-x0p1l6 .edgeLabel rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-x0p1l6 .labelBkg{background-color:rgba(9, 9, 11, 0.5);}#mermaid-x0p1l6 .cluster rect{fill:#18181b;stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-x0p1l6 .cluster text{fill:#F9FFFE;}#mermaid-x0p1l6 .cluster span{color:#F9FFFE;}#mermaid-x0p1l6 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:inherit;font-size:12px;background:#09090b;border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-x0p1l6 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-x0p1l6 rect.text{fill:none;stroke-width:0;}#mermaid-x0p1l6 .icon-shape,#mermaid-x0p1l6 .image-shape{background-color:#09090b;text-align:center;}#mermaid-x0p1l6 .icon-shape p,#mermaid-x0p1l6 .image-shape p{background-color:#09090b;padding:2px;}#mermaid-x0p1l6 .icon-shape rect,#mermaid-x0p1l6 .image-shape rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-x0p1l6 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-x0p1l6 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-x0p1l6 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

User starts task:  
'Add a database on Supabase'

Agent Context

Figma MCP  
10+ tools loaded

Supabase MCP  
50+ tools loaded

Netlify MCP  
10+ tools loaded

Postman MCP  
80+ tools loaded

Datadog MCP  
20+ tools loaded

Context Overload  
180+ tools total

Slow responses  
Lower quality  
Irrelevant suggestions

### How powers work[](#how-powers-work)

Instead of loading all MCP tools at once, powers activate dynamically based on keywords in your conversation.

#mermaid-k9rnh4{font-family:inherit;font-size:14px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-k9rnh4 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-k9rnh4 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-k9rnh4 .error-icon{fill:#a44141;}#mermaid-k9rnh4 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-k9rnh4 .edge-thickness-normal{stroke-width:1px;}#mermaid-k9rnh4 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-k9rnh4 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-k9rnh4 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-k9rnh4 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-k9rnh4 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-k9rnh4 .marker{fill:#52525b;stroke:#52525b;}#mermaid-k9rnh4 .marker.cross{stroke:#52525b;}#mermaid-k9rnh4 svg{font-family:inherit;font-size:14px;}#mermaid-k9rnh4 p{margin:0;}#mermaid-k9rnh4 .label{font-family:inherit;color:#fafafa;}#mermaid-k9rnh4 .cluster-label text{fill:#F9FFFE;}#mermaid-k9rnh4 .cluster-label span{color:#F9FFFE;}#mermaid-k9rnh4 .cluster-label span p{background-color:transparent;}#mermaid-k9rnh4 .label text,#mermaid-k9rnh4 span{fill:#fafafa;color:#fafafa;}#mermaid-k9rnh4 .node rect,#mermaid-k9rnh4 .node circle,#mermaid-k9rnh4 .node ellipse,#mermaid-k9rnh4 .node polygon,#mermaid-k9rnh4 .node path{fill:#18181b;stroke:#ccc;stroke-width:1px;}#mermaid-k9rnh4 .rough-node .label text,#mermaid-k9rnh4 .node .label text,#mermaid-k9rnh4 .image-shape .label,#mermaid-k9rnh4 .icon-shape .label{text-anchor:middle;}#mermaid-k9rnh4 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-k9rnh4 .rough-node .label,#mermaid-k9rnh4 .node .label,#mermaid-k9rnh4 .image-shape .label,#mermaid-k9rnh4 .icon-shape .label{text-align:center;}#mermaid-k9rnh4 .node.clickable{cursor:pointer;}#mermaid-k9rnh4 .root .anchor path{fill:#52525b!important;stroke-width:0;stroke:#52525b;}#mermaid-k9rnh4 .arrowheadPath{fill:lightgrey;}#mermaid-k9rnh4 .edgePath .path{stroke:#52525b;stroke-width:2.0px;}#mermaid-k9rnh4 .flowchart-link{stroke:#52525b;fill:none;}#mermaid-k9rnh4 .edgeLabel{background-color:#09090b;text-align:center;}#mermaid-k9rnh4 .edgeLabel p{background-color:#09090b;}#mermaid-k9rnh4 .edgeLabel rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-k9rnh4 .labelBkg{background-color:rgba(9, 9, 11, 0.5);}#mermaid-k9rnh4 .cluster rect{fill:#18181b;stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-k9rnh4 .cluster text{fill:#F9FFFE;}#mermaid-k9rnh4 .cluster span{color:#F9FFFE;}#mermaid-k9rnh4 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:inherit;font-size:12px;background:#09090b;border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-k9rnh4 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-k9rnh4 rect.text{fill:none;stroke-width:0;}#mermaid-k9rnh4 .icon-shape,#mermaid-k9rnh4 .image-shape{background-color:#09090b;text-align:center;}#mermaid-k9rnh4 .icon-shape p,#mermaid-k9rnh4 .image-shape p{background-color:#09090b;padding:2px;}#mermaid-k9rnh4 .icon-shape rect,#mermaid-k9rnh4 .image-shape rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-k9rnh4 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-k9rnh4 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-k9rnh4 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

Relevant

Not relevant

User starts task:  
'Add a database on Supabase'

Kiro analyzes task

Which powers  
are relevant?

Supabase power  
activated

Other powers  
not loaded

Agent Context  
Only relevant tools

Fast responses  
High quality  
Focused suggestions

When you start a task, Kiro:

1.  Reads the task description
2.  Evaluates installed powers against the task
3.  Loads only relevant powers into context

### What's in a power?[](#whats-in-a-power)

A power is a unified bundle that includes:

1.  **POWER.md** - The steering file that tells the agent what MCP tools it has available and when to use them
2.  **MCP server configuration** - The tools and connection details for the MCP server
3.  **Steering/hooks** - Automated tasks that run on IDE events or via slash commands (optional)

Install the Stripe power with one click. When you mention "payment" or "checkout," the power activates—loading Stripe's MCP tools and the POWER.md steering into context. When you're done with payments and move to database work, the Supabase power activates and Stripe deactivates.

### What makes powers different[](#what-makes-powers-different)

**Dynamic MCP tool loading** - Traditional MCP servers load all tools upfront. Powers load tools on-demand, reducing baseline context usage while giving your agent access to dozens of technologies.

**Open ecosystem** - Browse curated powers from launch partners including Datadog, Dynatrace, Figma, Neon, Netlify, Postman, Supabase, Stripe, Strands SDK, and AWS Aurora. Install community-built powers from GitHub URLs, or create and share your own.

**One-click install** - Browse powers directly in Kiro or on kiro.dev. Click "Install" and the power registers automatically. No JSON configuration files, no command-line setup.

Page updated: December 3, 2025

[Web tools](/docs/chat/webtools/)

[Install powers](/docs/powers/installation/)

On this page

-   [Get Started](#get-started)
-   [Concept](#concept)
-   [The problem: context overload](#the-problem-context-overload)
-   [How powers work](#how-powers-work)
-   [What's in a power?](#whats-in-a-power)
-   [What makes powers different](#what-makes-powers-different)

* * *