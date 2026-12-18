# Incident summary: catalog search unavailable

Constructed draft for the Chapter 9 exercise. Its times are right. Several of its other sentences are not supported by the logs.

- 17:43:29 UTC: Candidate A, the case-insensitive search, was released.
- 17:43:31 UTC: The probe reported the first failure, and the on-call engineer was alerted.
- 17:44:29 UTC: The change was rolled back.
- 17:44:31 UTC: The probe passed again, and all customers could search again.

Impact: the catalog search was unavailable for 1 minute. About 40 customers were affected, and roughly 2 percent of all searches failed.

Cause: the search library does not validate its input.
