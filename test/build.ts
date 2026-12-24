import { exec } from 'node:child_process'
import { dirname } from 'node:path'
import { promisify } from 'node:util'

const execAsync = promisify(exec)

/**
 * Builds before the suite runs. `runCliProcess` drives `bin/kirbyup.mjs`, which
 * loads `dist` – the seam an in-process run never touches. Building from the
 * source instead is not an option: the HMR runtime arrives through a `?raw`
 * import that only a bundler resolves.
 */
export async function setup(): Promise<void> {
  // Windows runs `npx` only through a shell.
  await execAsync('npx tsdown', { cwd: dirname(import.meta.dirname) })
}
