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

## Challenge · Bound the waiting queue and recover worker capacity

The gateway accepts work past its configured capacity and only cancels waiting requests. Preserve the active worker limit and enforce backpressure on waiting jobs. Cancellation of an active request should stop its simulated effect and release capacity for other admitted work. Verify behavior after a provider error, a retry, and a deadline. Keep request outcomes observable and terminal exactly once.
