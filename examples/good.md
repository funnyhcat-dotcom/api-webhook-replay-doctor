# Webhook Replay Runbook

## Scope and Retention
Webhook replay covers missed events, failed deliveries, endpoint delivery history, redelivery, resend, and backfill for a subscription endpoint. Delivery history retention is 30 days; events expire after the retention window and cannot be replayed after expiry.

## Selecting Events
Operators can select events by cursor, `starting_after`, `since`, `until`, `from`, `to`, timestamp, `created_after`, event type, endpoint, subscription, account, tenant, resource, and delivery status.

## Idempotency, Ordering, Signatures
Consumers must be idempotent. Replayed events can create duplicate deliveries, so clients should dedupe by event id, delivery id, replay id, or idempotency key. Ordering is best effort; replay batches may arrive out of order except same endpoint sequence ordering within a small batch. Replayed events are re-signed with the current signing secret and webhook-signature HMAC timestamp; docs explain original timestamp and tolerance.

## Retry vs Replay and DLQ
Automatic retry uses exponential backoff and attempts failed deliveries for 72 hours. Manual replay is operator initiated. Dead letter / DLQ entries include failed delivery, failure reason, exhausted attempt count, poison event marker, and undelivered status.

## Safety Controls
Replay is rate limited and throttled by batch size, limit, quota, and concurrency. The UI requires dry run preview, confirmation, warning text, and optional approval before enqueueing large jobs.

```json
{
  "endpointId": "we_123",
  "since": "2026-06-01T00:00:00Z",
  "until": "2026-06-02T00:00:00Z",
  "eventTypes": ["invoice.paid"],
  "cursor": "evt_456",
  "idempotencyKey": "replay_2026_06_29"
}
```

## Observability, Permissions, Communication
Replay status values are queued, running, completed, failed, and canceled. The dashboard shows progress count, success count, failure count, logs, traces, audit trail, actor, timestamp, role, permission, admin approval, and who can replay. Notify support and customer operators by email or notification center before high-volume replay.

## Ownership
Owner: Platform Webhooks team with Developer Experience, Support, and SRE review quarterly.
