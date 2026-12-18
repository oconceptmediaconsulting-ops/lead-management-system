# Lead Management System
A fictional B2B CRM demo with lead capture, deterministic scoring, filtering, stage changes and an automation-event adapter.

## Run
```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://localhost:8000
npm test
```
Node.js 20+ for tests. The browser stores demo enquiries locally; Reset demo clears changes.

## Design
Lead scores combine budget (10–40 points), timeframe (5–35) and source (15–25). This is a transparent illustrative rule, not a predictive model. Stages are New, Qualified, Proposal, Won and Lost. Each transition emits a structured `lead.stage.changed` event into a mock asynchronous publisher; no external API, mail or CRM is contacted. The mock interface can be replaced by an authenticated server-side integration.

No real contacts, emails or personal details are required. Do not enter real enquiries. A production system would need authenticated multi-user access, permissions, server-side validation, retention policies and idempotent event delivery.
