import {
  Activity,
  Ban,
  Check,
  CircleDashed,
  Clock3,
  Command,
  GitBranch,
  Hand,
  History,
  KeyRound,
  Laptop,
  Map,
  Play,
  Radio,
  ShieldCheck,
  Square,
  Terminal,
  Timer,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import './App.css'
import { initialMissions, seedAudit, stateLabels, workers } from './fieldData'
import { nowStamp, slugifyBranch } from './fieldUtils'
import type { AuditEvent, Mission, MissionState, WorkerState } from './types'

function App() {
  const [missions, setMissions] = useState(initialMissions)
  const [selectedId, setSelectedId] = useState(initialMissions[0].id)
  const [audit, setAudit] = useState(seedAudit)
  const [commandText, setCommandText] = useState('Start mission: verify the approval dock and ship proof.')
  const [workerFilter, setWorkerFilter] = useState<'all' | WorkerState>('all')

  const selectedMission = missions.find((mission) => mission.id === selectedId) ?? missions[0]
  const visibleWorkers = workers.filter((worker) => workerFilter === 'all' || worker.state === workerFilter)
  const queueStats = useMemo(
    () => ({
      approvals: missions.filter((mission) => mission.state === 'approval').length,
      blocked: missions.filter((mission) => mission.state === 'blocked').length,
      running: missions.filter((mission) => mission.state === 'running').length,
      ready: missions.filter((mission) => mission.state === 'ready').length,
    }),
    [missions],
  )

  function log(text: string, tone: AuditEvent['tone'] = 'note') {
    setAudit((events) => [{ time: nowStamp(), text, tone }, ...events].slice(0, 8))
  }

  function updateMission(id: string, state: MissionState, proof: string) {
    setMissions((current) =>
      current.map((mission) =>
        mission.id === id
          ? {
              ...mission,
              state,
              proof,
              progress: state === 'ready' ? 100 : mission.progress,
            }
          : mission,
      ),
    )
  }

  function approveMission() {
    updateMission(selectedMission.id, 'running', 'Approval consumed once. Worker resumed.')
    log(`Approve consumed for ${selectedMission.branch}`, 'ok')
  }

  function holdMission() {
    updateMission(selectedMission.id, 'blocked', 'Held by human reviewer.')
    log(`Hold placed on ${selectedMission.branch}`, 'stop')
  }

  function startMission() {
    const clean = commandText.trim()
    if (!clean) return

    const nextMission: Mission = {
      id: `field-${Date.now()}`,
      title: clean.replace(/^Start mission:\s*/i, '').slice(0, 28) || 'New field mission',
      branch: `codex/${slugifyBranch(clean)}`,
      worker: 'desk-runner',
      state: 'running',
      risk: 24,
      progress: 9,
      command: clean,
      proof: 'Mission started in local-only mode.',
      position: { x: 38 + (missions.length % 3) * 15, y: 38 + (missions.length % 2) * 22 },
    }
    setMissions((current) => [nextMission, ...current])
    setSelectedId(nextMission.id)
    setCommandText('')
    log(`Start mission queued on ${nextMission.branch}`, 'ok')
  }

  return (
    <main className="field-deck">
      <aside className="rail" aria-label="Primary">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <Radio size={18} />
        </div>
        <nav className="rail-nav">
          <button className="active" aria-label="Missions">
            <Map size={20} />
          </button>
          <button aria-label="Approvals">
            <ShieldCheck size={20} />
          </button>
          <button aria-label="Workers">
            <Laptop size={20} />
          </button>
          <button aria-label="History">
            <History size={20} />
          </button>
        </nav>
        <button className="rail-action" aria-label="Command">
          <Command size={20} />
        </button>
      </aside>

      <section className="deck-shell">
        <header className="topbar">
          <div>
            <p className="micro">Local only</p>
            <h1>Field Deck</h1>
          </div>
          <div className="topbar-actions">
            <span className="signal">
              <Wifi size={16} />
              {workers.filter((worker) => worker.state !== 'offline').length} workers
            </span>
            <button className="icon-button" aria-label="Run audit" onClick={() => log('Run audit refreshed', 'note')}>
              <Activity size={19} />
            </button>
          </div>
        </header>

        <section className="stat-strip" aria-label="Queue">
          <Metric label="Queue" value={missions.length} tone="ink" />
          <Metric label="Approvals" value={queueStats.approvals} tone="amber" />
          <Metric label="Deploy blocked" value={queueStats.blocked} tone="red" />
          <Metric label="Ship proof" value={queueStats.ready} tone="green" />
        </section>

        <section className="workspace">
          <section className="map-panel" aria-label="Mission map">
            <div className="section-title">
              <div>
                <p className="micro">Missions</p>
                <h2>Live mission map</h2>
              </div>
              <span className="map-key">
                <CircleDashed size={16} />
                Risk hash
              </span>
            </div>
            <div className="mission-map">
              <svg className="contours" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M5 22 C22 2 39 16 53 10 C70 4 87 10 96 22" />
                <path d="M3 54 C20 42 33 58 49 48 C65 38 81 47 96 40" />
                <path d="M8 82 C25 70 41 86 58 74 C74 62 84 76 97 64" />
                <path d="M30 8 C24 26 35 40 28 57 C21 74 36 83 31 98" />
                <path d="M68 3 C62 22 75 34 70 51 C65 68 75 80 72 99" />
              </svg>
              {missions.map((mission) => (
                <button
                  key={mission.id}
                  className={`map-node ${mission.state} ${mission.id === selectedMission.id ? 'selected' : ''}`}
                  style={{ left: `${mission.position.x}%`, top: `${mission.position.y}%` }}
                  onClick={() => setSelectedId(mission.id)}
                >
                  <span className="node-pin" />
                  <span className="node-label">{mission.title}</span>
                </button>
              ))}
            </div>
          </section>

          <aside className="approval-dock" aria-label="Approvals">
            <div className="section-title compact">
              <div>
                <p className="micro">Approvals</p>
                <h2>{selectedMission.title}</h2>
              </div>
              <StatusPill state={selectedMission.state} />
            </div>
            <div className="branch-line">
              <GitBranch size={16} />
              <span>{selectedMission.branch}</span>
            </div>
            <div className="mission-meta">
              <span>
                <Laptop size={15} />
                {selectedMission.worker}
              </span>
              <span>
                <Square size={15} />
                {selectedMission.progress}% proof
              </span>
            </div>
            <div className="risk-gauge">
              <span>Risk hash</span>
              <strong>{selectedMission.risk}</strong>
              <div>
                <i style={{ width: `${selectedMission.risk}%` }} />
              </div>
            </div>
            <p className="command-copy">{selectedMission.command}</p>
            <p className="proof-copy">{selectedMission.proof}</p>
            <div className="dock-actions">
              <button className="approve" onClick={approveMission}>
                <Check size={18} />
                Approve
              </button>
              <button className="hold" onClick={holdMission}>
                <Hand size={18} />
                Hold
              </button>
            </div>
          </aside>
        </section>

        <section className="lower-grid">
          <section className="command-panel" aria-label="Command composer">
            <div className="section-title">
              <div>
                <p className="micro">Command</p>
                <h2>Start mission</h2>
              </div>
              <Terminal size={20} />
            </div>
            <textarea
              value={commandText}
              onChange={(event) => setCommandText(event.target.value)}
              aria-label="Mission command"
            />
            <button className="start-button" onClick={startMission}>
              <Play size={18} />
              Start mission
            </button>
          </section>

          <section className="worker-panel" aria-label="Workers">
            <div className="section-title">
              <div>
                <p className="micro">Workers</p>
                <h2>Station board</h2>
              </div>
              <div className="filter-row" role="group" aria-label="Worker filter">
                {(['all', 'online', 'busy', 'offline'] as const).map((filter) => (
                  <button
                    key={filter}
                    className={filter === workerFilter ? 'active' : ''}
                    onClick={() => setWorkerFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
            <div className="worker-list">
              {visibleWorkers.map((worker) => (
                <article key={worker.id} className={`worker-row ${worker.state}`}>
                  {worker.state === 'offline' ? <WifiOff size={18} /> : <Wifi size={18} />}
                  <div>
                    <strong>{worker.name}</strong>
                    <span>{worker.current}</span>
                  </div>
                  <small>{worker.latency}</small>
                </article>
              ))}
            </div>
          </section>

          <section className="audit-panel" aria-label="Run audit">
            <div className="section-title">
              <div>
                <p className="micro">Run audit</p>
                <h2>Terminal timeline</h2>
              </div>
              <Timer size={20} />
            </div>
            <ol className="audit-list">
              {audit.map((event, index) => (
                <li key={`${event.time}-${event.text}-${index}`} className={event.tone}>
                  <time>{event.time}</time>
                  <span>{event.text}</span>
                </li>
              ))}
            </ol>
          </section>
        </section>
      </section>
    </main>
  )
}

function Metric({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <article className={`metric ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  )
}

function StatusPill({ state }: { state: MissionState }) {
  const Icon = state === 'blocked' ? Ban : state === 'ready' ? ShieldCheck : state === 'running' ? Clock3 : KeyRound

  return (
    <span className={`status-pill ${state}`}>
      <Icon size={15} />
      {stateLabels[state]}
    </span>
  )
}

export default App
