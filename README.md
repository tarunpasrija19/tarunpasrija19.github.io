# Security projects

[Tarun Pasrija · Portfolio](https://tarunpasrija19.github.io/) · [Security labs](https://tarunpasrija19.github.io/#security-labs) · [Intelligence work](https://tarunpasrija19.github.io/#intelligence-work)

## Selected work

| Project | Question | Evidence |
|---|---|---|
| [Identity threat detection and incident response](https://github.com/tarunpasrija19/threat-detection) | Which sign-in and privilege changes warrant investigation? | [Six investigation runbooks](https://github.com/tarunpasrija19/threat-detection/blob/main/RUNBOOKS.md) and a reversible offline replay |
| [Cloud identity federation and Zero Trust](https://github.com/tarunpasrija19/multi-cloud-zero-trust) | Can an analyst read audit logs without making administrative changes? | [15 access decisions](https://github.com/tarunpasrija19/multi-cloud-zero-trust/blob/main/audit.jsonl) across Entra ID, AWS and Google Cloud |
| [Gulf security and business continuity](https://github.com/tarunpasrija19/gulf-travel-risk) | When should a travel desk reconsider a connection? | [12 graded references](https://github.com/tarunpasrija19/gulf-travel-risk/blob/main/sources.md) and three 90-day scenarios |

[Chronological project index](https://tarunpasrija19.github.io/#timeline) · [One-page résumé](https://tarunpasrija19.github.io/Tarun_Pasrija_Security_Analyst_Public.pdf)

## Additional work

- [Credential exposure research](https://github.com/tarunpasrija19/credential-exposure-osint) — Check the origins of six synthetic reports before choosing a response.
- [Enterprise project delivery](https://github.com/tarunpasrija19/enterprise-project-delivery) — Trace a shared approval across a fictional milestone tracker.

- [Identity governance and privileged access](https://github.com/tarunpasrija19/identity-governance-pam) — Follow a finance role change through access removal, conflict review and reassignment.
- [Web application vulnerability assessment](https://github.com/tarunpasrija19/web-app-security-review) — Compare a demo store remediation report with nine component tests.
- [Dubai transit brief and early warning](https://github.com/tarunpasrija19/gulf-travel-risk/blob/main/transit-brief.md) — Review five escalation decisions for a fictional India–Dubai–US trip.
- [Identity exposure and AI-assisted impersonation](https://github.com/tarunpasrija19/identity-impersonation-risk) — Distinguish a disputed request from confirmed account misuse across six cases.

## Reproduce the examples

Each of the eight project repositories includes a README and tests. From the relevant repository root, run `python -m unittest discover -v` with Python 3.10 or newer. The two Gulf samples share a repository.

The December 2026 public examples use synthetic data. The checks exercise local logic. Live provider integrations, Sentinel query execution and historical incidents are outside their scope.
