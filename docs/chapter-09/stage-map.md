# Worksheet: your stage map

Copy this file into your team's notes and fill it in for one product, not for the whole organization. Fill in one row per stage. Write what you observed, not what a vendor promises.

| Stage | Waste you see today | What an assistant or agent does there | Churn it can add | Evidence that closes the loop | Who decides | Chapter |
| --- | --- | --- | --- | --- | --- | --- |
| Idea and specification | | | | | | 2, 9, 18 |
| Implementation | | | | | | 7, 8 |
| Tests | | | | | | 13 |
| Review | | | | | | 3 |
| CI and release | | | | | | 9, 11 |
| Operations and incidents | | | | | | 9, 13, 14 |

For each row, answer three questions:

1. **Waste:** what does the stage spend time on that nobody would miss? Waiting, rework, handoffs, and writing something a machine could draft from a record count; deciding does not.
2. **Churn:** what extra work does the assistant create downstream? Longer pull requests to review, generated tests that test nothing, notes that need correcting, and alerts that page more people are examples.
3. **Evidence:** what fails, in a way a person can see, when the assistant's output is wrong? If the answer is "a reviewer might notice", the stage is not ready to automate.

Pick the one row where the waste is largest and the evidence already exists. That row is where you start.
