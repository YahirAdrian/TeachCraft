#!/usr/bin/env node
/**
 * Sync the top-level `assets/` folder into the Vite-bundleable
 * `frontend/src/assets/` and the backend mirror at `backend/assets/`.
 *
 * Usage: node scripts/sync-assets.mjs
 *
 * Designers drop new files into `assets/`; running this script (or the
 * equivalent `cp -R assets/. frontend/src/assets/ && cp -R assets/. backend/assets/`)
 * keeps the two mirrors in sync. The build does not fail when individual
 * files are missing, but the mirrors should be refreshed whenever a new
 * asset is added.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const repoRoot = resolve(__dirname, '../..')
const source = resolve(repoRoot, 'assets')
const targets = [
  resolve(repoRoot, 'frontend/src/assets'),
  resolve(repoRoot, 'backend/assets'),
]

if (!existsSync(source)) {
  console.error(`[sync-assets] Source not found: ${source}`)
  process.exit(1)
}

for (const target of targets) {
  mkdirSync(dirname(target), { recursive: true })
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true })
  }
  cpSync(source, target, { recursive: true })
  console.log(`[sync-assets] Mirrored ${source} -> ${target}`)
}
