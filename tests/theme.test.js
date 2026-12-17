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
    window, document, MutationObserver, performance: clock,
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
    'zh-CN': '右上角装饰', 'en-US': 'Upper-right decoration', 'ja-JP': '右上の装飾',
    'es-ES': 'Decoración superior derecha', 'fr-FR': 'Décoration en haut à droite',
    'de-DE': 'Dekoration oben rechts', 'ru-RU': 'Украшение в правом верхнем углу',
    'pt-BR': 'Decoração no canto superior direito', 'und': 'Upper-right decoration',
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
