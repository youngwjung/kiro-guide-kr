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

9.  Steering Kiro, and improving the game homepage

# Steering Kiro, and improving the game homepage

This module assumes you have already launched the game locally, by following [the setup instructions](../00-setup).

1

#### Understand the problem

Load up `localhost:5173` in your browser to see the home page. As you can see this homepage starts out very minimalistic. There are no graphics, explanations of what the game is, and there is no marketing copy. This is a perfect task for "vibe coding".

2

#### Setup Kiro steering files

But before we "vibe" we must prepare. Because this game is fairly complex, it will be very useful to prepare Kiro to properly understand what the project is, what tech it utilizes, and how to navigate the code.

Use `Control/Command + Shift + P` to open the command palette, then search for the word “Steering”. Select the option “Kiro: Generate project steering documents”

![alt !!alt](../../assets/images/88fa7182.png)

The Kiro agent will go to work exploring key files from the repository and creating some “steering” files that describe the project purpose, structure, and tech. These files will help guide all future runs of the agent interactions, making them faster and more accurate.

![alt !!alt](../../assets/images/eca82ac4.png)

Take a moment to look at the `.kiro` folder that has been created. You should see a few files:

-   `product.md` - Describes what the project is. This helps Kiro understand the big picture view of what is going on when you ask it to do something.
-   `tech.md` - Describes all the tech used in this project. This helps Kiro stick to your existing tech choices, instead of recommending divergent options.
-   `structure.md` - Describes key folders and areas of the project. This helps Kiro get to the right place faster when it is working.

3

#### Make some improvements

Now that the steering files are setup, try a basic “vibe coding” prompt like “I want you to make my homepage better.”

The game client is being served by Vite, so you will be able to see changes reflected in real time as Kiro makes modifications to the page.

4

#### Get creative!

Ask Kiro a question like:

`Give me 20 potential themes for a game landing page.` 

Then ask Kiro to reimagine the landing page in that theme.

**Tip**

AI can be very imaginative, and is perfect for prototyping designs, even if you don’t yet have a solid plan in your head. Try out asking it to make the home page have different styles such as: "Apple product marketing page", "Retro", or "Startup" and/or ask for specific features that you want on the page like a "carousel", "quotes", or "animations".

In this module we learned two core concepts:

1.  Steering files help guide an AI through your project. Your first step should always be to collect and setup this basic context for the AI.
2.  AI can be very creative, and it significantly lowers the barrier to experimentation. Try out several different prototypes very quickly, then throw away takes you don't like.

Let's move on to the next task:

[Fixing a subtle physics bug](../02-physics-bug)

Page updated: November 10, 2025

[Setup dev environment and launch the game](/docs/guides/learn-by-playing/00-setup/)

[Fixing a subtle physics bug](/docs/guides/learn-by-playing/02-physics-bug/)

* * *