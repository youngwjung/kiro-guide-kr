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

7.  Subscribe your team

On this page

# Subscribing your team to Kiro

## Prerequisites[](#prerequisites)

Before you begin, make sure you have the following:

-   **An AWS account** - You can [create an AWS account](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-creating.html) if you do not have one already.
-   **AWS permissions** - As a Kiro admin, you must have the permissions to access the Kiro console in AWS in order to subscribe and manage Kiro users. The minimum permissions you'll need are described in [Policy: Allow administrators to configure Kiro and subscribe users](../iam/#policy-allow-administrators-to-configure-kiro-and-subscribe-users).
-   **AWS IAM Identity Center** - You must have an instance of IAM Identity Center set up in your AWS account, with the identities of the users you want to subscribe to Kiro. Your IAM Identity Center instance must be in [a supported AWS Region](../supported-regions).
-   **Users and groups** - You can add users and groups to IAM Identity Center's built-in directory, or to an external identity provider (IdP) that is connected to IAM Identity Center. For more information, see [Getting started with IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/getting-started.html).

## Create the Kiro profile[](#create-the-kiro-profile)

1.  Sign in to the AWS Management Console.
2.  Switch to the Kiro console.
3.  Make sure you are in your preferred [supported AWS Region](../supported-regions) to create the [Kiro profile](../concepts/#kiro-profile) and store user data.
4.  Choose the **Sign up for Kiro** button.
5.  Review the contents of the **Create Kiro profile** dialog box then choose **Enable**. The Kiro profile is created.
6.  *(Optional) Edit the profile with a different name or description as needed in the **Settings** page.*

## Subscribe your team to Kiro[](#subscribe-your-team-to-kiro)

1.  Switch to the Kiro console if you're not there yet.
2.  Make sure you're in the AWS Region where you created the [Kiro profile](../concepts/#kiro-profile).
3.  In the **Users & Groups** page, choose the **Users** or **Groups** tab.
4.  Choose the **Add user** or **Add group** button. A dialog box appears where you can select the [Kiro subscription tier](../concepts/#kiro-subscription-tier) (Pro, Pro+, Power) with details about each tier.
5.  Choose the desired subscription tier and choose **Continue**.
6.  In the search bar, search for a group or a user you want to subscribe to the selected tier, or select one from the drop down.
7.  The group or user will auto-populate with what is available in the IAM Identity Center.
8.  Select them and choose **Assign**. Users or groups are now subscribed.

Page updated: December 12, 2025

[Onboarding quickstart](/docs/enterprise/getting-started/)

[Manage subscriptions](/docs/enterprise/subscription-management/)

On this page

-   [Prerequisites](#prerequisites)
-   [Create the Kiro profile](#create-the-kiro-profile)
-   [Subscribe your team to Kiro](#subscribe-your-team-to-kiro)

* * *