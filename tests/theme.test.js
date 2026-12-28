import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { apply, name } from '../index.js'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const noop = () => {}
function mount(clock = performance) {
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
    setInterval(fn) { frames.set(++id, fn); return id }, clearInterval: key => frames.delete(key),
  })
  class MutationObserver {
    constructor(fn) { this.fn = fn }
    observe() { observer = this.fn }
    disconnect() { observer = null }
  }
  const react = {
    useState: init => [typeof init === 'function' ? init() : init, noop],
    useRef: () => ({ current: el }), useEffect(fn) { cleanup = fn() },
    createElement: (tag, props, ...children) => ({ tag, props, children }),
  }
  // Expose private components only inside this test context.
  vm.runInNewContext(source.replace('name: SOURCE,', 'name: SOURCE, ConversationPointer, YorhaAscii, FRAME_CSS, toAscii, readArt, drawCubes, sliceTurn, workSpin, activityTimeline, cubeMotion, createActivityIndicator, createPicker, ArtPreview, Flower, createFlowerRenderer,'), {
    window, document, Event, MutationObserver, performance: clock,
  })
  assert.equal(registered.id, name)
  const plugin = registered.factory(() => react)
  const slots = new Map()
  plugin.apply({
    effect(fn, label) { if (label.includes('alias-token')) fn() },
    theme: { overrideTokens(_, layer) { tokens = layer } }, slots: { inject: (_, f) => f(), register: (opts, render) => slots.set(opts.name, { ...opts, render }) },
  })
  return { plugin, window, slots, tokens, el, motion, frames, document, cleanup: () => cleanup(),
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
  t.plugin.YorhaAscii({ images: [Array(30).fill('@'.repeat(60))] })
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
  assert.ok(notices.includes('procedural flower'))
  assert.doesNotMatch(source, /ASCII_(EMBLEM|LUNAR_TEAR|POD_042|MAMA|WATCHER_CREST|EMIL|PLAYLIST)/)
})

test('settings slots match and the default flower respects reduced motion', () => {
  const { plugin, slots, frames, motion, document, cleanup } = mount()
  assert.equal(slots.get('settings.section').id, slots.get('settings.section.icon').id)
  assert.equal(slots.get('settings.section').label(), 'NieR')
  assert.equal(plugin.readArt().rain, false)
  assert.equal(plugin.Flower().tag, 'pre')
  assert.equal(frames.size, 1)
  document.hidden = true
  document.dispatchEvent(new Event('visibilitychange'))
  assert.equal(frames.size, 0)
  document.hidden = false
  document.dispatchEvent(new Event('visibilitychange'))
  assert.equal(frames.size, 1)
  motion.matches = true
  motion.dispatchEvent(new Event('change'))
  assert.equal(frames.size, 0)
  cleanup()
  motion.matches = false
  motion.dispatchEvent(new Event('change'))
  assert.equal(frames.size, 0)
})

test('ASCII flower rotates about a stem tilted 30 degrees counterclockwise and loops seamlessly', () => {
  const render = mount().plugin.createFlowerRenderer()
  const front = render(0)
  assert.equal(render(2 * Math.PI), front)
  assert.notEqual(render(Math.PI), front)
  for (let i = 0; i < 24; i++) {
    const grid = render(i * Math.PI / 12).split('\n')
    assert.equal(grid.length, 52)
    assert.ok(grid.every(row => row.length === 90 && /^[ -~]+$/.test(row)))
    // Petals can hide the calyx. Measure the exposed, curved stem separately.
    const stem = grid.map(row => row.lastIndexOf('\\'))
    assert.ok(stem.slice(37, 43).every(x => x >= 0))
    assert.ok(stem.slice(43).every(x => x === -1))
    assert.ok(stem[42] - stem[37] >= 7)
    assert.equal(grid[42].split('\\').length - 1, 1)
    for (let y = 29; y <= 42; y++) {
      if (stem[y] < 0) continue
      const offset = (y + .5 - 28) / Math.cos(Math.PI / 6)
      const axis = 48.5 + offset
      assert.ok(Math.abs(stem[y] - axis) < 5)
    }
    assert.ok(grid.every(row => !row[0].trim() && !row.at(-1).trim()))
  }
})

test('image conversion centers art, respects alpha and inverts light backgrounds', () => {
  const { plugin } = mount()
  const black = [0,0,0,255], white = [255,255,255,255], clear = [0,0,0,0]
  for (const [bg, fg] of [[white,black],[black,white],[clear,white],[clear,black]]) {
    const pixels = Array(9).fill(bg)
    pixels[4] = fg
    const rows = plugin.toAscii(pixels.flat(), 3, 3)
    assert.equal(rows.length, 30)
    assert.ok(rows.every(row => row.length === 60))
    assert.equal(rows.join('').trim().length, 1)
    assert.notEqual(rows[14][29], ' ')
  }
})

test('only valid nonempty local grids activate rain', () => {
  const { plugin, window } = mount()
  const rows = Array(30).fill('@'.repeat(60))
  for (const value of [null, [], rows.slice(1), Array(30).fill(' '.repeat(60)), Array(30).fill('!'.repeat(60)), rows]) {
    window.localStorage = { getItem: () => JSON.stringify({ rain: true, rows: value }) }
    assert.equal(plugin.readArt().rain, value === rows)
  }
  window.localStorage.getItem = () => '{'
  assert.equal(plugin.readArt().rain, false)
  window.localStorage.getItem = () => { throw Error('blocked') }
  assert.equal(plugin.readArt().rain, false)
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

test('legacy art and timer preferences survive loading with safe defaults', () => {
  const { window, plugin } = mount()
  const grid = Array(30).fill('#'.repeat(60))
  let state = { rows: grid, rain: true }
  window.localStorage = { getItem: () => JSON.stringify(state) }
  const old = plugin.readArt()
  assert.equal(old.images.length, 1)
  assert.equal(old.images[0][0], grid[0])
  assert.equal(old.interval, 60)
  assert.equal(old.rotation, 60)
  state = { images: [grid, null, grid], rotation: 12, interval: 90, rain: true }
  assert.equal(plugin.readArt().images.length, 2)
  assert.equal(plugin.readArt().rotation, 12)
  assert.equal(plugin.readArt().interval, 90)
  state = { images: [], interval: -1, rotation: 0, rain: true }
  assert.equal(plugin.readArt().rain, false)
  assert.equal(plugin.readArt().interval, 60)
  assert.equal(plugin.readArt().rotation, 60)
})

test('random rotation excludes the current grid and favors older grids', () => {
  const { createPicker } = mount().plugin
  const single = createPicker(1)
  assert.equal(single(), 0)
  const pair = createPicker(2)
  assert.deepEqual([pair(), pair(), pair()], [1, 0, 1])
  const next = createPicker(3)
  assert.equal(next(() => 0), 1)
  // Weights are now [1, 0, 2], so a draw of .4 lands on the oldest image.
  assert.equal(next(() => .4), 2)
  assert.equal(next(() => .999), 1)
})

test('preview glyph centers span a square independent of font width', () => {
  const { plugin, el } = mount()
  const points = []
  el.getContext().fillText = (_, x, y) => points.push([x, y])
  const canvas = plugin.ArtPreview({ rows: Array(30).fill('@'.repeat(60)) })
  assert.equal(canvas.props.width, canvas.props.height)
  assert.equal(points.length, 1800)
  assert.equal((points[1][0] - points[0][0]) * 60, (points[60][1] - points[0][1]) * 30)
})

test('flower uses seconds per turn and defaults to one minute', () => {
  for (const rotation of [undefined, 12]) {
    let time = 0
    const t = mount({ now: () => time })
    t.plugin.Flower({ rotation })
    const initial = t.el.textContent
    const tick = [...t.frames.values()][0]
    time = (rotation ?? 60) * 500
    tick()
    assert.notEqual(t.el.textContent, initial)
    time *= 2
    tick()
    assert.equal(t.el.textContent, initial)
    t.cleanup()
  }
})

test('slow flower rotations scale down ticks and skip unchanged text', () => {
  for (const [rotation, expected] of [[12, 1000 / 24], [60, 1000 / 24], [600, 10000 / 24], [86400, 1000]]) {
    const t = mount({ now: () => 0 })
    let writes = 0, tick
    Object.defineProperty(t.el, 'textContent', { set() { writes++ } })
    t.window.setInterval = (fn, ms) => { tick = fn; assert.equal(ms, expected); return 1 }
    t.plugin.Flower({ rotation })
    tick()
    assert.equal(writes, 1)
    t.cleanup()
  }
})

test('rain waits the configured interval after settling and cancels on unload', () => {
  for (const interval of [undefined, 13]) {
    const t = mount({ now: () => 0 })
    let timer
    t.window.setTimeout = (fn, delay) => { timer = { fn, delay }; return 1 }
    t.window.clearTimeout = () => { timer = null }
    const images = ['#', '@'].map(glyph => Array(30).fill(glyph.repeat(60)))
    t.plugin.YorhaAscii({ images, interval })
    assert.equal(timer, undefined)
    const finish = () => {
      const [key, frame] = [...t.frames][0]
      t.frames.delete(key)
      frame(120000)
      assert.equal(timer.delay, (interval ?? 60) * 1000)
    }
    finish()
    timer.fn()
    finish()
    t.cleanup()
    assert.equal(timer, null)
  }
})

test('NieR settings follow all eight Desktop locales and fall back to English', () => {
  for (const [lang, heading] of Object.entries({
    'zh-CN': '装饰', 'en-US': 'Decoration', 'ja-JP': '装飾',
    'es-ES': 'Decoración', 'fr-FR': 'Décoration',
    'de-DE': 'Dekoration', 'ru-RU': 'Украшение',
    'pt-BR': 'Decoração', 'und': 'Decoration',
  })) {
    const { slots, document } = mount()
    document.documentElement.lang = lang
    const section = slots.get('settings.section').render()
    assert.equal(section.children[0].children[0], heading, lang)
    const timers = section.children.filter(el => el?.tag === 'label')
    assert.equal(timers.length, 2)
    for (const timer of timers) {
      assert.ok(timer.children[0] && timer.children[2], lang)
      assert.equal(timer.children[1].props.defaultValue, 60)
    }
  }
})

test('settings offer a localized GitHub Star link without changing account state', () => {
  for (const [lang, text] of [['zh-CN', '★ 去 GitHub 点星 ↗'], ['en', '★ Star on GitHub ↗']]) {
    const { slots, document } = mount()
    document.documentElement.lang = lang
    const section = slots.get('settings.section').render()
    const footer = section.children.find(el => el?.tag === 'footer')
    const link = footer.children.find(el => el.tag === 'a')
    assert.equal(link.children[0], text)
    assert.equal(link.props.href, 'https://github.com/tinb/dsh-theme-nier')
    assert.equal(link.props.target, '_blank')
    assert.equal(link.props.rel, 'noopener noreferrer')
    assert.equal(link.props.onClick, undefined)
    assert.equal(link.props.className, 'nier-star')
    assert.match(footer.props.className, /\bnier-actions\b/)
  }
})

test('NieR settings buttons share the sweep and reduced-motion rules', () => {
  const css = mount().plugin.FRAME_CSS
  const rules = css.split('}').filter(rule => rule.includes('.nier-actions button'))
  assert.ok(rules.some(rule => rule.includes('a.nier-star') && rule.includes('transition:background-position')))
  for (const part of ['transition:background-position .2s', ':focus-visible):not(:disabled)::before',
    ':focus-visible):not(:disabled)::after', ':disabled{opacity:.6', '[aria-pressed=true]']) {
    assert.ok(rules.some(rule => rule.includes(part)), part)
  }
  const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion:reduce)'))
  assert.ok(reduced.split('}').some(rule => rule.includes('.nier-actions button') && rule.includes('transition:none')))
})

test('DSH 0.4 installed, built-in and experimental entries share the sweep without targeting adjacent switches', () => {
  const css = mount().plugin.FRAME_CSS
  const entry = '[data-mine-group] [class*="_entryRow"] > button[aria-label]:first-child'
  const rules = css.split('}').filter(rule => rule.includes(entry))
  assert.ok(rules.some(rule => rule.includes('--nier-row-gap:2px')))
  assert.ok(rules.some(rule => rule.includes('transition:background-position .2s')))
  for (const effect of ['background-position:-100%', '::before{height:2px', '::after{height:2px']) {
    assert.ok(rules.some(rule => rule.includes(':hover') && rule.includes(':focus-visible') && rule.includes(effect)), effect)
  }
  const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion:reduce)'))
  assert.ok(reduced.split('}').some(rule => rule.includes(entry) && rule.includes('transition:none')))
})

const activities = ['thinking', 'searching', 'working', 'connecting']

function seeded() {
  let seed = 139
  return () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296)
}

test('all eight cubes fit their viewport, including during turns and impacts', () => {
  const { cubeMotion } = mount().plugin
  for (const mode of activities) {
    const sample = cubeMotion(seeded())
    for (let i = 0; i < 360; i++) {
      const { cubes, width, marker } = sample(mode, i / 30)
      assert.equal(cubes.length, 8)
      assert.equal(Boolean(marker), mode === 'searching')
      for (const cube of cubes) {
        assert.equal(cube.vertices.length, 8)
        for (const [x, y, z] of cube.vertices) {
          assert.ok(Math.abs(x) < width / 2 && Math.abs(y) < 10 && Number.isFinite(z), mode)
        }
      }
    }
  }
})

test('thinking turns four blocks and working rotates the entire rigid assembly', () => {
  const { cubeMotion } = mount().plugin
  const key = c => c.center.map(v => v.toFixed(4)).join(',')
  for (const mode of ['thinking', 'working']) {
    const sample = cubeMotion(seeded())
    const initial = sample(mode, 0).cubes
    const mid = sample(mode, .41).cubes
    const fixed = mid.filter(c => initial.some(p => key(c) === key(p)))
    assert.equal(fixed.length, mode === 'thinking' ? 4 : 0)
    if (mode === 'thinking') {
      assert.deepEqual(sample(mode, .75).cubes.map(key).sort(), initial.map(key).sort())
    } else {
      for (const c of mid) {
        const lengths = mid.map(p => Math.hypot(...p.center.map((v, i) => v - c.center[i])))
        assert.equal(lengths.filter(n => Math.abs(n - 5.52) < 1e-6).length, 3)
      }
    }
  }
})

test('search visits all 28 pairs including face and body diagonals without backtracking', () => {
  const sample = mount().plugin.cubeMotion(seeded())
  const pairs = new Set()
  let last, before
  for (let i = 0; i < 500; i++) {
    const scene = sample('searching', .54 * (i + .5))
    const next = scene.cubes.find(c => c.glow).index
    assert.notEqual(next, last)
    assert.notEqual(next, before)
    if (last !== undefined) pairs.add([last, next].sort().join(','))
    before = last
    last = next
  }
  assert.equal(pairs.size, 28)
})

test('only the two end blocks move and they exchange the impulse at contact', () => {
  const sample = mount().plugin.cubeMotion()
  const row = t => sample('connecting', t).cubes.map(c => c.center[0])
  const hit = row(0)
  assert.deepEqual(row(.405).slice(1), hit.slice(1))
  assert.deepEqual(row(1.215).slice(0, 7), hit.slice(0, 7))
  assert.ok(row(.405)[0] < hit[0] && row(1.215)[7] > hit[7])
  assert.ok(Math.abs(hit[0] - row(.809)[0] - (row(.811)[7] - hit[7])) < 1e-6)
})

test('activity renderer pauses when hidden, honors reduced motion and repaints in dark mode', () => {
  for (const still of [false, true]) {
    const t = mount()
    t.motion.matches = still
    let dark = false
    t.document.body.hasAttribute = () => dark
    const ctx = t.el.getContext()
    Object.assign(ctx, { beginPath: noop, lineTo: noop, moveTo: noop, closePath: noop, stroke: noop, fill: noop, arc: noop })
    const icon = t.plugin.createActivityIndicator({ size: 20, state: 'thinking' })
    assert.equal(t.frames.size, still ? 0 : 1)
    const color = ctx.fillStyle
    dark = true
    icon.repaint()
    assert.notEqual(ctx.fillStyle, color)
    function settle() {
      if (still) return
      for (let n = 0; n <= 6; n++) {
        const [id, fn] = [...t.frames][0]
        t.frames.delete(id)
        fn(now)
        now += 100
      }
    }
    let now = 0
    icon.setState('connecting')
    assert.equal(icon.canvas.style.width, still ? '40px' : '20px')
    settle()
    assert.equal(icon.canvas.style.width, '40px')
    icon.setState('searching')
    settle()
    assert.equal(icon.canvas.style.width, '20px')
    t.document.hidden = true
    t.document.dispatchEvent(new Event('visibilitychange'))
    assert.equal(t.frames.size, 0)
    t.document.hidden = false
    t.document.dispatchEvent(new Event('visibilitychange'))
    assert.equal(t.frames.size, still ? 0 : 1)
    icon.destroy()
    t.document.dispatchEvent(new Event('visibilitychange'))
    assert.equal(t.frames.size, 0)
  }
})

test('all twelve transitions retain eight rigid cubes and move the layout smoothly', () => {
  const { activityTimeline } = mount().plugin
  for (const a of activities) for (const b of activities) {
    if (a === b) continue
    const timeline = activityTimeline(a, false, seeded())
    let frame = timeline.advance(.39)
    timeline.change(b)
    assert.equal(timeline.advance(), frame)
    for (let i = 0; i < 30; i++) {
      const next = timeline.advance(.016 / 1.5)
      assert.equal(next.cubes.length, 8)
      assert.ok(Math.abs(next.width - frame.width) < 1.9)
      for (const cube of next.cubes) {
        for (const [x, y] of cube.vertices) {
          assert.ok(Math.abs(x) < next.width / 2 && Math.abs(y) < 10, a + ' to ' + b)
        }
        for (const axis of cube.axes) assert.ok(Math.abs(Math.hypot(...axis) - 1) < 1e-8)
        const [u, v] = cube.axes
        assert.ok(Math.abs(u.reduce((sum, n, k) => sum + n * v[k], 0)) < 1e-8)
      }
      frame = next
    }
    assert.equal(frame.width, b === 'connecting' ? 40 : 20)
    assert.equal(Boolean(frame.marker), b === 'searching')
  }
})

test('interrupted transitions and palette repaints reuse the visible pose', () => {
  const { activityTimeline } = mount().plugin
  const tl = activityTimeline('thinking', false, seeded())
  tl.change('searching')
  const half = tl.advance(.24 / 2.25)
  assert.equal(half.markerOpacity, .5)
  tl.change('connecting')
  assert.equal(tl.advance(), half)
  const partial = tl.advance(.24 / 2.25)
  assert.equal(partial.markerOpacity, .25)
  assert.equal(partial.width, 30)
  tl.change('working')
  assert.equal(tl.advance(), partial)
  assert.equal(tl.advance(.6).width, 20)
  assert.equal(tl.advance().marker, null)
})

test('thinking decelerates, working accelerates and stops at each quarter turn', () => {
  const { sliceTurn, workSpin } = mount().plugin
  const changes = fn => Array.from({ length: 4 }, (_, i) => fn((i + 1) / 4) - fn(i / 4))
  const slow = changes(t => sliceTurn(.69 * t))
  assert.ok(slow.every((v, i) => v > 0 && (!i || v < slow[i-1])))
  assert.equal(sliceTurn(0), 0)
  assert.equal(sliceTurn(.69), 1)
  assert.equal(sliceTurn(.8), 1)
  for (let i = 0; i < 8; i++) {
    const start = i * .81
    const fast = changes(t => workSpin(start + .69 * t))
    assert.ok(fast.every((v, j) => v > 0 && (!j || v > fast[j-1])))
    const stop = (i + 1) * Math.PI / 2
    for (const offset of [.69, .75, .81]) assert.ok(Math.abs(workSpin(start + offset) - stop) < 1e-10)
  }
})

test('activity clock runs at 2.25x and changes formation in about 213 ms', () => {
  const { activityTimeline, cubeMotion } = mount().plugin
  for (const mode of activities) {
    const t = activityTimeline(mode, false, seeded())
    assert.deepEqual(t.advance(.25), cubeMotion(seeded())(mode, .5625, Math.PI / 24))
  }
  const tl = activityTimeline('working', false, seeded())
  tl.change('connecting')
  assert.equal(tl.advance(.24 / 2.25).width, 30)
  assert.equal(tl.advance(.24 / 2.25).width, 40)
})

test('work turns around X, Y and Z in sequence with no orientation reset', () => {
  const sample = mount().plugin.cubeMotion()
  const pose = t => sample('working', t).cubes[0].axes
  const initial = pose(0)
  const dot = (u, v) => u.reduce((sum, x, i) => sum + x * v[i], 0)
  for (let beat = 0; beat < 12; beat++) {
    const start = pose(beat * .81)
    const mid = pose(beat * .81 + .45)
    const axis = initial[beat % 3]
    for (let k = 0; k < 3; k++) {
      assert.ok(Math.abs(dot(mid[k], axis) - dot(start[k], axis)) < 1e-8)
      assert.ok(dot(pose(beat * .81 + .75)[k], pose((beat + 1) * .81)[k]) > .999999)
    }
  }
  for (let i = 0; i < 3; i++) assert.ok(dot(initial[i], pose(12 * .81)[i]) > .999999)
})

test('search enters each block, lights only that block and restores the edge gap', () => {
  const t = mount().plugin.activityTimeline('searching', false, seeded())
  const visited = new Set()
  for (let i = 0; i < 96; i++) {
    const entry = t.advance(.12)
    const lit = entry.cubes.filter(c => c.glow > 0)
    assert.equal(lit.length, 1)
    assert.equal(entry.markerOpacity, 0)
    assert.ok(Math.hypot(...entry.marker.map((v,k) => v - lit[0].center[k])) < 1e-6)
    visited.add(lit[0].index)
    const gap = t.advance(.12)
    assert.equal(gap.markerOpacity, 1)
    assert.ok(gap.cubes.every(c => !c.glow))
    assert.ok(gap.trail.length >= 1 && gap.trail.length <= 6)
    assert.ok(gap.trail.every((p,j) => !j || p.strength > gap.trail[j-1].strength))
  }
  assert.equal(visited.size, 8)
  t.advance(.12)
  t.change('working')
  const blend = t.advance(.24 / 2.25)
  assert.equal(blend.cubes.filter(c => c.glow === .5).length, 1)
  const done = t.advance(.3)
  assert.ok(done.cubes.every(c => !c.glow))
  assert.equal(done.trail.length, 0)
})

test('one real second of thin trail rotates with the search assembly', () => {
  const { cubeMotion } = mount().plugin
  const sample = cubeMotion(seeded())
  const start = sample('searching', 0)
  assert.equal(start.trail.length, 0)
  const path = sample('searching', 2.25)
  assert.deepEqual(path.trail[0].start, start.marker)
  assert.notDeepEqual(sample('searching', 2.26).trail[0].start, start.marker)
  const rotated = sample('searching', 2.26, .6)
  assert.notDeepEqual(rotated.trail[0].start, start.marker)
  assert.ok(rotated.trail.every(line => line.strength > 0 && line.strength <= 1))
})

test('slow spin takes 12 real seconds and never rotates the connecting row', () => {
  const { activityTimeline, cubeMotion } = mount().plugin
  for (const state of activities) {
    const t = activityTimeline(state, false, seeded())
    const frame = t.advance(3)
    const baseline = cubeMotion(seeded())(state, 6.75)
    if (state === 'connecting') assert.deepEqual(frame, baseline)
    else assert.notDeepEqual(frame.cubes, baseline.cubes)
    const compare = cubeMotion(seeded())
    compare(state, 0)
    assert.deepEqual(frame, compare(state, 6.75, Math.PI / 2))
    assert.deepEqual(t.advance(9), compare(state, 27, 0))
  }
})

test('the one-second trail has constant stroke width and contrasting translucent ink', () => {
  const { cubeMotion, drawCubes } = mount().plugin
  const scene = cubeMotion(seeded())('searching', 2.45)
  for (const dark of [false, true]) {
    const lines = []
    const ctx = {
      beginPath: noop, moveTo: noop, lineTo: noop, arc: noop, closePath: noop, fill: noop,
      stroke() { if (lines.length < scene.trail.length) lines.push([this.lineWidth, this.strokeStyle, this.globalAlpha]) },
    }
    drawCubes(ctx, scene, dark)
    assert.ok(lines.length >= 4)
    assert.ok(lines.every(([w, color, alpha]) =>
      w === lines[0][0] && w < 1 && color === (dark ? '#fff9e4' : '#000000') && alpha > 0 && alpha < 1))
  }
})

test('search ball has half its previous volume including its rim', () => {
  const { drawCubes, cubeMotion } = mount().plugin
  let radius
  const ctx = { beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, fill: noop,
    stroke: noop, arc(x, y, r) { radius = r } }
  drawCubes(ctx, cubeMotion(seeded())('searching', 0), false)
  assert.ok(Math.abs(((radius + ctx.lineWidth / 2) / (1.15 + .42 / 2)) ** 3 - .5) < 1e-9)
})

test('connection ends slow down on release and accelerate sharply on impact', () => {
  const scene = mount().plugin.cubeMotion()
  const x = t => scene('connecting', t).cubes[0].center[0]
  const steps = Array.from({length: 8}, (_, i) => Math.abs(x(.81 * (i + 1) / 8) - x(.81 * i / 8)))
  assert.ok(steps[0] > steps[1] && steps[1] > steps[2] && steps[2] > steps[3])
  assert.ok(steps[4] < steps[5] && steps[5] < steps[6] && steps[6] < steps[7])
  assert.ok(steps[7] > 5.6 * .5)
})

function createMockNode(tag = 'div', props = {}) {
  const attrs = new Map()
  const children = []
  const node = {
    nodeType: 1,
    tagName: tag.toUpperCase(),
    className: props.className || '',
    _isDocRoot: Boolean(props.isDocRoot),
    get isConnected() {
      let cur = this
      while (cur.parentNode) cur = cur.parentNode
      return Boolean(cur._isDocRoot)
    },
    parentNode: null,
    get parentElement() { return this.parentNode },
    children,
    get firstChild() { return children[0] || null },
    get firstElementChild() { return children[0] || null },
    scrollTop: props.scrollTop || 0,
    offsetHeight: 20,
    style: {},
    classList: {
      _set: new Set((props.className || '').split(/\s+/).filter(Boolean)),
      add(...names) { names.forEach(n => this._set.add(n)); node.className = [...this._set].join(' ') },
      remove(...names) { names.forEach(n => this._set.delete(n)); node.className = [...this._set].join(' ') },
      toggle(name, force) {
        const has = this._set.has(name)
        const next = force === undefined ? !has : Boolean(force)
        if (next) this._set.add(name)
        else this._set.delete(name)
        node.className = [...this._set].join(' ')
      },
      contains(name) { return this._set.has(name) },
    },
    setAttribute(k, v) { attrs.set(k, String(v)) },
    removeAttribute(k) { attrs.delete(k) },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null },
    hasAttribute(k) { return attrs.has(k) },
    getBoundingClientRect: props.getBoundingClientRect || (() => ({ top: 10, bottom: 200, left: 40, width: 120, height: 190 })),
    append(...nodes) {
      for (const child of nodes) {
        if (!child || typeof child !== 'object') continue
        if (child.parentNode) child.parentNode.removeChild(child)
        child.parentNode = node
        children.push(child)
      }
    },
    insertBefore(child, ref) {
      if (child.parentNode) child.parentNode.removeChild(child)
      child.parentNode = node
      const idx = ref ? children.indexOf(ref) : -1
      if (idx === -1) children.push(child)
      else children.splice(idx, 0, child)
      return child
    },
    removeChild(child) {
      const idx = children.indexOf(child)
      if (idx !== -1) children.splice(idx, 1)
      child.parentNode = null
      return child
    },
    remove() { if (node.parentNode) node.parentNode.removeChild(node) },
    contains(other) {
      if (other === node) return true
      return children.some(c => c.contains(other))
    },
    closest(selector) {
      let cur = node
      while (cur && cur.nodeType === 1) {
        if (cur.matches(selector)) return cur
        cur = cur.parentNode
      }
      return null
    },
    matches(selector) {
      return splitTopLevel(selector).some(part => matchSimpleSelector(node, part.trim()))
    },
    querySelector(selector) {
      return node.querySelectorAll(selector)[0] || null
    },
    querySelectorAll(selector) {
      const found = []
      const walk = cur => {
        for (const c of cur.children) {
          if (c.matches(selector)) found.push(c)
          walk(c)
        }
      }
      walk(node)
      return found
    },
  }
  for (const [k, v] of Object.entries(props.attrs || {})) attrs.set(k, String(v))
  return node
}

function splitTopLevel(selector) {
  const parts = []
  let depth = 0
  let start = 0
  for (let i = 0; i < selector.length; i += 1) {
    const ch = selector[i]
    if (ch === '(' || ch === '[') depth += 1
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1)
    else if (ch === ',' && depth === 0) {
      parts.push(selector.slice(start, i))
      start = i + 1
    }
  }
  parts.push(selector.slice(start))
  return parts
}

function matchSimpleSelector(node, sel) {
  if (!sel) return false
  if (sel.includes(':has(') || sel.includes(':not(') || sel.includes(' ')) {
    // Support the structural selectors used by CONVERSATION_ROOT_SELECTORS.
    if (sel === '[class*="_centerCol"] [class*="_root"]:has([data-composer-seat])') {
      return hasClassSubstr(node, '_root') && hasAncestor(node, a => hasClassSubstr(a, '_centerCol')) && Boolean(node.querySelector('[data-composer-seat]'))
    }
    if (sel === '[class*="_centerCol"] > [class*="_root"]') {
      return hasClassSubstr(node, '_root') && node.parentNode && hasClassSubstr(node.parentNode, '_centerCol')
    }
    if (sel === '[class*="_root"]:has([data-composer-seat]):not(:has([data-sidebar-scrollport], [class*="_root"] [data-composer-seat]))') {
      return hasClassSubstr(node, '_root')
        && Boolean(node.querySelector('[data-composer-seat]'))
        && !node.querySelector('[data-sidebar-scrollport]')
        && !node.querySelectorAll('[class*="_root"]').some(inner => Boolean(inner.querySelector('[data-composer-seat]')))
    }
    const parts = sel.trim().split(/\s+/)
    if (parts.length > 1) {
      return matchAtom(node, parts[parts.length - 1]) && hasAncestor(node, a => matchAtom(a, parts[0]))
    }
  }
  return matchAtom(node, sel)
}

function hasClassSubstr(node, sub) {
  return typeof node.className === 'string' && node.className.includes(sub)
}

function hasAncestor(node, pred) {
  let cur = node.parentNode
  while (cur) {
    if (pred(cur)) return true
    cur = cur.parentNode
  }
  return false
}

function matchAtom(node, atom) {
  if (atom === '.an3WzG_root') return node.className.split(/\s+/).includes('an3WzG_root')
  if (atom === '[class*="_centerCol"]') return hasClassSubstr(node, '_centerCol')
  if (atom === '[class*="_root"]') return hasClassSubstr(node, '_root')
  if (atom === '[data-composer-seat]') return node.hasAttribute('data-composer-seat')
  if (atom === '[data-sidebar-scrollport]') return node.hasAttribute('data-sidebar-scrollport')
  if (atom === '[data-chat-running]') return node.hasAttribute('data-chat-running')
  if (atom.includes('[data-row-key^="session:"][aria-selected="true"]')) {
    return (node.getAttribute('data-row-key') || '').startsWith('session:') && node.getAttribute('aria-selected') === 'true'
  }
  if (atom === '[data-row-key^="session:"]') return (node.getAttribute('data-row-key') || '').startsWith('session:')
  return false
}

function mountFull() {
  const events = new EventTarget()
  const motion = Object.assign(new EventTarget(), { matches: false })
  const frames = new Map()
  const cleanups = []
  const mutationObservers = new Set()
  const resizeObservers = new Set()
  let intervalCalls = 0
  let id = 0
  let registered
  const ctx2d = { drawImage: noop, setTransform: noop, clearRect: noop, fillText: noop }
  const makeCanvas = () => Object.assign(createMockNode('canvas'), { getContext: () => ctx2d })
  const body = createMockNode('body')
  const head = createMockNode('head')
  const documentElement = Object.assign(createMockNode('html', { isDocRoot: true }), { clientHeight: 800 })
  documentElement.append(head, body)
  const fonts = new EventTarget()
  const document = Object.assign(events, {
    body, head, documentElement, fonts, hidden: false,
    createElement: tag => tag === 'canvas' ? makeCanvas() : createMockNode(tag),
    querySelector: sel => body.querySelector(sel),
    querySelectorAll: sel => body.querySelectorAll(sel),
  })
  const window = Object.assign(new EventTarget(), {
    __ModuleLoader__: { load: module => { registered = module } },
    matchMedia: () => motion,
    getComputedStyle: () => ({ getPropertyValue: () => '#4e4b42' }),
    requestAnimationFrame(fn) { frames.set(++id, fn); return id },
    cancelAnimationFrame: key => frames.delete(key),
    setTimeout(fn) { frames.set(++id, fn); return id },
    clearTimeout: key => frames.delete(key),
    setInterval(fn) { intervalCalls += 1; frames.set(++id, fn); return id },
    clearInterval: key => frames.delete(key),
  })
  class MutationObserver {
    constructor(fn) {
      this.fn = fn
      this.observations = new Map()
      this.queue = []
      this.disconnects = 0
    }
    get active() { return this.observations.size > 0 }
    get target() { return this.observations.keys().next().value || null }
    get options() { return this.observations.values().next().value || null }
    observe(target, options) {
      this.observations.set(target, options)
      mutationObservers.add(this)
    }
    disconnect() {
      if (this.observations.size > 0) this.disconnects += 1
      this.observations.clear()
      this.queue.length = 0
      mutationObservers.delete(this)
    }
  }
  class ResizeObserver {
    constructor(fn) { this.fn = fn; this.targets = new Set() }
    observe(target) { this.targets.add(target); resizeObservers.add(this) }
    disconnect() { this.targets.clear(); resizeObservers.delete(this) }
  }
  const refNodes = []
  const hookStates = new Map()
  const compCleanups = new Map()
  let hookIdx = 0
  let effectsRan = new Set()
  let activeComp = null
  const react = {
    useState(init) {
      const key = activeComp || 'default'
      if (!hookStates.has(key)) hookStates.set(key, [])
      const stateArr = hookStates.get(key)
      const idx = hookIdx++
      if (!(idx in stateArr)) stateArr[idx] = typeof init === 'function' ? init() : init
      return [stateArr[idx], v => { stateArr[idx] = typeof v === 'function' ? v(stateArr[idx]) : v }]
    },
    useRef: () => { const node = makeCanvas(); refNodes.push(node); return { current: node } },
    useEffect(fn, deps) {
      const key = activeComp || fn
      if (deps && deps.length === 0 && effectsRan.has(key)) return
      effectsRan.add(key)
      const c = fn()
      if (typeof c === 'function') {
        cleanups.push(c)
        if (activeComp) compCleanups.set(activeComp, c)
      }
    },
    createElement: (tag, props, ...children) => ({ tag, props, children }),
  }
  const reactDom = { createPortal: (child, container) => ({ portal: true, child, container }) }
  vm.runInNewContext(
    source.replace(
      'name: SOURCE,',
      'name: SOURCE, FRAME_CSS, CONVERSATION_ROOT, resolveConversationRoot, AsciiLayer, ConversationPointer, ConversationRules, YorhaAscii, install,',
    ),
    { window, document, MutationObserver, ResizeObserver, performance },
  )
  const plugin = registered.factory(req => req === 'react-dom' ? reactDom : react)
  return {
    plugin, window, document, body, fonts, frames, refNodes, mutationObservers, resizeObservers,
    renderComponent(Comp) {
      activeComp = Comp
      hookIdx = 0
      try {
        return Comp()
      } finally {
        activeComp = null
      }
    },
    unmountComponent(Comp) {
      const fn = compCleanups.get(Comp)
      if (fn) {
        compCleanups.delete(Comp)
        const idx = cleanups.indexOf(fn)
        if (idx !== -1) cleanups.splice(idx, 1)
        effectsRan.delete(Comp)
        hookStates.delete(Comp)
        fn()
      }
    },
    getIntervalCalls: () => intervalCalls,
    flushFrames() {
      for (const [key, fn] of Array.from(frames)) { frames.delete(key); fn(performance.now()) }
    },
    queueMutation(target, mutations = [{ type: 'childList', target, addedNodes: [{ nodeType: 1 }], removedNodes: [] }]) {
      const normalized = mutations.map(m => (m.target ? m : { ...m, target }))
      for (const obs of Array.from(mutationObservers)) {
        if (!obs.active) continue
        for (const m of normalized) {
          const recTarget = m.target
          let matched = false
          for (const [obsTarget, opts] of obs.observations) {
            const targetMatch = obsTarget === recTarget || (opts?.subtree && obsTarget.contains(recTarget))
            if (!targetMatch) continue
            if (m.type === 'childList' && opts?.childList) { matched = true; break }
            if (m.type === 'attributes' && opts?.attributes
              && (!opts.attributeFilter || opts.attributeFilter.includes(m.attributeName))) {
              matched = true; break
            }
          }
          if (matched) obs.queue.push(m)
        }
      }
    },
    flushMutations() {
      for (const obs of Array.from(mutationObservers)) {
        if (!obs.active || obs.queue.length === 0) continue
        const batch = obs.queue.splice(0, obs.queue.length)
        obs.fn(batch)
      }
    },
    triggerMutation(target, mutations) {
      this.queueMutation(target, mutations)
      this.flushMutations()
    },
    triggerResize(target) {
      for (const obs of Array.from(resizeObservers)) {
        if (obs.targets.has(target)) obs.fn([])
      }
    },
    cleanupAll() {
      effectsRan.clear()
      hookStates.clear()
      compCleanups.clear()
      while (cleanups.length) cleanups.pop()()
    },
  }
}

test('resolveConversationRoot enforces priority tiers, upgrades provisional hosts, detaches cleanly, and handles :has()-free engines', () => {
  const t = mountFull()
  const { resolveConversationRoot, AsciiLayer, FRAME_CSS } = t.plugin

  // 1. Exact legacy class wins at tier 0.
  const exact = createMockNode('div', { className: 'an3WzG_root' })
  t.body.append(exact)
  let res = resolveConversationRoot(t.document)
  assert.equal(res.el, exact)
  assert.equal(res.tier, 0)
  assert.equal(res.primary, true)
  exact.remove()

  // 2. Provisional _centerCol > _root without composer upgrades when real root mounts.
  const sidebar = createMockNode('div', { attrs: { 'data-sidebar-scrollport': '' } })
  const sidebarRoot = createMockNode('div', { className: 's1DeB4_root' })
  sidebar.append(sidebarRoot)
  const shellRoot = createMockNode('div', { className: 'aPp99_root' })
  const centerCol = createMockNode('div', { className: 'nEwH4s_centerCol' })
  const dialogRoot = createMockNode('div', { className: 'dIaL0g_root' })
  centerCol.append(dialogRoot)
  shellRoot.append(sidebar, centerCol)
  t.body.append(shellRoot)

  res = resolveConversationRoot(t.document)
  assert.equal(res.el, dialogRoot)
  assert.equal(res.primary, false)

  t.renderComponent(AsciiLayer)
  const portal = t.renderComponent(AsciiLayer)
  assert.equal(portal.portal, true)
  assert.equal(portal.container.parentNode, dialogRoot)
  assert.equal(dialogRoot.hasAttribute('data-nier-ascii-host'), true)

  const rehashedRoot = createMockNode('div', { className: 'x9K2mP_root' })
  const seat = createMockNode('div', { attrs: { 'data-composer-seat': '' } })
  rehashedRoot.append(seat)
  centerCol.append(rehashedRoot)
  t.triggerMutation(centerCol)
  t.flushFrames()
  assert.equal(portal.container.parentNode, rehashedRoot)
  assert.equal(dialogRoot.hasAttribute('data-nier-ascii-host'), false)
  assert.equal(rehashedRoot.hasAttribute('data-nier-ascii-host'), true)

  // Exact .an3WzG_root overrides tier-1 fallback even after mount.
  const exactRoot = createMockNode('div', { className: 'an3WzG_root' })
  centerCol.append(exactRoot)
  t.triggerMutation(centerCol)
  t.flushFrames()
  assert.equal(portal.container.parentNode, exactRoot)
  assert.equal(rehashedRoot.hasAttribute('data-nier-ascii-host'), false)
  assert.equal(exactRoot.hasAttribute('data-nier-ascii-host'), true)

  // 3. Losing the last eligible root detaches hostEl and clears host marker, then re-attaches later.
  exactRoot.remove()
  rehashedRoot.remove()
  dialogRoot.remove()
  centerCol.remove()
  t.triggerMutation(shellRoot)
  t.flushFrames()
  assert.equal(exactRoot.hasAttribute('data-nier-ascii-host'), false)
  assert.equal(portal.container.parentNode, null)

  shellRoot.append(centerCol)
  centerCol.append(rehashedRoot)
  t.triggerMutation(shellRoot)
  t.flushFrames()
  assert.equal(portal.container.parentNode, rehashedRoot)
  assert.equal(rehashedRoot.hasAttribute('data-nier-ascii-host'), true)

  t.cleanupAll()
  assert.equal(rehashedRoot.hasAttribute('data-nier-ascii-host'), false)

  rehashedRoot.remove()
  const wrapper = createMockNode('div', { className: 'wRap_box' })
  const convRoot = createMockNode('div', { className: 'cOnv_root' })
  const innerRoot = createMockNode('div', { className: 'iNn3r_root' })
  innerRoot.append(seat)
  convRoot.append(innerRoot)
  wrapper.append(convRoot)
  centerCol.append(wrapper)

  // Without centerCol and sidebar, Tier 2 selects innerRoot (not outer shellRoot), matching :has()-free walk.
  centerCol.className = 'pLaIn_col'
  sidebar.remove()
  res = resolveConversationRoot(t.document)
  assert.equal(res.el, innerRoot)
  assert.equal(res.tier, 2)
  assert.equal(res.primary, true)

  // Attribute-only data-composer-seat / data-sidebar-scrollport changes wake AsciiLayer.
  const seat2 = createMockNode('div')
  convRoot.append(seat2)
  t.renderComponent(AsciiLayer)
  const portal2 = t.renderComponent(AsciiLayer)
  assert.equal(portal2.container.parentNode, innerRoot)
  seat.removeAttribute('data-composer-seat')
  t.triggerMutation(t.body, [{ type: 'attributes', target: seat, attributeName: 'data-composer-seat' }])
  t.flushFrames()
  assert.equal(portal2.container.parentNode, null)

  seat2.setAttribute('data-composer-seat', '')
  t.triggerMutation(t.body, [{ type: 'attributes', target: seat2, attributeName: 'data-composer-seat' }])
  t.flushFrames()
  assert.equal(portal2.container.parentNode, convRoot)

  seat2.setAttribute('data-sidebar-scrollport', '')
  t.triggerMutation(t.body, [{ type: 'attributes', target: seat2, attributeName: 'data-sidebar-scrollport' }])
  t.flushFrames()
  assert.equal(portal2.container.parentNode, null)
  seat2.remove()
  seat.setAttribute('data-composer-seat', '')
  t.cleanupAll()

  // 4. Genuine :has()-unsupported fallback with nested _root (bypasses _centerCol > _root).
  centerCol.className = 'nEwH4s_centerCol'
  shellRoot.append(sidebar)
  const origQuery = t.document.querySelector
  t.document.querySelector = sel => {
    if (sel.includes(':has(')) throw new SyntaxError('unsupported :has')
    return origQuery(sel)
  }
  res = resolveConversationRoot(t.document)
  assert.equal(res.el, convRoot)
  assert.equal(res.tier, 3)
  assert.equal(res.primary, true)

  // Without centerCol and sidebar, innerRoot wins without climbing to shellRoot.
  centerCol.className = 'pLaIn_col'
  sidebar.remove()
  res = resolveConversationRoot(t.document)
  assert.equal(res.el, innerRoot)
  assert.equal(res.tier, 3)
  assert.equal(res.primary, true)

  // 5. CSS rules keep isolation strictly scoped and exact (0,2,1) grid specificity.
  assert.equal(
    FRAME_CSS.includes('.an3WzG_root,[data-nier-ascii-host]{isolation:isolate;}'),
    true,
  )
  assert.match(FRAME_CSS, /body\.nier-theme :is\([^\n]*:where\(\[class\*="_frame"\]:has\(\[class\*="_centerCol"\]\)\)[^\n]*\[data-nier-ascii-host\]\)\{/)
  assert.doesNotMatch(FRAME_CSS, /\[class\*="_centerCol"\] > \[class\*="_root"\]/)
})

test('sidebar pointer crosses row gaps in both directions without returning to the selection', () => {
  const t = mountFull()
  const sidebar = createMockNode('div', { attrs: { 'data-sidebar-scrollport': '' } })
  const row = top => createMockNode('div', {
    attrs: { 'data-row-key': 'session:' + top },
    getBoundingClientRect: () => ({ top, bottom: top + 22, left: 48, right: 168, width: 120, height: 22 }),
  })
  const selected = row(40), upper = row(160), lower = row(190)
  selected.setAttribute('aria-selected', 'true')
  sidebar.append(selected, upper, lower)
  t.body.append(sidebar)
  t.plugin.ConversationPointer()
  const pointer = t.refNodes[0]
  const move = (from, to, clientY) => {
    const send = (type, target, relatedTarget) => {
      const event = Object.assign(new Event(type), { relatedTarget, clientX: 80, clientY })
      Object.defineProperty(event, 'target', { value: target })
      t.document.dispatchEvent(event)
    }
    if (from !== to) {
      send('pointerout', from, to)
      send('pointerover', to, from)
    }
    send('pointermove', to, null)
    t.flushFrames()
  }
  move(sidebar, upper, 170)
  move(upper, sidebar, 184)
  assert.match(pointer.style.transform, /,163px,/)
  move(sidebar, lower, 191)
  assert.match(pointer.style.transform, /,193px,/)
  move(lower, sidebar, 186)
  assert.match(pointer.style.transform, /,193px,/)
  move(sidebar, upper, 180)
  assert.match(pointer.style.transform, /,163px,/)
  move(upper, sidebar, 158)
  move(sidebar, sidebar, 130)
  assert.match(pointer.style.transform, /,43px,/)
  move(sidebar, lower, 200)
  move(lower, t.body, 213)
  assert.match(pointer.style.transform, /,43px,/)
})

test('scroll measures only the two bounding rows until the conversation list changes', () => {
  const t = mountFull()
  const sidebar = createMockNode('div', {
    attrs: { 'data-sidebar-scrollport': '' },
    getBoundingClientRect: () => ({ top: 0, bottom: 6100, height: 6100, width: 200 }),
  })
  let reads = 0
  const row = top => createMockNode('div', {
    attrs: { 'data-row-key': 'session:' + top },
    getBoundingClientRect() {
      reads++
      return { left: 48, top, bottom: top + 22, width: 120, height: 22 }
    },
  })
  for (let i = 0; i < 200; i++) sidebar.append(row(i * 30))
  t.body.append(sidebar)
  t.plugin.ConversationRules()
  assert.equal(reads, 200)
  const scroll = new Event('scroll')
  Object.defineProperty(scroll, 'target', { value: sidebar })
  reads = 0
  t.document.dispatchEvent(scroll)
  t.flushFrames()
  assert.equal(reads, 2)
  const added = row(6000)
  sidebar.append(added)
  t.triggerMutation(sidebar, [{ type: 'childList', target: sidebar, addedNodes: [added], removedNodes: [] }])
  t.document.dispatchEvent(scroll)
  t.flushFrames()
  assert.equal(reads, 203)
  assert.equal(t.refNodes[0].style.height, '6022px')
})

test('sidebar pointer and rules use zero polling intervals and react to scroll/resize/fonts/ancestry/role-transfer/visibility', () => {
  const t = mountFull()
  const shell = createMockNode('div', { className: 'sHeLl' })
  const sidebarParent = createMockNode('div', { className: 'sIdE_wrap' })
  const sidebar = createMockNode('div', { attrs: { 'data-sidebar-scrollport': '' } })
  const listContent = createMockNode('div', { className: 'sIdE_list' })
  const row1 = createMockNode('div', {
    attrs: { 'data-row-key': 'session:1', 'aria-selected': 'true' },
    getBoundingClientRect: () => ({ top: 40, bottom: 62, left: 48, width: 120, height: 22 }),
  })
  const row2 = createMockNode('div', {
    attrs: { 'data-row-key': 'session:2', 'aria-selected': 'false' },
    getBoundingClientRect: () => ({ top: 70, bottom: 92, left: 48, width: 120, height: 22 }),
  })
  listContent.append(row1, row2)
  sidebar.append(listContent)
  sidebarParent.append(sidebar)
  const convArea = createMockNode('div', { className: 'cOnv_area' })
  shell.append(sidebarParent, convArea)
  t.body.append(shell)

  t.plugin.ConversationPointer()
  t.plugin.ConversationRules()
  const pointerEl = t.refNodes[0]
  const rulesEl = t.refNodes[1]

  assert.equal(t.getIntervalCalls(), 0)
  assert.match(pointerEl.style.transform, /,43px,/)
  assert.equal(rulesEl.style.height, '52px')

  // ResizeObserver on inner listContent updates rules when rows rewrap inside a fixed scrollport.
  row2.getBoundingClientRect = () => ({ top: 70, bottom: 112, left: 48, width: 120, height: 42 })
  t.triggerResize(listContent)
  t.flushFrames()
  assert.equal(rulesEl.style.height, '72px')

  // Sidebar MutationObserver moves pointer on selection change.
  row1.setAttribute('aria-selected', 'false')
  row2.setAttribute('aria-selected', 'true')
  t.triggerMutation(sidebar, [{ type: 'attributes', target: row2, attributeName: 'aria-selected' }])
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,83px,/)

  // Real scroll event updates pointer and rules.
  row2.getBoundingClientRect = () => ({ top: 60, bottom: 102, left: 48, width: 120, height: 42 })
  sidebar.scrollTop = 10
  const scrollEvt = new Event('scroll', { bubbles: false })
  Object.defineProperty(scrollEvt, 'target', { value: sidebar })
  t.document.dispatchEvent(scrollEvt)
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,73px,/)

  // Font loadingdone updates geometry.
  row2.getBoundingClientRect = () => ({ top: 75, bottom: 117, left: 48, width: 120, height: 42 })
  t.fonts.dispatchEvent(new Event('loadingdone'))
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,88px,/)

  // Ancestor layout mutation (e.g. top banner inserted in shell, or ancestor class/style change
  // translating sidebar without resizing) wakes sidebar, whereas unrelated convArea mutations do not.
  row2.getBoundingClientRect = () => ({ top: 95, bottom: 137, left: 48, width: 120, height: 42 })
  t.triggerMutation(convArea)
  t.triggerMutation(convArea, [{ type: 'attributes', target: convArea, attributeName: 'class' }])
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,88px,/)
  t.triggerMutation(shell)
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,108px,/)

  row2.getBoundingClientRect = () => ({ top: 100, bottom: 142, left: 48, width: 120, height: 42 })
  t.triggerMutation(sidebarParent, [{ type: 'attributes', target: sidebarParent, attributeName: 'style' }])
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,113px,/)

  // visibilitychange skips while hidden and updates on return to visible.
  row2.getBoundingClientRect = () => ({ top: 105, bottom: 147, left: 48, width: 120, height: 42 })
  t.document.hidden = true
  t.document.dispatchEvent(new Event('visibilitychange'))
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,113px,/)
  t.document.hidden = false
  t.document.dispatchEvent(new Event('visibilitychange'))
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,118px,/)

  // In-place role transfer between two connected nodes rebinds observers to the new sidebar.
  const altParent = createMockNode('div', { className: 'aLt_wrap' })
  const nextSidebar = createMockNode('div')
  const nextRow = createMockNode('div', {
    attrs: { 'data-row-key': 'session:3', 'aria-selected': 'true' },
    getBoundingClientRect: () => ({ top: 140, bottom: 162, left: 48, width: 120, height: 22 }),
  })
  nextSidebar.append(nextRow)
  altParent.append(nextSidebar)
  shell.append(altParent)

  sidebar.removeAttribute('data-sidebar-scrollport')
  nextSidebar.setAttribute('data-sidebar-scrollport', '')
  t.triggerMutation(t.body, [
    { type: 'attributes', target: sidebar, attributeName: 'data-sidebar-scrollport' },
    { type: 'attributes', target: nextSidebar, attributeName: 'data-sidebar-scrollport' },
  ])
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,143px,/)

  // Subsequent mutation on the new sidebar continues driving pointer updates.
  nextRow.getBoundingClientRect = () => ({ top: 160, bottom: 182, left: 48, width: 120, height: 22 })
  t.triggerMutation(nextSidebar, [{ type: 'attributes', target: nextRow, attributeName: 'aria-selected' }])
  t.flushFrames()
  assert.match(pointerEl.style.transform, /,163px,/)

  t.cleanupAll()
})

test('shared observer hubs avoid disconnect queue loss, support multi-mount/partial-unmount, and tear down cleanly', () => {
  const t = mountFull()
  const sidebar = createMockNode('div', { attrs: { 'data-sidebar-scrollport': '' } })
  const row = createMockNode('div', {
    attrs: { 'data-row-key': 'session:1', 'aria-selected': 'true' },
    getBoundingClientRect: () => ({ top: 40, bottom: 62, left: 48, width: 120, height: 22 }),
  })
  sidebar.append(row)
  const root = createMockNode('div', { className: 'x9K2mP_root' })
  root.append(createMockNode('div', { attrs: { 'data-composer-seat': '' } }))
  t.body.append(sidebar, root)

  t.renderComponent(t.plugin.AsciiLayer)
  const portal = t.renderComponent(t.plugin.AsciiLayer)
  assert.equal(portal.container.parentNode, root)
  t.plugin.ConversationPointer()
  t.plugin.ConversationRules()
  t.plugin.YorhaAscii({ images: [Array(30).fill('@'.repeat(60))] })

  const bodyObs = Array.from(t.mutationObservers).find(o => o.target === t.body)
  assert.ok(bodyObs)
  assert.equal(bodyObs.disconnects, 0)

  // Queue a body mutation BEFORE install() joins and leaves; verify queued records survive both observe() updates.
  const exactRoot = createMockNode('div', { className: 'an3WzG_root' })
  t.body.append(exactRoot)
  t.queueMutation(t.body, [{ type: 'childList', target: t.body, addedNodes: [exactRoot], removedNodes: [] }])
  const uninstall = t.plugin.install()
  assert.equal(bodyObs.disconnects, 0)
  assert.ok(t.mutationObservers.size <= 3, 'Expected <= 3 MutationObservers, got ' + t.mutationObservers.size)
  assert.equal(t.resizeObservers.size, 1)
  t.flushMutations()
  t.flushFrames()
  assert.equal(portal.container.parentNode, exactRoot)

  exactRoot.remove()
  t.queueMutation(t.body, [{ type: 'childList', target: t.body, addedNodes: [], removedNodes: [exactRoot] }])
  uninstall()
  assert.equal(bodyObs.disconnects, 0)
  t.flushMutations()
  t.flushFrames()
  assert.equal(portal.container.parentNode, root)

  // Unmount AsciiLayer independently; ConversationPointer & ConversationRules remain active and receive updates.
  t.unmountComponent(t.plugin.AsciiLayer)
  assert.equal(root.hasAttribute('data-nier-ascii-host'), false)
  row.getBoundingClientRect = () => ({ top: 80, bottom: 102, left: 48, width: 120, height: 22 })
  t.triggerMutation(sidebar, [{ type: 'attributes', target: row, attributeName: 'aria-selected' }])
  t.flushFrames()
  assert.match(t.refNodes[0].style.transform, /,83px,/)
  assert.match(t.refNodes[1].style.transform, /,80px,/)

  t.cleanupAll()
  assert.equal(t.mutationObservers.size, 0)
  assert.equal(t.resizeObservers.size, 0)

  // Full second mount cycle works and reacts to sidebar mutations.
  t.plugin.ConversationPointer()
  assert.equal(t.mutationObservers.size, 2)
  assert.equal(t.resizeObservers.size, 1)
  row.getBoundingClientRect = () => ({ top: 110, bottom: 132, left: 48, width: 120, height: 22 })
  t.triggerMutation(sidebar, [{ type: 'attributes', target: row, attributeName: 'aria-selected' }])
  t.flushFrames()
  assert.match(t.refNodes.at(-1).style.transform, /,113px,/)
  t.cleanupAll()
  assert.equal(t.mutationObservers.size, 0)
  assert.equal(t.resizeObservers.size, 0)
})

test('decoration presets and custom coordinates persist independently', () => {
  const { slots, plugin, window } = mount()
  window.navigator = { language: 'en' }
  let stored = '{"position":"invalid","x":-5,"y":105}'
  window.localStorage = { getItem: () => stored, setItem: (_, value) => { stored = value } }
  const controls = () => slots.get('settings.section').render().children.find(c => c?.tag === 'section').children
  const presets = controls()[1].children
  assert.equal(presets.length, 5)
  assert.equal(presets[1].props['aria-pressed'], true)
  presets[4].props.onClick()
  const [, , horizontal, vertical] = controls()
  assert.equal(horizontal.children[1].props.value, 0)
  assert.equal(vertical.children[1].props.value, 100)
  horizontal.children[1].props.onChange({ currentTarget: { valueAsNumber: 32.5 } })
  vertical.children[1].props.onChange({ currentTarget: { valueAsNumber: 75 } })
  presets[2].props.onClick()
  assert.equal(plugin.readArt().position, 'bottom-left')
  presets[4].props.onClick()
  assert.equal(plugin.readArt().x, 32.5)
  assert.equal(plugin.readArt().y, 75)
})

test('rain keeps its full height and moves the landed art on resize', () => {
  function render(position, y) {
    const t = mount()
    t.motion.matches = true
    t.window.setTimeout = fn => { fn(); return 0 }
    const draws = []
    t.el.getContext().drawImage = (...args) => draws.push(args[6])
    const grid = ['@' + ' '.repeat(59), ...Array(29).fill(' '.repeat(60))]
    const layer = t.plugin.YorhaAscii({ images: [grid], position, x: 25, y })
    const before = draws.at(-1)
    assert.equal(t.el.style.height, '800px')
    t.document.documentElement.clientHeight = 1000
    t.window.dispatchEvent(new Event('resize'))
    assert.equal(t.el.style.height, '1000px')
    t.cleanup()
    return { before, after: draws.at(-1), left: layer.props.style.left }
  }
  const top = render('top-right')
  const bottom = render('bottom-left')
  const middle = render('custom', 50)
  assert.notEqual(top.left, bottom.left)
  assert.equal(bottom.before - top.before, 430)
  assert.equal(bottom.after - bottom.before, 200)
  assert.equal(middle.before - top.before, 215)
  assert.equal(middle.after - middle.before, 100)
})

test('position sliders share button rules and hold a complete still until release', () => {
  const t = mount()
  t.document.documentElement.lang = 'en'
  t.window.localStorage = { getItem: () => '{"position":"custom"}' }
  const settings = t.slots.get('settings.section').render()
  const slider = settings.children.find(c => c?.tag === 'section').children[2].children[1]
  assert.ok(t.plugin.FRAME_CSS.split('}').some(rule => rule.includes('.nier-position .nier-time') &&
    rule.includes('.nier-actions button') && rule.includes('translateY(-8px)')))
  let refresh, draws = 0
  t.el.getContext().drawImage = () => draws++
  t.window.setTimeout = (fn, delay) => { refresh = { fn, delay }; return 1 }
  t.window.clearTimeout = () => { refresh = null }
  t.plugin.YorhaAscii({ images: [Array(30).fill('@'.repeat(60))], interval: 2 })
  assert.equal(t.frames.size, 1)
  draws = 0
  slider.props.onPointerDown()
  assert.equal(draws, 1800)
  assert.equal(t.frames.size, 0)
  assert.ok(!refresh)
  t.window.dispatchEvent(new Event('pointerup'))
  assert.equal(t.frames.size, 0)
  assert.equal(refresh.delay, 2000)
  refresh.fn()
  assert.equal(t.frames.size, 1)
  t.cleanup()
})

test('slider fill follows the center of the thumb across its travel', () => {
  const t = mount()
  t.document.documentElement.lang = 'en'
  for (const [x, offset] of [[0, '5.00'], [50, '0.00'], [100, '-5.00']]) {
    t.window.localStorage = { getItem: () => JSON.stringify({ position: 'custom', x }) }
    const panel = t.slots.get('settings.section').render()
    const input = panel.children.find(c => c?.tag === 'section').children[2].children[1]
    assert.equal(input.props.style['--fill'], 'calc(' + x + '% + ' + offset + 'px)')
  }
})

test('orange accents match the reference text in both palettes and the plugin icon', () => {
  const { tokens } = mount()
  for (const token of ['--nier-alert', '--dsw-alias-link', '--dsw-focus-ring-color', '--dsw-alias-state-warn-primary']) {
    for (const scheme of ['light', 'dark']) assert.equal(tokens[token][scheme], '#77422a')
  }
  assert.match(readFileSync(new URL('../icon.svg', import.meta.url), 'utf8'), /fill="#77422a"/)
})
