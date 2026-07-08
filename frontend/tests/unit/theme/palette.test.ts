import { describe, expect, it } from 'vitest'
import { readFileSync } from 'fs'
import { resolve } from 'path'

/**
 * Validates that every palette token declared in `assets/palette.css` is
 * mirrored in the Tailwind 4 `@theme` block in `src/index.css`. This
 * prevents drift between the design source and the runtime theme.
 */
describe('brand palette theme', () => {
  const repoRoot = resolve(process.cwd(), '..')
  const palettePath = resolve(repoRoot, 'assets/palette.css')
  const themePath = resolve(repoRoot, 'frontend/src/index.css')
  const palette = readFileSync(palettePath, 'utf-8')
  const theme = readFileSync(themePath, 'utf-8')

  const paletteTokens = Array.from(palette.matchAll(/--color-([a-z-]+)-(\d+):\s*(#[0-9a-f]+)/gi))

  it('parses palette tokens from assets/palette.css', () => {
    expect(paletteTokens.length).toBeGreaterThan(0)
  })

  it('mirrors every palette token in src/index.css', () => {
    const missing = paletteTokens
      .map((m) => `--color-${m[1]}-${m[2]}`)
      .filter((token) => !theme.includes(token))
    expect(missing).toEqual([])
  })
})
