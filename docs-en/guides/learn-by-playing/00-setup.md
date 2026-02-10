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

9.  Setup dev environment and launch the game

On this page

# Setting up for development on spirit of Kiro

## Setup local development environment[](#setup-local-development-environment)

First, you need to launch a local copy of the game client and server, connected to an AWS account. This way, when you use Kiro to modify the codebase, you can make sure that your changes actually work.

1

#### Clone the Repository

Clone the [open source code repository](https://github.com/kirodotdev/spirit-of-kiro) and switch to the `challenge` branch:

bash

`git clone git@github.com:kirodotdev/spirit-of-kiro.git cd spirit-of-kiro/ git checkout challenge`

After you clone, check out a few key files to understand the project:

-   [`architecture.md`](https://github.com/kirodotdev/spirit-of-kiro/blob/main/docs/architecture.md) - An overview of the architecture
-   [`appsec-overview.md`](https://github.com/kirodotdev/spirit-of-kiro/blob/main/docs/appsec-overview.md) - Details about how specific components of the game fit together.

2

#### Prerequisite Dependencies

You'll need the following dependencies installed:

-   [Docker Desktop](https://docs.docker.com/desktop/) or [Podman](https://podman.io/) (recommended).
-   AWS Setup:
    -   An [AWS account](https://aws.amazon.com/free/)
    -   The [AWS CLI installed locally](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
    -   Configure [authentication to AWS](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-authentication.html)
-   [AWS Bedrock model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access-modify.html) to one or more of:
    -   Amazon Nova Pro
    -   Anthropic Claude Sonnet 3.7
    -   Anthropic Claude Sonnet 4

3

#### Verify Dependencies

Run the dependency check script to verify everything is set up correctly:

sh

`./scripts/check-dependencies.sh`

![alt !!alt](../../assets/images/6632b55c.gif)

4

#### Deploy Cognito User Pool

Deploy an Amazon Cognito user pool for authentication (available in AWS Free Tier):

bash

`./scripts/deploy-cognito.sh game-auth`

**Info**

You can substitute 'game-auth' with your own custom CloudFormation stack name.

![alt !!alt](../../assets/images/b0161014.gif)

5

#### Build and Launch

Build and launch the game stack using either Docker or Podman:

bash

`podman compose build && podman compose up \   --watch \  --remove-orphans \  --timeout 0 \  --force-recreate`

The first time you run this command it may take a couple minutes. Subsequent runs should complete in seconds.

![[alt !!alt]](https://kiro.dev/images/video-game-guide/build-and-run.gif?h=9bb231bf)

**Tip**

If this is your first time using Podman, you will need to run `podman machine init && podman machine start` before using Podman.

After completion, you should see the game containers running in your container interface. The following example shows the Podman UI: ![[alt !!alt]](https://kiro.dev/images/video-game-guide/podman.png?h=b0ec24dd)

You can use `Control + C` or `Command + C` to stop the entire stack.

**Info**

When using Podman, on some operating systems the virtual machine can experience a time desync issue on system sleep. This will cause issues with the applications ability to communicate with AWS. If you encounter this you can fix it with the following command:

sh

`podman machine ssh sudo systemctl restart chronyd.service`

6

#### Bootstrap database

When your stack launches locally, it also launches [DynamoDB local](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.html), a special container that imitates the DynamoDB AWS service, but running locally on your own machine. The game is expecting several tables to be created in this DynamoDB container.

While the game stack is still running, open a new terminal and use the following commands to automatically create the necessary tables:

sh

`podman exec server mkdir -p /app/server/iac && podman cp scripts/bootstrap-local-dynamodb.js server:/app/ && podman cp server/iac/dynamodb.yml server:/app/server/iac/ && podman exec server bun run /app/bootstrap-local-dynamodb.js`

![[alt !!alt]](https://kiro.dev/images/video-game-guide/create-tables.gif?h=b19aa5ff)

**Info**

The DynamoDB database is persisted across restarts, by saving it to the file `docker/dynamodb/shared-local-instance.db`. If you wish to clear it out or change the structure of a table, then delete this file, restart the game stack, and rerun this database bootstrap command.

7

#### Test it out

It’s time to verify that everything is working properly. Try the following command first to make sure that the game server is running locally:

sh

`curl localhost:8080`

You should see the response `OK`

Next open your web browser and put the following address into the address bar:

`localhost:5173`

You should see the homepage of the game client. Create an account and start playing.

## Game guide[](#game-guide)

Here are some basic things to try in the game:

-   `WASD` to move around, `E` to interact
-   Pull random items using the red "PULL" lever
-   Pick up items and carry them around with E. Throw a held item with T. Hint: Items can be thrown out the door at the bottom.
-   Carry an item to the workbench and use E to put it on the workbench. Drag items around to move them up to the tool wall on the back, or down to the working area at the bottom. Click an item on the tool wall to cast one of it's "quirks", then select one or more targets for the "quirk". Both the tool and the targets will transform based on the quirk. Get creative with this, there are near infinite possibilities, and you can make some truly bizarre things.
-   If you are smashing items or otherwise cutting or breaking them into pieces, and there are a lot of items in the working area of the workbench they will overflow and fall off onto the ground around the workbench. Try not to let the ground get too messy!
-   The chest is for storage when you have too many items.
-   When an item is thrown out the door at the bottom of the shop keeper will judge it and you'll get money for it. He likes items that are fun, unusual, in good condition, or that seem like rare collectables.
-   The computer shows items that have been discarded or given to the appraiser, both by yourself and by other players. This serves as a randomized “shop” where you can indirectly buy from other players, or buy back things you lost.

Done playing with your copy of the game? Let's get to work on the first task:

[Steering Kiro, and improving the game homepage](../01-improve-the-homepage)

Page updated: November 16, 2025

[Learn by playing](/docs/guides/learn-by-playing/)

[Steering Kiro, and improving the game homepage](/docs/guides/learn-by-playing/01-improve-the-homepage/)

On this page

-   [Setup local development environment](#setup-local-development-environment)
-   [Game guide](#game-guide)

* * *