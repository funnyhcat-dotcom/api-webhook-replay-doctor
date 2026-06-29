#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditWebhookReplayDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-webhook-replay-doctor

Audit webhook replay docs for retention windows, cursor/time-range selection, event filtering, idempotency, ordering, signatures, retry vs replay, DLQ handling, safety controls, API examples, observability, permissions, communication, and ownership.

Usage:\n  api-webhook-replay-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditWebhookReplayDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-webhook-replay-doctor: ${e.message}`);process.exit(2)}
