import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { apply, name } from '../index.js'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const noop = () => {}
function mount() {
  const events = new EventTarget()
  const motion = Object.assign(new EventTarget(), { matches: false })
  const frames = new Map()
  let id = 0, cleanup, observer, registered, tokens
  const ctx = { drawImage: noop, setTransform: noop, clearRect: noop, fillText: noop }
  const canvas = () => ({ style: {}, getContext: () => ctx })
  const el = { ...canvas(), classList: { toggle: noop } }
  const sidebar = { isConnected: true }
  const document = Object.assign(events, {
    body: {}, documentElement: { clientHeight: 800 }, createElement: canvas,
    querySelector: s => s.includes('aria-selected') ? document.selected : sidebar,
  })
  const window = Object.assign(new EventTarget(), {
    __ModuleLoader__: { load: module => { registered = module } },
    matchMedia: () => motion,
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
    requestAnimationFrame(fn) { frames.set(++id, fn); return id },
    cancelAnimationFrame: key => frames.delete(key),
    setInterval: noop, clearInterval: noop,
  })
  class MutationObserver {
    constructor(fn) { this.fn = fn }
    observe() { observer = this.fn }
    disconnect() { observer = null }
  }
  const react = {
    useRef: () => ({ current: el }), useEffect(fn) { cleanup = fn() },
    createElement: noop,
  }
  // Expose private components only inside this test context.
  vm.runInNewContext(source.replace('name: SOURCE,', 'name: SOURCE, ConversationPointer, YorhaAscii, FRAME_CSS,'), {
    window, document, MutationObserver, performance,
  })
  assert.equal(registered.id, name)
  const plugin = registered.factory(() => react)
  plugin.apply({
    effect(fn, label) { if (label.includes('alias-token')) fn() },
    theme: { overrideTokens(_, layer) { tokens = layer } }, slots: { inject: noop },
  })
  return { plugin, tokens, el, motion, frames, document, cleanup: () => cleanup(),
    selectionChanged() {
      observer()
      for (const [key, fn] of frames) { frames.delete(key); fn() }
    },
  }
}

test('host and client agree and every alias has both schemes', () => {
  const { plugin, tokens } = mount()
  assert.equal(plugin.name, name)
  assert.ok(Object.keys(tokens).length > 150)
  for (const token of Object.values(tokens)) assert.ok(token.light && token.dark)
})

test('square corners include the inner switch thumb and avatar image', () => {
  const { FRAME_CSS } = mount().plugin
  const rules = FRAME_CSS.split('}').filter(rule => rule.includes('border-radius:0!important'))
  for (const selector of ['button[role="switch"] > span:only-child', '[data-avatar-status] > img']) {
    assert.ok(rules.some(rule => rule.includes('body.nier-theme ' + selector)), selector)
  }
  assert.ok(!FRAME_CSS.includes('*,*::before,*::after{border-radius:0'))
})

test('startup backgrounds expire with the splash', () => {
  const table = []
  apply({ on: (_, inject) => inject(table) })
  const css = table[0].text
  assert.match(css, /html:has\(body\[data-ds-dark-theme\] \[data-dsh-boot\]\)/)
  assert.doesNotMatch(css, /html,body\{|body\[data-ds-dark-theme\] html/)
})

test('keyboard navigation moves the pointer even if the old row remains mounted', () => {
  const t = mount()
  const row = top => ({ isConnected: true, getBoundingClientRect: () => ({ top, left: 40, width: 100, height: 22 }) })
  t.document.selected = row(50)
  t.plugin.ConversationPointer()
  assert.match(t.el.style.transform, /,53px,/)
  t.document.selected = row(150)
  t.selectionChanged()
  assert.match(t.el.style.transform, /,153px,/)
  t.document.selected = null
  t.selectionChanged()
  assert.equal(t.el.style.opacity, '0')
  t.cleanup()
})

test('ASCII motion stops, resumes and detaches on unmount', () => {
  const t = mount()
  t.plugin.YorhaAscii()
  assert.equal(t.frames.size, 1)
  for (const matches of [true, false, true]) {
    t.motion.matches = matches
    t.motion.dispatchEvent(new Event('change'))
    assert.equal(t.frames.size, matches ? 0 : 1)
  }
  t.cleanup()
  t.motion.matches = false
  t.motion.dispatchEvent(new Event('change'))
  assert.equal(t.frames.size, 0)
})

test('package documents MIT code coverage and artwork exclusions', () => {
  const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.license, 'MIT')
  assert.ok(pkg.files.includes('LICENSE'))
  assert.ok(pkg.files.includes('THIRD_PARTY_NOTICES.md'))
  assert.match(read('LICENSE'), /^MIT License\s+Copyright \(c\) \d{4} dsh-theme-nier contributors/)
  const notices = read('THIRD_PARTY_NOTICES.md')
  assert.ok(notices.includes('[MIT License](LICENSE)'))
  assert.ok(notices.includes('DSH running-status adapter'))
  assert.ok(notices.includes('excludes the six ASCII designs'))
  assert.ok(notices.includes('https://nier.fandom.com/wiki/NieR_Wiki'))
})

test('package includes notices and only the plugin detail assets', () => {
  const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.name, 'dsh-theme-nier')
  assert.equal(pkg.name, name)
  assert.ok(read('cordis.patch.yml').includes("'" + name + "'"))
  assert.ok(pkg.files.includes('THIRD_PARTY_NOTICES.md'))
  assert.deepEqual(pkg.files.filter(f => f.startsWith('docs')), [
    'docs/DETAIL.md', 'docs/DETAIL.zh.md', 'docs/preview.svg',
  ])
  for (const lang of ['en', 'zh']) {
    const { meta } = JSON.parse(read('locale/' + lang + '.json'))
    assert.ok(pkg.files.includes(meta.detail))
    assert.match(read(meta.detail).trim(), /^!\[.+\]\(preview\.svg\)$/)
  }
})
