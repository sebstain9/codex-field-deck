export type MissionState = 'running' | 'approval' | 'blocked' | 'ready'
export type WorkerState = 'online' | 'busy' | 'offline'

export type Mission = {
  id: string
  title: string
  branch: string
  worker: string
  state: MissionState
  risk: number
  progress: number
  command: string
  proof: string
  position: { x: number; y: number }
}

export type Worker = {
  id: string
  name: string
  state: WorkerState
  current: string
  latency: string
}

export type AuditEvent = {
  time: string
  text: string
  tone: 'ok' | 'warn' | 'stop' | 'note'
}
