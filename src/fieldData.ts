import type { AuditEvent, Mission, MissionState, Worker } from './types'

export const initialMissions: Mission[] = [
  {
    id: 'atlas',
    title: 'Patch approval gate',
    branch: 'codex/approval-hash',
    worker: 'north-mac',
    state: 'approval',
    risk: 82,
    progress: 64,
    command: 'Generate immutable action hash before risky commands.',
    proof: 'Risk hash ready. Waiting for human approval.',
    position: { x: 26, y: 24 },
  },
  {
    id: 'beacon',
    title: 'Ship proof panel',
    branch: 'codex/proof-ledger',
    worker: 'mini-station',
    state: 'running',
    risk: 28,
    progress: 42,
    command: 'Add a visible audit trail for finished missions.',
    proof: 'Build check queued.',
    position: { x: 63, y: 18 },
  },
  {
    id: 'cinder',
    title: 'Deploy blocked',
    branch: 'codex/no-deploy',
    worker: 'north-mac',
    state: 'blocked',
    risk: 91,
    progress: 18,
    command: 'Prevent deploy commands unless a second approval exists.',
    proof: 'Blocked by safety rule.',
    position: { x: 47, y: 62 },
  },
  {
    id: 'delta',
    title: 'Queue worker smoke',
    branch: 'codex/worker-smoke',
    worker: 'desk-runner',
    state: 'ready',
    risk: 12,
    progress: 100,
    command: 'Run local queue smoke test with demo data.',
    proof: 'All local checks passed.',
    position: { x: 78, y: 71 },
  },
]

export const workers: Worker[] = [
  { id: 'north-mac', name: 'North Mac', state: 'busy', current: '2 missions', latency: '31 ms' },
  { id: 'mini-station', name: 'Mini Station', state: 'online', current: '1 mission', latency: '44 ms' },
  { id: 'desk-runner', name: 'Desk Runner', state: 'online', current: 'standby', latency: '18 ms' },
  { id: 'lab-shell', name: 'Lab Shell', state: 'offline', current: 'asleep', latency: '--' },
]

export const seedAudit: AuditEvent[] = [
  { time: '09:41', text: 'Run audit opened for codex/approval-hash', tone: 'note' },
  { time: '09:44', text: 'Risk hash generated before shell execution', tone: 'warn' },
  { time: '09:47', text: 'Deploy blocked by policy boundary', tone: 'stop' },
  { time: '09:51', text: 'Local build proof attached to worker-smoke', tone: 'ok' },
]

export const stateLabels: Record<MissionState, string> = {
  approval: 'Approval',
  blocked: 'Blocked',
  ready: 'Ready',
  running: 'Running',
}
