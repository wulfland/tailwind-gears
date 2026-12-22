# Chapter 8: plans and prices for Claude Code and the Copilot cloud agent

These tables were part of Chapter 8 and moved here, because prices change faster than a printed book. They show what the vendors' pages said on **December 11, 2026**. Nothing here is an offer; check the linked pages before you decide.

## Claude plans that include Claude Code

| Plan | Price on December 11, 2026 | Notes |
| --- | --- | --- |
| Pro | 17 US dollars a month with annual billing, 20 dollars monthly | The entry plan with Claude Code |
| Max | 100 dollars a month | Five times the usage of Pro |
| Ultra | 200 dollars a month | Ten times the weekly usage of Pro, without the five-hour limit for verified accounts |
| Team | Per seat; the premium seat costs 100 dollars a month on annual billing | Commercial terms |
| Enterprise | 20 dollars per seat a month, billed annually with at least 20 seats, plus usage at API rates | Commercial terms |
| Console | Billed by API usage | Commercial terms |

The prices come from Anthropic's [pricing page](https://claude.com/pricing). The free Claude plan does not include Claude Code. Anthropic's [data usage page](https://code.claude.com/docs/en/data-usage) says that it trains new models on data from Free, Pro, Max, and Ultra accounts when the user's training setting is on, and not on code or prompts sent under commercial terms. Its [costs page](https://code.claude.com/docs/en/costs) reports, for enterprise deployments, an average of about 13 dollars per developer per active day, and below 30 dollars for 90 percent of users. Cloud sessions are part of the Pro, Max, Ultra, and Team plans and of Enterprise seats that include Claude Code, with no separate charge for the virtual machine; they count toward the plan's usage.

## What a Copilot cloud agent session costs

| Item | Rate on December 11, 2026 | Source |
| --- | --- | --- |
| AI credit | 1 credit = 0.01 US dollars; a long session with a frontier model costs more credits | [Billing for individuals](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing) |
| Cloud sandbox | 0.000024 dollars per vCPU-second, 0.000003 dollars per GiB-second of memory, 0.005 dollars per GiB-month of storage; billed since November 23, 2026 | [Cloud and local sandboxes](https://docs.github.com/en/billing/concepts/product-billing/cloud-and-local-sandboxes); the date from [What's changing](https://docs.github.com/en/copilot/get-started/whats-changing-with-copilot-in-the-cloud) |
| Included compute per month | 12 dollars on Free, 18 dollars on Pro and Team, 300 dollars on GitHub Enterprise Cloud, shared with Actions | [Included product usage](https://docs.github.com/en/billing/reference/product-usage-included) |
| Session on GitHub Actions | Actions minutes and AI credits | [Copilot on GitHub.com](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) |
| Steering a running session | AI credits for each message | [Managing agent sessions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents) |

GitHub's example: a sandbox with 2 vCPUs and 4 GiB of memory for 600 seconds costs 0.036 dollars, which is about 22 cents an hour. Budgets for bundled AI credits do not cover sandbox compute; set a product-level budget for a ceiling.

On the check date, GitHub's pages disagreed on which plans include the cloud agent. The table on the [plans page](https://docs.github.com/en/copilot/get-started/plans) listed it for Student, Pro, Pro+, and Max, and not for Free; a note on the same page said all plans, including Free; and the [policies page](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies) said all paid plans. The chapter assumes a paid plan or Copilot Student.

Third-party coding agents (Claude and Codex as cloud agents on GitHub) needed a paid plan from Pro upward and consumed Actions minutes and AI credits.
