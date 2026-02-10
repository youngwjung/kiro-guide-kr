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

9.  Managing game assets with agent hooks

# Managing assets with hooks

This module assumes you have already launched the game locally, by following [the setup instructions](../00-setup).

In previous modules we:

-   [Wrote HTML and CSS to improve the homepage](../01-improve-the-homepage)
-   [Fixed a physics bug in the core of the game's physics engine](../02-physics-bug)
-   [Fixed an interactions bug through an logic refactor](../03-interactions-bug)
-   [Did a DRY refactor across many components](../04-dry-code-refactor/)
-   [Built a more complex feature using specifications](../05-using-specs-for-complex-work/)

Now we are going to use Kiro to setup an automation that will help remove boilerplate work involved with coding this game.

1

#### Understand the problem

Open the file `client/src/systems/preloader-system.ts`. This file is a standalone system which ensures that all the game assets are preloaded prior to the game starting. It has a few clever features like initiating the predownload while the user is still on the authentication screen, and detecting new assets to load via server events.

But the preloader system also relies on a list of static assets that is imported from `/client/src/assets/index.ts`. The preloader system is fully decoupled from the game components themselves. This is a clean design that ensures that individual game components don't have to manually implement calls to the preloader.

However it introduces a potential issue: a developer could add a new game component, with new asset(s), and forget to add them to the list of static assets for the preloader. Let's add an automated hook that can help avoid this, while also saving the game devs some time.

2

#### Create an asset indexer hook

Click the ghost icon in your IDE sidebar to open the Kiro panel. Locate the "Agent Hooks" section and click the plus icon to start writing a new hook.

Let's use a custom prompt for the hook. You can type in natural language to describe what you want to happen. For example:

`When a file is created in the assets folder,  ensure that the assets folder index.ts file is appropriately updated`

![alt !!alt](../../assets/images/9b2d4e86.png)

Kiro will expand your natural language query into an agent hook configuration for the behavior you described. The hook will be stored in your `.kiro/hooks` folder. It should look something like this:

![alt !!alt](../../assets/images/0301e408.png)

json

`{   "name": "Image Asset Indexer",  "description": "Automatically adds references to newly added image files in the assets folder to the index.ts file",  "version": "1",  "when": {    "type": "fileCreated",    "patterns": [      "client/src/assets/*.png",      "client/src/assets/*.jpg",      "client/src/assets/*.jpeg",      "client/src/assets/*.gif",      "client/src/assets/*.svg"    ]  },  "then": {    "type": "askAgent",    "prompt": "A new image file has been added to the assets folder. Please update the index.ts file in the assets folder to include a reference to this new image. First, check the current structure of the index.ts file to understand how images are referenced. Then add an appropriate export statement for the new image file following the existing pattern. Make sure to maintain alphabetical order if that's the current convention."  } }`

3

#### Create an asset removal hook

Now that we have an example template for an agent hook, you can also create new hooks manually by just creating new files in the `.kiro/hooks` folder.

Let's try this out by cloning the asset indexer hook and editing it into an asset removal hook. Copy the existing hook and paste it as `image-asset-remover.kiro.hook` with content like this:

json

`{   "name": "Image Asset Remover",  "description": "Automatically removes references to newly deleted image files in the assets folder to the index.ts file",  "version": "1",  "when": {    "type": "fileDeleted",    "patterns": [      "client/src/assets/*.png",      "client/src/assets/*.jpg",      "client/src/assets/*.jpeg",      "client/src/assets/*.gif",      "client/src/assets/*.svg"    ]  },  "then": {    "type": "askAgent",    "prompt": "An image file has been removed from the assets folder. Please update the index.ts file in the assets folder to remove any references to this removed image."  } }`

![alt !!alt](../../assets/images/5e982e4b.png)

You should now have two hook configurations, and two hooks showing up under "Agent Hooks" in the Kiro panel.

4

#### Test the hooks out

Drag and drop an image file into the `client/src/assets` folder. You will see the asset indexer hook go to work.

![alt !!alt](../../assets/images/636314e1.png)

Then delete that asset from the folder.

![alt !!alt](../../assets/images/725561ef.png)

**Tip**

To view the agent messages for a hook, click the "Task list" button at the top of chat panel and click on an active "Current Task". Or you can click the "History" button to go back and view the agent messages for a hook that has already completed.

In this module you learned how to create and configure agent hooks to help automate common tasks in your project. These hooks can be used both to save time, and increase accuracy of boilerplate tasks.

Let's move on to the next task:

[Extending Kiro with MCP](../07-extending-kiro-with-mcp)

Page updated: November 10, 2025

[Using specifications for complex work](/docs/guides/learn-by-playing/05-using-specs-for-complex-work/)

[Extending Kiro with MCP](/docs/guides/learn-by-playing/07-extending-kiro-with-mcp/)

* * *