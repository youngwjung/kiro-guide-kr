IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Concepts](/docs/specs/concepts/)

[Correctness](/docs/specs/correctness/)

[Best practices](/docs/specs/best-practices/)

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

5.  [Specs](/docs/specs)

7.  Concepts

On this page

# Concepts

Specs bridge the gap between conceptual product requirements and technical implementation details, ensuring alignment and reducing development iterations. Kiro generates three key files that form the foundation of each specification:

-   **requirements.md** - Captures user stories and acceptance criteria in structured EARS notation
-   **design.md** - Documents technical architecture, sequence diagrams, and implementation considerations
-   **tasks.md** - Provides a detailed implementation plan with discrete, trackable tasks

#mermaid-d742ov{font-family:inherit;font-size:14px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-d742ov .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-d742ov .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-d742ov .error-icon{fill:#a44141;}#mermaid-d742ov .error-text{fill:#ddd;stroke:#ddd;}#mermaid-d742ov .edge-thickness-normal{stroke-width:1px;}#mermaid-d742ov .edge-thickness-thick{stroke-width:3.5px;}#mermaid-d742ov .edge-pattern-solid{stroke-dasharray:0;}#mermaid-d742ov .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-d742ov .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-d742ov .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-d742ov .marker{fill:#52525b;stroke:#52525b;}#mermaid-d742ov .marker.cross{stroke:#52525b;}#mermaid-d742ov svg{font-family:inherit;font-size:14px;}#mermaid-d742ov p{margin:0;}#mermaid-d742ov .label{font-family:inherit;color:#fafafa;}#mermaid-d742ov .cluster-label text{fill:#F9FFFE;}#mermaid-d742ov .cluster-label span{color:#F9FFFE;}#mermaid-d742ov .cluster-label span p{background-color:transparent;}#mermaid-d742ov .label text,#mermaid-d742ov span{fill:#fafafa;color:#fafafa;}#mermaid-d742ov .node rect,#mermaid-d742ov .node circle,#mermaid-d742ov .node ellipse,#mermaid-d742ov .node polygon,#mermaid-d742ov .node path{fill:#18181b;stroke:#ccc;stroke-width:1px;}#mermaid-d742ov .rough-node .label text,#mermaid-d742ov .node .label text,#mermaid-d742ov .image-shape .label,#mermaid-d742ov .icon-shape .label{text-anchor:middle;}#mermaid-d742ov .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-d742ov .rough-node .label,#mermaid-d742ov .node .label,#mermaid-d742ov .image-shape .label,#mermaid-d742ov .icon-shape .label{text-align:center;}#mermaid-d742ov .node.clickable{cursor:pointer;}#mermaid-d742ov .root .anchor path{fill:#52525b!important;stroke-width:0;stroke:#52525b;}#mermaid-d742ov .arrowheadPath{fill:lightgrey;}#mermaid-d742ov .edgePath .path{stroke:#52525b;stroke-width:2.0px;}#mermaid-d742ov .flowchart-link{stroke:#52525b;fill:none;}#mermaid-d742ov .edgeLabel{background-color:#09090b;text-align:center;}#mermaid-d742ov .edgeLabel p{background-color:#09090b;}#mermaid-d742ov .edgeLabel rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-d742ov .labelBkg{background-color:rgba(9, 9, 11, 0.5);}#mermaid-d742ov .cluster rect{fill:#18181b;stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-d742ov .cluster text{fill:#F9FFFE;}#mermaid-d742ov .cluster span{color:#F9FFFE;}#mermaid-d742ov div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:inherit;font-size:12px;background:#09090b;border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-d742ov .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-d742ov rect.text{fill:none;stroke-width:0;}#mermaid-d742ov .icon-shape,#mermaid-d742ov .image-shape{background-color:#09090b;text-align:center;}#mermaid-d742ov .icon-shape p,#mermaid-d742ov .image-shape p{background-color:#09090b;padding:2px;}#mermaid-d742ov .icon-shape rect,#mermaid-d742ov .image-shape rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-d742ov .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-d742ov .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-d742ov :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

Idea for feature 'foo'

Open spec session in chat

Click '+' in spec pane

.kiro/specs/foo

requirements.md

design.md

tasks.md

## Workflow[](#workflow)

The workflow follows a logical progression with decision points between phases, ensuring each step is properly completed before moving to the next.

-   **Requirements Phase** (leftmost section): Define user stories and acceptance criteria in structured EARS notation
-   **Design Phase** (second section): Document the technical architecture, sequence diagrams, and implementation considerations
-   **Implementation Planning** (third section): Break down the work into discrete, trackable tasks with clear descriptions and outcomes
-   **Execution Phase** (rightmost section): Track progress as tasks are completed, with the ability to update and refine the spec as needed

#mermaid-uzbgbd{font-family:inherit;font-size:14px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-uzbgbd .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-uzbgbd .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-uzbgbd .error-icon{fill:#a44141;}#mermaid-uzbgbd .error-text{fill:#ddd;stroke:#ddd;}#mermaid-uzbgbd .edge-thickness-normal{stroke-width:1px;}#mermaid-uzbgbd .edge-thickness-thick{stroke-width:3.5px;}#mermaid-uzbgbd .edge-pattern-solid{stroke-dasharray:0;}#mermaid-uzbgbd .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-uzbgbd .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-uzbgbd .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-uzbgbd .marker{fill:#52525b;stroke:#52525b;}#mermaid-uzbgbd .marker.cross{stroke:#52525b;}#mermaid-uzbgbd svg{font-family:inherit;font-size:14px;}#mermaid-uzbgbd p{margin:0;}#mermaid-uzbgbd .label{font-family:inherit;color:#fafafa;}#mermaid-uzbgbd .cluster-label text{fill:#F9FFFE;}#mermaid-uzbgbd .cluster-label span{color:#F9FFFE;}#mermaid-uzbgbd .cluster-label span p{background-color:transparent;}#mermaid-uzbgbd .label text,#mermaid-uzbgbd span{fill:#fafafa;color:#fafafa;}#mermaid-uzbgbd .node rect,#mermaid-uzbgbd .node circle,#mermaid-uzbgbd .node ellipse,#mermaid-uzbgbd .node polygon,#mermaid-uzbgbd .node path{fill:#18181b;stroke:#ccc;stroke-width:1px;}#mermaid-uzbgbd .rough-node .label text,#mermaid-uzbgbd .node .label text,#mermaid-uzbgbd .image-shape .label,#mermaid-uzbgbd .icon-shape .label{text-anchor:middle;}#mermaid-uzbgbd .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-uzbgbd .rough-node .label,#mermaid-uzbgbd .node .label,#mermaid-uzbgbd .image-shape .label,#mermaid-uzbgbd .icon-shape .label{text-align:center;}#mermaid-uzbgbd .node.clickable{cursor:pointer;}#mermaid-uzbgbd .root .anchor path{fill:#52525b!important;stroke-width:0;stroke:#52525b;}#mermaid-uzbgbd .arrowheadPath{fill:lightgrey;}#mermaid-uzbgbd .edgePath .path{stroke:#52525b;stroke-width:2.0px;}#mermaid-uzbgbd .flowchart-link{stroke:#52525b;fill:none;}#mermaid-uzbgbd .edgeLabel{background-color:#09090b;text-align:center;}#mermaid-uzbgbd .edgeLabel p{background-color:#09090b;}#mermaid-uzbgbd .edgeLabel rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-uzbgbd .labelBkg{background-color:rgba(9, 9, 11, 0.5);}#mermaid-uzbgbd .cluster rect{fill:#18181b;stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-uzbgbd .cluster text{fill:#F9FFFE;}#mermaid-uzbgbd .cluster span{color:#F9FFFE;}#mermaid-uzbgbd div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:inherit;font-size:12px;background:#09090b;border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-uzbgbd .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-uzbgbd rect.text{fill:none;stroke-width:0;}#mermaid-uzbgbd .icon-shape,#mermaid-uzbgbd .image-shape{background-color:#09090b;text-align:center;}#mermaid-uzbgbd .icon-shape p,#mermaid-uzbgbd .image-shape p{background-color:#09090b;padding:2px;}#mermaid-uzbgbd .icon-shape rect,#mermaid-uzbgbd .image-shape rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-uzbgbd .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-uzbgbd .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-uzbgbd :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

no

yes

no

yes

Start a spec

requirements.md

Happy?

Edit/Request changes

design.md

Happy?

Edit/Request changes

Implementation

## Requirements[](#requirements)

The `requirements.md` file is written in the form of user stories with acceptance criteria in EARS notation. The way you wish your PM would give you requirements!

EARS (Easy Approach to Requirements Syntax) notation provides a structured format for writing clear, testable requirements. In a spec's requirements.md file, each requirement follows this pattern:

`WHEN [condition/event] THE SYSTEM SHALL [expected behavior]`

For example:

`WHEN a user submits a form with invalid data THE SYSTEM SHALL display validation errors next to the relevant fields`

This structured approach offers several benefits:

-   **Clarity**: Requirements are unambiguous and easy to understand
-   **Testability**: Each requirement can be directly translated into test cases
-   **Traceability**: Individual requirements can be tracked through implementation
-   **Completeness**: The format encourages thinking through all conditions and behaviors

Kiro helps you transform vague feature requests into these well-structured requirements, making the development process more efficient and reducing misunderstandings between product and engineering teams.

## Design[](#design)

![Design documentation in Kiro specs](../assets/images/0db5380d.gif)

The `design.md` file is where you document technical architecture, sequence diagrams, and implementation considerations. It's a great place to capture the big picture of how the system will work, including the components and their interactions.

Kiro's specs offer a structured approach to design documentation, making it easier to understand and collaborate on complex systems. The design.md file is a great place to capture the big picture of how the system will work, including the components and their interactions.

#mermaid-1jf796{font-family:inherit;font-size:14px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-1jf796 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-1jf796 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-1jf796 .error-icon{fill:#a44141;}#mermaid-1jf796 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-1jf796 .edge-thickness-normal{stroke-width:1px;}#mermaid-1jf796 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-1jf796 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-1jf796 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-1jf796 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-1jf796 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-1jf796 .marker{fill:#52525b;stroke:#52525b;}#mermaid-1jf796 .marker.cross{stroke:#52525b;}#mermaid-1jf796 svg{font-family:inherit;font-size:14px;}#mermaid-1jf796 p{margin:0;}#mermaid-1jf796 .label{font-family:inherit;color:#fafafa;}#mermaid-1jf796 .cluster-label text{fill:#F9FFFE;}#mermaid-1jf796 .cluster-label span{color:#F9FFFE;}#mermaid-1jf796 .cluster-label span p{background-color:transparent;}#mermaid-1jf796 .label text,#mermaid-1jf796 span{fill:#fafafa;color:#fafafa;}#mermaid-1jf796 .node rect,#mermaid-1jf796 .node circle,#mermaid-1jf796 .node ellipse,#mermaid-1jf796 .node polygon,#mermaid-1jf796 .node path{fill:#18181b;stroke:#ccc;stroke-width:1px;}#mermaid-1jf796 .rough-node .label text,#mermaid-1jf796 .node .label text,#mermaid-1jf796 .image-shape .label,#mermaid-1jf796 .icon-shape .label{text-anchor:middle;}#mermaid-1jf796 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-1jf796 .rough-node .label,#mermaid-1jf796 .node .label,#mermaid-1jf796 .image-shape .label,#mermaid-1jf796 .icon-shape .label{text-align:center;}#mermaid-1jf796 .node.clickable{cursor:pointer;}#mermaid-1jf796 .root .anchor path{fill:#52525b!important;stroke-width:0;stroke:#52525b;}#mermaid-1jf796 .arrowheadPath{fill:lightgrey;}#mermaid-1jf796 .edgePath .path{stroke:#52525b;stroke-width:2.0px;}#mermaid-1jf796 .flowchart-link{stroke:#52525b;fill:none;}#mermaid-1jf796 .edgeLabel{background-color:#09090b;text-align:center;}#mermaid-1jf796 .edgeLabel p{background-color:#09090b;}#mermaid-1jf796 .edgeLabel rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-1jf796 .labelBkg{background-color:rgba(9, 9, 11, 0.5);}#mermaid-1jf796 .cluster rect{fill:#18181b;stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-1jf796 .cluster text{fill:#F9FFFE;}#mermaid-1jf796 .cluster span{color:#F9FFFE;}#mermaid-1jf796 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:inherit;font-size:12px;background:#09090b;border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-1jf796 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-1jf796 rect.text{fill:none;stroke-width:0;}#mermaid-1jf796 .icon-shape,#mermaid-1jf796 .image-shape{background-color:#09090b;text-align:center;}#mermaid-1jf796 .icon-shape p,#mermaid-1jf796 .image-shape p{background-color:#09090b;padding:2px;}#mermaid-1jf796 .icon-shape rect,#mermaid-1jf796 .image-shape rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-1jf796 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-1jf796 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-1jf796 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

design.md

Architecture

Data Flow

Interfaces

Data Models

Error Handling

Unit Testing Strategy

...

## Implementation plan[](#implementation-plan)

The `tasks.md` file is where you provide a detailed implementation plan with discrete, trackable tasks and sub-tasks. Each task is clearly defined, with a clear description, expected outcome, and any necessary resources or dependencies. Kiro's specs offer a structured approach to implementation plans, making it easier to understand and collaborate on complex systems.

Kiro provides a task execution interface for `tasks.md` files that displays real-time status updates. Tasks are updated as in-progress or completed, allowing you to efficiently track implementation progress and maintain an up-to-date view of your development status.

![Design documentation in Kiro specs](../assets/images/fa3e3630.gif)

Page updated: November 10, 2025

[Specs](/docs/specs/)

[Correctness](/docs/specs/correctness/)

On this page

-   [Workflow](#workflow)
-   [Requirements](#requirements)
-   [Design](#design)
-   [Implementation plan](#implementation-plan)

* * *