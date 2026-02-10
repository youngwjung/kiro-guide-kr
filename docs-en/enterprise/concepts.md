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

[Billing for individuals](/docs/billing/)

[Enterprise billing](/docs/enterprise/getting-started/)

[Onboarding quickstart](/docs/enterprise/getting-started/)

[Subscribe your team](/docs/enterprise/subscribe/)

[Manage subscriptions](/docs/enterprise/subscription-management/)

[Supported regions](/docs/enterprise/supported-regions/)

[Monitor and track](/docs/enterprise/monitor-and-track/)

[Settings](/docs/enterprise/settings/)

[Billing](/docs/enterprise/billing/)

[IAM](/docs/enterprise/iam/)

[Concepts](/docs/enterprise/concepts/)

[Troubleshooting](/docs/troubleshooting/)

[Privacy and security](/docs/privacy-and-security/)

1.  [Docs](/docs)

3.  [IDE](/docs)

5.  [Enterprise billing](/docs/enterprise/getting-started)

7.  Concepts

On this page

# Concepts

## AWS IAM Identity Center[](#aws-iam-identity-center)

An AWS service that provides a central place to manage user identities of Kiro subscribers.

## AWS region[](#aws-region)

A physical location around the world where AWS clusters its data centers. There are two AWS Regions relevant to Kiro administrators:

-   The Region where your IAM Identity Center instance is enabled. This is where user identities are managed, and where subscriptions are stored.
-   The Region where your Kiro profile is created. This is where data is stored, and might be different from your IAM Identity Center instance's Region.

For more information about Regions, see [Supported Regions](../supported-regions).

## Group[](#group)

A collection of users within IAM Identity Center. When you subscribe a group to Kiro, the users within it are individually subscribed. (There is no concept of a group subscription.)

## Kiro console[](#kiro-console)

A console within the AWS console where you create and manage Kiro subscriptions and control settings. The Kiro console appears as **Kiro** in the drop-down list of AWS services.

## Kiro credits[](#kiro-credits)

A unit of consumption that measures usage of Kiro's AI-powered features. Credits are spent when you interact with AI capabilities and are replenished based on your subscription tier.

## Kiro enterprise user[](#kiro-enterprise-user)

A user that you have added and subscribed to a Kiro subscription tier through the AWS console, capable of accessing Kiro through IAM Identity Center.

## Kiro profile[](#kiro-profile)

The management abstraction that defines and enforces administrative settings and subscriptions to enterprise users in a given AWS account and Region. A Kiro profile corresponds to a combination of an AWS account (management or member) and the Region for that account. This implies that you can only have one profile for each AWS account in a given Region. You set up Kiro profiles through the Kiro console.

## Kiro subscription tier[](#kiro-subscription-tier)

A distinctive pricing plan with a predetermined number of Kiro credits.

Page updated: November 16, 2025

[IAM](/docs/enterprise/iam/)

[Troubleshooting](/docs/troubleshooting/)

On this page

-   [AWS IAM Identity Center](#aws-iam-identity-center)
-   [AWS region](#aws-region)
-   [Group](#group)
-   [Kiro console](#kiro-console)
-   [Kiro credits](#kiro-credits)
-   [Kiro enterprise user](#kiro-enterprise-user)
-   [Kiro profile](#kiro-profile)
-   [Kiro subscription tier](#kiro-subscription-tier)

* * *