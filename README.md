# api-webhook-replay-doctor

A zero-dependency CLI that audits webhook replay documentation before customers duplicate events, miss deliveries, or melt endpoints with unsafe backfills.

It checks retention, cursor/time-range selection, filtering, idempotency, ordering, signatures, retry vs replay, dead-letter queues, rate-limit safety controls, API examples, replay status, observability, permissions, customer communication, and ownership.

## Quick start

```bash
npx api-webhook-replay-doctor docs/webhook-replay.md
```

## Checks

- replay scope for missed events, failed deliveries, redelivery, and backfill
- retention window and expiry behavior
- cursor, since/until timestamps, created_after, and safe range selectors
- event type, endpoint, subscription, account/tenant, resource, status filters
- idempotency, duplicate delivery risk, event IDs, delivery IDs, replay IDs
- ordering guarantees and out-of-order behavior
- signature/HMAC/timestamp behavior for replayed events
- automatic retry vs manual replay
- DLQ/dead-letter failure reasons and poison events
- rate limits, throttling, batch size, dry-run preview, confirmation, quotas
- API examples for replay jobs
- queued/running/completed/failed status, logs, traces, dashboard
- permissions, roles, approvals, actor/timestamp audit trail
- notifications and operator warnings
- platform/DX/support/SRE ownership

## CI

```bash
api-webhook-replay-doctor docs/webhook-replay.md --min-score 85
```

## License

MIT
