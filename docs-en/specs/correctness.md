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

7.  Correctness

On this page

# Correctness with Property-based tests

"Spec correctness" helps answer a fundamental question: does your implementation actually do what you specified? When AI generates code, how do you know it matches your intent?

## Concepts[](#concepts)

Property-Based Testing is a step towards a fundamental shift in how we think about correctness with AI, moving from checking individual examples to validating universal properties across entire input spaces. Traditional unit tests only check specific examples, and whoever writes them—human or AI—is limited by their own biases. By automatically translating natural language specifications into executable properties and generating comprehensive test cases, Kiro creates a powerful feedback loop that helps both AI agents and human developers build more reliable software. This approach not only finds bugs that traditional testing misses, but also maintains a clear, traceable link between your requirements and the tests that validate them.

While PBT cannot guarantee the absence of all bugs, it provides significantly stronger evidence of correctness than example-based testing alone, making it an essential tool for specification-driven development.

### What is a property?[](#what-is-a-property)

A property is a universal statement about how your system should behave. Properties express the invariants and contracts that should always be true in your system, regardless of the specific data involved.

> For any set of inputs where certain preconditions hold, some expected behavior is true.

In the Kiro specification world, this maps really well to our EARS requirements:

> "For any authenticated user and any active listing, the user can view that listing." This captures a general rule about system behavior that must hold across all valid scenarios.

### How property-based testing works[](#how-property-based-testing-works)

Consider a car sales app:

-   **Traditional test**: User adds Car #5 to favorites, Car #5 appears in their list
-   **Property-based test**: For any user and any car, WHEN the user adds the car to favorites, THE System SHALL display it in their list

PBT automatically tests this with User A adding Car #1, User B adding Car #500, users with special characters in names, cars with various statuses, and hundreds more combinations—catching edge cases and verifying implementation matches intent.

Throughout this process, PBT probes to find counter-examples through "shrinking"—almost like a red team trying to break your code. When it finds violations, Kiro can automatically update your implementation or surface options to fix the spec, implementation, or test itself.

While not formal verification, PBT provides evidence for correctness across scenarios you'd never write manually—showing whether your implementation actually behaves according to what you defined.

## Property-based testing w. Specs[](#property-based-testing-w-specs)

Kiro integrates property-based testing throughout the spec workflow, from requirements to implementation validation.

### Workflow[](#workflow)

#mermaid-3okved{font-family:inherit;font-size:14px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-3okved .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-3okved .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-3okved .error-icon{fill:#a44141;}#mermaid-3okved .error-text{fill:#ddd;stroke:#ddd;}#mermaid-3okved .edge-thickness-normal{stroke-width:1px;}#mermaid-3okved .edge-thickness-thick{stroke-width:3.5px;}#mermaid-3okved .edge-pattern-solid{stroke-dasharray:0;}#mermaid-3okved .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-3okved .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-3okved .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-3okved .marker{fill:#52525b;stroke:#52525b;}#mermaid-3okved .marker.cross{stroke:#52525b;}#mermaid-3okved svg{font-family:inherit;font-size:14px;}#mermaid-3okved p{margin:0;}#mermaid-3okved .label{font-family:inherit;color:#fafafa;}#mermaid-3okved .cluster-label text{fill:#F9FFFE;}#mermaid-3okved .cluster-label span{color:#F9FFFE;}#mermaid-3okved .cluster-label span p{background-color:transparent;}#mermaid-3okved .label text,#mermaid-3okved span{fill:#fafafa;color:#fafafa;}#mermaid-3okved .node rect,#mermaid-3okved .node circle,#mermaid-3okved .node ellipse,#mermaid-3okved .node polygon,#mermaid-3okved .node path{fill:#18181b;stroke:#ccc;stroke-width:1px;}#mermaid-3okved .rough-node .label text,#mermaid-3okved .node .label text,#mermaid-3okved .image-shape .label,#mermaid-3okved .icon-shape .label{text-anchor:middle;}#mermaid-3okved .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-3okved .rough-node .label,#mermaid-3okved .node .label,#mermaid-3okved .image-shape .label,#mermaid-3okved .icon-shape .label{text-align:center;}#mermaid-3okved .node.clickable{cursor:pointer;}#mermaid-3okved .root .anchor path{fill:#52525b!important;stroke-width:0;stroke:#52525b;}#mermaid-3okved .arrowheadPath{fill:lightgrey;}#mermaid-3okved .edgePath .path{stroke:#52525b;stroke-width:2.0px;}#mermaid-3okved .flowchart-link{stroke:#52525b;fill:none;}#mermaid-3okved .edgeLabel{background-color:#09090b;text-align:center;}#mermaid-3okved .edgeLabel p{background-color:#09090b;}#mermaid-3okved .edgeLabel rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-3okved .labelBkg{background-color:rgba(9, 9, 11, 0.5);}#mermaid-3okved .cluster rect{fill:#18181b;stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-3okved .cluster text{fill:#F9FFFE;}#mermaid-3okved .cluster span{color:#F9FFFE;}#mermaid-3okved div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:inherit;font-size:12px;background:#09090b;border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-3okved .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-3okved rect.text{fill:none;stroke-width:0;}#mermaid-3okved .icon-shape,#mermaid-3okved .image-shape{background-color:#09090b;text-align:center;}#mermaid-3okved .icon-shape p,#mermaid-3okved .image-shape p{background-color:#09090b;padding:2px;}#mermaid-3okved .icon-shape rect,#mermaid-3okved .image-shape rect{opacity:0.5;background-color:#09090b;fill:#09090b;}#mermaid-3okved .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-3okved .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-3okved :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

Requirements

Extract properties

Add to tasks

Run tests

Identify failures

Fix & validate

Kiro extracts properties from your EARS-formatted requirements (e.g. "THE System SHALL allow authenticated users to view active car listings"), determines which can be logically tested, then generates hundreds or thousands of random test cases when you choose to run them.

### Design phase[](#design-phase)

In the design phase, Kiro extracts properties from your requirements and generates test cases. This is the first step in the workflow, where Kiro analyzes your requirements and identifies the properties that can be tested.

![Extract properties](../assets/images/f53d1b5a.png)

Hovering over a property reveals its connection to the original requirement and linked task.

![Extract properties](../assets/images/40d86e0e.png)

### Executing tasks[](#executing-tasks)

In the execution phase, Kiro runs the generated PBT cases against your implementation. Note: PBTs are optional by default so you can focus on your core implementation first. Once a property test runs you can see the reference to the generated code.

![Run property tests](../assets/images/fd105377.png)

When a property test fails, Kiro identifies the specific failure scenario and surfaces it for review.

![Property test failure notification](../assets/images/6680d523.png)

You can then chat with Kiro to understand the failure and determine the appropriate fix—whether that's updating the implementation, adjusting the test, or refining the requirement itself.

![Analyzing property test failures with Kiro](../assets/images/76960fb1.png)

Page updated: November 17, 2025

[Concepts](/docs/specs/concepts/)

[Best practices](/docs/specs/best-practices/)

On this page

-   [Concepts](#concepts)
-   [What is a property?](#what-is-a-property)
-   [How property-based testing works](#how-property-based-testing-works)
-   [Property-based testing w. Specs](#property-based-testing-w-specs)
-   [Workflow](#workflow)
-   [Design phase](#design-phase)
-   [Executing tasks](#executing-tasks)

* * *