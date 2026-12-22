# Chapter 7: Copilot plans and prices for individuals

This table was part of Chapter 7 and moved here, because prices change faster than a printed book. It shows what GitHub's pages said on **November 29, 2026**; the cloud access of Copilot Free and the notes on base and flex credits, budgets, and token prices were updated on **December 22, 2026**. Nothing in it is an offer; check [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) and [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing) before you decide.

| Plan | Price per month | AI credits per month | What to know |
| --- | --- | --- | --- |
| Copilot Free | Free | An allowance that GitHub does not put a number on | 2,000 inline suggestions a month; chat and agent mode within the allowance; the model is chosen for you; cloud access depends on the feature; no review of pull requests |
| Copilot Student | Free for verified students | An allowance without a published number | Unlimited inline suggestions; the model is chosen for you; includes Copilot in the cloud |
| Copilot Pro | 10 US dollars | 1,500 | You choose among a subset of the models |
| Copilot Pro+ | 39 US dollars | 7,000 | Adds the premium models |
| Copilot Max | 100 US dollars | 20,000 | The premium models with priority access |

How to read it:

- One AI credit is one cent. Since June 1, 2026, Copilot bills metered usage in credits; annual subscriptions bought before that date keep the older model until they end.
- The paid-plan totals combine fixed base credits with a variable flex allotment, so the totals can change. On December 22, 2026, Copilot Pro had 1,000 base and 500 flex credits, Copilot Pro+ 3,900 and 3,100, and Copilot Max 10,000 and 10,000.
- On the paid plans, inline suggestions and next edit suggestions are not metered. Chat, agent mode, Copilot CLI, the cloud agent, and Spaces draw on the credits.
- The allowance resets on the first day of each month and does not carry over.
- Additional usage costs one cent per credit, within a budget you set. A budget of zero US dollars with __Stop usage when budget limit is reached__ is a hard ceiling on additional AI-credit spending, and your included allowance remains available (see [Setting up budgets](https://docs.github.com/en/billing/how-tos/set-up-budgets#managing-budgets-for-your-personal-account)).
- On the check date, the price of a million input tokens ran from 5 cents for the cheapest model, a promotional price, to 10 US dollars for the most expensive one at the default tier. Some models also have higher rates beyond specified input-token thresholds (see [Models and pricing](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing)). The example input-token rates differ by a factor of 200, but total request costs also depend on output and cached tokens.
- On December 22, 2026, a note on GitHub's plans page said that Copilot in the cloud is available on all plans, including Copilot Free. The feature table on the same page listed it as not included in Copilot Free, and the page on [managing policies as an individual subscriber](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies) said that the cloud agent is available for all paid plans. Chapter 8 of the book assumes a paid plan or Copilot Student.
- GitHub's plans page listed Copilot CLI for every plan, while the CLI's installation page named an active subscription as a prerequisite. Try the CLI on the free plan before you build a team exercise on it.

The organization plans, Copilot Business and Copilot Enterprise, are compared in Chapter 19 of the book.
