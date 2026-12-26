# Decisions

Architecture and product decisions for this repo, newest first. Add an entry whenever a choice is made that the PRD, SPEC or standards do not already settle. Never edit an old entry; if a decision changes, add a new entry that supersedes it.

## 2026-12-26: a small scaffold, dependencies added with their first use

- Status: accepted
- Context: the site has no transfer features yet.
- Options: add the Stellar SDK, wallet kit and Playwright now; add each with the first code that uses it.
- Decision: add each with its first use. System fonts, no web fonts.
- Reason: every dependency is audit and update work, and there is no user flow to test end to end yet.
- Consequences: the first SDK change adds `@stellar/stellar-sdk`; the demo page adds the wallet kit and a Playwright test.

## 2026-12-17: narrow the project to the escrow leg

- Status: accepted
- Context: a search of the Wave repo list showed quote comparison, SEP-31 orchestration and remittance apps are already built by several projects.
- Options: a full remittance app; only the refundable escrow plus relay, SDK and tracker.
- Decision: the escrow leg only.
- Reason: none of the existing projects ties an on-chain refund guarantee to the anchor's SEP-31 status, and a small piece is easier for other apps to adopt.
- Consequences: no quote, deposit or KYC screens in v1.
