# Team profile: what to settle before agents add volume

A worksheet from the Chapter 6 companion guide for the section *Designing teams around the review constraint*. It helps a team choose the closest of the seven profiles of DORA's 2025 report and names the first thing to settle before coding agents add volume to its work.

The profile names are DORA's, and the descriptions summarize DORA's in this guide's words; read the originals in the [2025 DORA report](https://dora.dev/research/2025/dora-report/), in the chapter on software delivery performance. DORA states that the names and descriptions are an interpretation of its data, and that a team may see the performance levels of a cluster without feeling that the description fits. The questions, the last column of the table, and the example are the chapter's reading, not DORA's. The example team is constructed.

Fill the sheet in as a team. It describes a system of work, not the people in it, and it is not a rating.

## Eight questions

DORA's clusters rest on eight factors. Answer each for your team with low, middle, or high. Use the measurements of Chapter 1 where you have them and the team's own answers where you do not, and write down which of the two each answer is.

| Factor | Question | Low, middle, or high | Measured or estimated |
| --- | --- | --- | --- |
| Team performance | How well does the team work together and deliver what it set out to deliver? | | |
| Individual effectiveness | Do people end most weeks with a sense of having accomplished something? | | |
| Product performance | Does the product do what its users need, reliably and safely? | | |
| Valuable work | How much of the week goes into work that people consider worthwhile? | | |
| Friction | How often do process and tooling get in the way of the work? | | |
| Software delivery throughput | How quickly and how often does a change reach production? (Change lead time, deployment frequency, failed deployment recovery time) | | |
| Software delivery instability | How often does a change fail or need rework? (Change fail rate, deployment rework rate) | | |
| Burnout | How exhausted or cynical do people feel about the work? | | |

For the first four factors and for throughput, high is the good end. For friction, instability, and burnout, low is.

## The closest profile

Find the row whose description is closest to your answers. If two rows fit, take the one with the more urgent constraint.

| DORA's profile | DORA's description, in short | Share of respondents | Settle this before agents add volume | Where the book covers it |
| --- | --- | --- | --- | --- |
| Foundational challenges | Struggling on every measure: delivery, product, and well-being | 10% | A baseline for one service and a pipeline that builds and tests every change | Chapters 1 and 11 |
| The legacy bottleneck | Unstable systems set the agenda; the team ships regularly, but quality problems eat the value | 11% | Tests that pin what the system does today, and one enforced boundary | Chapters 13 and 16 |
| Constrained by process | The systems are stable, but process eats the effort; burnout is high and impact low | 17% | Fewer handoffs and approvals, and smaller batches | Chapters 2 and 12 |
| High impact, low cadence | Good products and effective people; changes are delivered rarely and fail often | 7% | Feature flags and smaller releases | Chapter 12 |
| Stable and methodical | Quality work and healthy people, at a slow pace of delivery | 15% | A review budget and a delegation table; then delegate bounded work | Chapters 8 and 17 |
| Pragmatic performers | Fast and stable delivery, with middling engagement | 20% | Where the saved time goes, and how the people experience the work | Chapter 1 (SPACE) |
| Harmonious high-achievers | Good on every measure: delivery, product, and well-being | 20% | Keep the foundations as volume rises: review capacity, tests, small batches | Chapters 3, 12, and 13 |

## A constructed example

A team of six maintains the order service of the fictional Tailwind Gears company. Its tests are trusted and its production incidents are rare. Every change waits about two days for a weekly change advisory meeting, and the team's last retrospective named that wait as its largest frustration.

| Factor | Answer | Measured or estimated |
| --- | --- | --- |
| Team performance | Middle | Estimated |
| Individual effectiveness | Low | Estimated, from the retrospective |
| Product performance | Middle | Estimated |
| Valuable work | Low | Estimated |
| Friction | High | Estimated, from the retrospective |
| Software delivery throughput | Low | Measured: weekly deployments, two days of waiting per change |
| Software delivery instability | Low | Measured: change fail rate |
| Burnout | High | Estimated |

The closest profile is *Constrained by process*. If every developer on this team starts three agent tasks a day, the weekly meeting receives several times as many changes and nothing reaches production sooner. The first thing to settle is the approval, not the tooling: replace the meeting with the automated checks and rulesets of Chapters 11 and 12 for changes below an agreed risk, and measure change lead time before and after.

## Review capacity

Before you decide anything about agents, calculate whether your reviewers can read what the team produces. The numbers of the example are the chapter's and are fictional; replace them with your own, and measure the first two rows over a few weeks if you do not know them.

| | Example, before agents | Example, with agents | Our team today | Our team, expected |
| --- | --- | --- | --- | --- |
| Pull requests a week | 20 | 45 | | |
| Minutes for a careful review | 25 | 35 | | |
| Review hours needed (the two rows multiplied, divided by 60) | 8.3 | 26.3 | | |
| Review hours available (reviewers times the hours each can give) | 15 | 15 | | |
| Hours left, or missing | 6.7 left | 11.3 missing | | |

If hours are missing, the team has five choices and will probably need more than one: smaller changes, a limit on the work in flight, more verification by checks, more trained reviewers, or less delegation. Watch three numbers each week to see whether the choice works: how long a pull request waits for its first review, how many merge without a review, and how many changes are corrected after the merge.

## What we will do

- Our closest profile: _(name)_
- What constrains us most: _(one sentence, in the team's own words)_
- What we will settle first, and by when: _(one change)_
- The measure from Chapter 1 that will show whether it moved: _(one measure, with today's value)_
- What we will not do until then: _(for example: raise the number of agent tasks in flight)_
