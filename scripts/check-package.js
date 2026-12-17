import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const { name, version } = pkg
assert.match(version, /^\d+\.\d+\.\d+$/)
if (process.env.GITHUB_REF_TYPE === 'tag') {
  assert.equal(process.env.GITHUB_REF_NAME, 'v' + version, 'Release tag must match package.json')
}

for (const file of ['README.md', 'README.en.md']) {
  const text = readFileSync(file, 'utf8')
  assert.ok(text.includes('github:tinb/' + name))
  for (const [, path] of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (!path.startsWith('https://') && !path.startsWith('#')) assert.ok(existsSync(path), 'Missing link in ' + file + ' — ' + path)
  }
}

// Keep an independent allowlist so broadening package.json cannot ship local screenshots.
const expected = [
  'LICENSE', 'README.md', 'README.en.md', 'THIRD_PARTY_NOTICES.md',
  'client.js', 'cordis.patch.yml', 'docs/DETAIL.md', 'docs/DETAIL.zh.md',
  'docs/preview.svg', 'icon.svg', 'index.js', 'locale/en.json', 'locale/zh.json', 'package.json',
].sort()
const dir = join('release', version)
mkdirSync(dir, { recursive: true })
const filename = name + '-' + version + '.tgz'
const archive = join(dir, filename)
execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--ignore-scripts', '--silent', '--pack-destination', dir], { stdio: 'inherit' })
const contents = execFileSync('tar', ['-tf', archive], { encoding: 'utf8' }).trim().split(/\r?\n/)
assert.deepEqual(contents.sort(), expected.map(path => 'package/' + path))
for (const file of expected) {
  const data = execFileSync('tar', ['-xOf', archive, 'package/' + file])
  assert.ok(data.equals(readFileSync(file)), 'Packaged file differs — ' + file)
}
const digest = createHash('sha256').update(readFileSync(archive)).digest('hex')
writeFileSync(archive + '.sha256', digest + '  ' + filename + '\n')
console.log('Verified', expected.length, 'files in', archive, 'SHA-256', digest)
