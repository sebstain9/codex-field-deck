import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const files = execSync('git ls-files', { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .filter((file) => !file.startsWith('docs/screenshots/'))
  .filter((file) => file !== 'scripts/public-scan.mjs')

const patterns = [
  { name: 'apollo-home-path', regex: /\/Users\/apollo/ },
  { name: 'codex-private-run-state', regex: /\.codex-autonomy/ },
  { name: 'openai-api-key', regex: /sk-[A-Za-z0-9_-]{20,}/ },
  { name: 'explicit-openai-env', regex: /OPENAI_API_KEY\s*=/ },
  { name: 'supabase-service-role', regex: /SUPABASE_SERVICE_ROLE_KEY\s*=/ },
  { name: 'auth-json', regex: /auth\.json/ },
  { name: 'private-key-block', regex: /BEGIN (RSA|OPENSSH|PRIVATE) KEY/ },
]

const findings = []

for (const file of files) {
  const text = readFileSync(file, 'utf8')
  for (const pattern of patterns) {
    if (file === '.gitignore' && pattern.name === 'codex-private-run-state') continue
    if (pattern.regex.test(text)) {
      findings.push(`${file}: ${pattern.name}`)
    }
  }
}

if (findings.length) {
  console.error('Public scan failed:')
  for (const finding of findings) console.error(`- ${finding}`)
  process.exit(1)
}

console.log(`Public scan passed for ${files.length} tracked text files.`)
