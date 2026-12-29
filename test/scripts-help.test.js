import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { describe, it } from 'node:test'

for (const script of [
  'scripts/bench-cloud.mjs',
  'scripts/benchmark-tp.mjs',
  'scripts/observe.mjs',
  'scripts/paper-drift.mjs',
]) {
  describe(script, () => {
    it('prints usage and exits 0 for --help without side effects', () => {
      const out = execFileSync(process.execPath, [script, '--help'], { encoding: 'utf8' })
      assert.match(out, /Usage:/)
      assert.match(out, /--help/)
      if (script.endsWith('bench-cloud.mjs')) {
        assert.match(out, /--max-price/)
        assert.match(out, /--max-minutes/)
        assert.match(out, /--yes/)
      }
    })
  })
}
