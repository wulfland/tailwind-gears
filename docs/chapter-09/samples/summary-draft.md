# Incident summary: catalog search answered with errors

Constructed draft for the Chapter 9 exercise. It contains deliberate mistakes.

- 17:43 UTC: Candidate A, the case-insensitive search, was released.
- 17:45 UTC: The probe reported the first failure. Searches containing a parenthesis answered with status 500.
- The change was rolled back after the cause was found.
- 17:44:31 UTC: The probe passed again.

Impact: searches with special characters failed for about 3 minutes. Other searches and the health check were not affected.
