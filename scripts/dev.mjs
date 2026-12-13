// Starts Vite, unless this project's dev server is already running.
// With extra arguments (e.g. `npm run dev -- --bypass-lock`) Vite is started directly.
import { readdirSync, readFileSync } from 'node:fs'

const lockDir = new URL('../node_modules/.vite/lock/', import.meta.url)

/** Vite writes one JSON lock file per running process. */
function readLocks() {
  try {
    return readdirSync(lockDir)
      .filter((file) => file.endsWith('.json'))
      .flatMap((file) => {
        try {
          return [JSON.parse(readFileSync(new URL(file, lockDir), 'utf8'))]
        } catch {
          return []
        }
      })
  } catch {
    return []
  }
}

/** Lock files can outlive a crashed server, so check that it really responds. */
async function isResponding(url) {
  try {
    const response = await fetch(new URL('@vite/client', url), {
      signal: AbortSignal.timeout(3000),
    })
    await response.body?.cancel()
    return response.ok
  } catch {
    return false
  }
}

async function findRunningServer() {
  for (const { command, mode, pid, urls } of readLocks()) {
    const url = urls?.local?.[0]
    if (command === 'dev' && mode === 'development' && url && (await isResponding(url))) {
      return { url, pid }
    }
  }
}

const running = process.argv.length > 2 ? undefined : await findRunningServer()

if (running) {
  console.log(`\n  Already running at ${running.url} (PID ${running.pid})\n`)
} else {
  await import('../node_modules/vite/bin/vite.js')
}
