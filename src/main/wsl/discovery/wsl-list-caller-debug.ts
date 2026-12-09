// DROP BEFORE MERGE: QA trace of which reader spawns `wsl --list --running` (STA focus lists).
const SHOWN_FRAMES = 20

/** With ORCA_DEBUG_WSL_LIST_CALLER=1, logs the caller of each real running-list spawn. */
export function logWslRunningListCaller<T>(spawn: () => T): T {
  if (process.env.ORCA_DEBUG_WSL_LIST_CALLER !== '1') {
    return spawn()
  }
  const limit = Error.stackTraceLimit
  Error.stackTraceLimit = SHOWN_FRAMES + 2
  const stack = new Error('wsl --list --running').stack ?? ''
  Error.stackTraceLimit = limit
  const frames = stack
    .split('\n')
    .slice(2)
    .map((frame) => frame.trim())
  console.warn(`[wsl-list-caller] ${new Date().toISOString()}\n  ${frames.join('\n  ')}`)
  return spawn()
}
