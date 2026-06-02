# Architecture

Field Deck is currently a frontend-only control surface. It models the operator experience before binding to a real worker.

## Surfaces

- Mission map: visual queue of work items and risk state
- Approval dock: one selected mission with risk, command, worker, and proof
- Command composer: local mission creation
- Worker board: station status and filtering
- Run audit: visible evidence trail for operator decisions

## State Model

The demo keeps state in React:

- `missions`: queue and selected work state
- `workers`: static worker station data
- `audit`: newest operator and system events
- `workerFilter`: station board filter

Future worker integration should keep the same boundary:

1. Worker proposes an action.
2. Field Deck displays command, risk, and hash.
3. Human approves or holds the exact action.
4. Worker consumes that approval once.
5. Audit proof remains visible and exportable.

## Non-goals

- no hidden shell execution in the browser
- no frontend service-role keys
- no automatic deploy or git push
- no private transcript upload
- no broad filesystem access
