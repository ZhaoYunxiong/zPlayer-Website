import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const vitepressBin = path.join(root, 'node_modules', 'vitepress', 'bin', 'vitepress.js')

const child = spawn(
  process.execPath,
  [vitepressBin, 'dev', 'docs', ...process.argv.slice(2)],
  {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'development'
    }
  }
)

child.on('exit', code => {
  process.exitCode = code ?? 1
})
