IDECLIAutonomous

[Get started](/docs/)

[Editor](/docs/editor/interface/)

[Specs](/docs/specs/)

[Chat](/docs/chat/)

[Powers](/docs/powers/)

[Hooks](/docs/hooks/)

[Steering](/docs/steering/)[Agent Skills](/docs/skills/)

[MCP](/docs/mcp/)

[Guides](/docs/guides/)

[Language support](/docs/guides/languages-and-frameworks/)

[Learn by playing](/docs/guides/learn-by-playing/)

[Setup dev environment and launch the game](/docs/guides/learn-by-playing/00-setup/)

[Steering Kiro, and improving the game homepage](/docs/guides/learn-by-playing/01-improve-the-homepage/)

[Fixing a subtle physics bug](/docs/guides/learn-by-playing/02-physics-bug/)

[Fixing an interactions bug across several files](/docs/guides/learn-by-playing/03-interactions-bug/)

[Vibe refactoring is 50% of vibe coding](/docs/guides/learn-by-playing/04-dry-code-refactor/)

[Using specifications for complex work](/docs/guides/learn-by-playing/05-using-specs-for-complex-work/)

[Managing game assets with agent hooks](/docs/guides/learn-by-playing/06-managing-assets-with-agent-hooks/)

[Extending Kiro with MCP](/docs/guides/learn-by-playing/07-extending-kiro-with-mcp/)

[Conclusion](/docs/guides/learn-by-playing/99-conclusion/)

[Migrating from VSCode](/docs/guides/migrating-from-vscode/)

[Billing for individuals](/docs/billing/)

[Enterprise billing](/docs/enterprise/getting-started/)

[Troubleshooting](/docs/troubleshooting/)

[Privacy and security](/docs/privacy-and-security/)

1.  [Docs](/docs)

3.  [IDE](/docs)

5.  [Guides](/docs/guides)

7.  [Learn by playing](/docs/guides/learn-by-playing)

9.  Fixing an interactions bug across several files

# Fixing a complex issue across multiple files

This module assumes you have already launched the game locally, by following [the setup instructions](../00-setup).

In previous modules we:

-   [Wrote HTML and CSS to improve the homepage](../01-improve-the-homepage)
-   [Fixed a physics bug in the core of the game's physics engine](../02-physics-bug)

Both of these tasks were fairly self contained. Let's try something a bit more complicated, spanning multiple files.

1

#### Understand the problem

Players of the game report that sometimes the "E" prompt doesn't work as expected. This seems to happen when standing near walls:

![alt !!alt](../../assets/images/79ef04e3.gif)

In this recording you can see that the "E" prompt disappears even though the player is close enough to the chest and to the item.

Try asking Kiro to solve this. For example:

`Sometimes when the player is closer to the wall than to an interactive object like an item or the chest, then the interact prompt does not appear over the interactive object.`

2

#### Think about the proposed solution

Kiro should be able to correctly identify the issue. The function which finds which object is nearest to the player is not filtering out walls, therefore when the player is close to a wall it marks the wall as the nearest object, even though the wall is not actually interactive.

![alt !!alt](../../assets/images/8b9ff79b.png)

The model has proposed to fix the bug by introducing a check to exclude objects that have a physics mass of `Infinity`. While this technically works to solve the problem in the short term, is this the best fix? What if there are non interactive objects that have a finite mass? Or what if there are objects that have an `Infinity` mass but are still interactive?

This proposed code solution is adding logic triggered by a property whose semantic meaning is not directly related to that logic. While this fix works temporarily, the overloaded behavior will absolutely break or cause subtle bugs later on.

**Tip**

When using an AI, you must stay mentally engaged. Don't just blindly accept the first AI suggestion. Think about best practices and simpler solutions that the AI might have overlooked.

3

#### Refactoring across the project

Instead of trying to treat this as a problem entirely self contained in the file `game-object-system.ts`, let's do a bigger refactor. Everywhere that game objects are created, we should probably indicate up front whether the created object is intended to be interactive.

Try a prompt like:

``In #GameObject add a new required property `interactive`. In #updatePlayerProximity filter out non interactive objects All calls to #addObject throughout the code need to set interactive to true or false``

**Tip**

Try using `#` to bring up the context picker. You can reference types, classes, functions, and other code primitives in your prompt, increasing the accuracy of results by ensuring that the model can jump straight to looking at the right context.

Your results should look something similar to this:

![alt !!alt](../../assets/images/0dbca823.png)

Instead of one change, there are 22 changes spanning many files in the project. This refactor will ensure that the API for game objects contains proper semantic meaning for expressing whether an object is intended to be interactive.

The LLM will be able to utilize this semantic meaning going forward, any time it needs to implement a feature.

In this module you have learned three key concepts:

1.  Check AI generated code prior to moving on. While code may work fine today, you still need to think a few steps ahead, because the LLM is only thinking about the problem it sees right now.
2.  When prompting in Kiro, use the context picker to mention specific functions, classes, or types in your code. This enhances model context, and produces more accurate results.
3.  Naming is important. Make sure that the "API" for your code has accurate semantic meaning. Avoid overloading properties with multiple types of behavior that aren't directly related to their semantic meanings.

Let's move on to the next task:

[Vibe refactoring is 50% of vibe coding](../04-dry-code-refactor)

Page updated: November 10, 2025

[Fixing a subtle physics bug](/docs/guides/learn-by-playing/02-physics-bug/)

[Vibe refactoring is 50% of vibe coding](/docs/guides/learn-by-playing/04-dry-code-refactor/)

* * *