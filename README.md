# Inference Gateway

A local model gateway with a bounded worker pool, a deterministic model adapter and a traceable request timeline. The load replayer uses integer simulation ticks. It runs offline with no model key or infrastructure access.

```sh
npm ci
npm start
npm run load
npm test
```

Requires Node.js 22+ and Git. The server exposes fixture-driven `GET /report` and `GET /health` on `127.0.0.1:4195`. Use `npm run load` to inspect events and metrics in JSON. The two challenges exercise independent parts of the execution flow.

| Component | Responsibilities |
| --- | --- |
| `src/queue/` | Admission, waiting queue, worker slots |
| `src/app/` | Event ordering, scheduling and state transitions |
| `src/adapter/` | Synthetic provider replies, retry policy |
| `src/metrics/` | Latency, outcomes and bounded reporting |
| `src/web/`, `src/load/` | Local request report and reproducible load |

Find the pinned brief at [AceStack AI](https://acestack.ai/repository-interview). Keep results deterministic. Read the synthetic trace before changing the scheduling or metrics logic.

## Challenge · Separate time waiting from model compute

The release report attributes queue delay to the model. An attempt that finishes near a deadline can also be counted as a completed request when the gateway reports expiry. Count successful, cancelled and expired requests from the request lifecycle. Use the appropriate timestamps for wait and compute, including retries. Compare the result for busy and idle workers.
