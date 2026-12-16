/**
 * Host half of the NieR:Automata theme bundle.
 *
 * The visible theme lives in the Client module (`client.js`): an alias-token
 * override layer plus a decorative frame. This half owns the one thing the
 * Client cannot reach — the startup splash, which is painted before any
 * plugin module runs. It contributes a `style` row to the webserver's index
 * injection table, so the rules reach the document on both the served page
 * and the desktop shell's injected boot payload.
 */

/** Mathematically concentric 100x100 spiral-ring SVG shared with the Client indicator. */
const RING_SVG = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">',
  '<circle cx="50" cy="50" r="19" fill="#000"/>',
  '<circle cx="50" cy="50" r="30" fill="none" stroke="#000" stroke-width="9"/>',
  '<path d="M87.5 50A37.5 37.5 0 1 1 50 12.5" fill="none" stroke="#000" stroke-width="8"/>',
  '<circle cx="50" cy="50" r="46.5" fill="none" stroke="#000" stroke-width="3"/>',
  '</svg>',
].join('')

const RING_URI = `url("data:image/svg+xml,${encodeURIComponent(RING_SVG)}")`

/**
 * Splash rules. Colours are literal, not theme tokens: the splash renders
 * before the Client's token layer exists, so the light and dark palette
 * values are repeated here. The dark variants key off the attribute the
 * boot-theme body script already sets before first paint.
 */
const SPLASH_CSS = [
  'html:has([data-dsh-boot]),body:has([data-dsh-boot]){background-color:#d1cdb7!important;}',
  'html:has(body[data-ds-dark-theme] [data-dsh-boot]),body[data-ds-dark-theme]:has([data-dsh-boot]){background-color:#211f1a!important;}',
  '[data-dsh-boot]{background-color:#d1cdb7!important;',
  '  background-image:linear-gradient(to right,#ccc8b1 1px,transparent 0),',
  '  linear-gradient(to bottom,#ccc8b1 1px,transparent 0)!important;',
  '  background-size:.3rem .3rem!important;}',
  'body[data-ds-dark-theme] [data-dsh-boot]{background-color:#211f1a!important;',
  '  background-image:linear-gradient(to right,#322f27 1px,transparent 0),',
  '  linear-gradient(to bottom,#322f27 1px,transparent 0)!important;}',
  '[data-dsh-boot] [class*="_wordmark"]{color:#45413a!important;letter-spacing:.22em!important;',
  "  font-family:'Bahnschrift','Montserrat','Segoe UI','Microsoft YaHei',sans-serif!important;}",
  'body[data-ds-dark-theme] [data-dsh-boot] [class*="_wordmark"]{color:#d9d4c0!important;}',
  '[data-dsh-boot] [class*="_hint"]{color:#7a7461!important;letter-spacing:.06em!important;',
  "  font-family:'Bahnschrift','Segoe UI','Microsoft YaHei',sans-serif!important;}",
  'body[data-ds-dark-theme] [data-dsh-boot] [class*="_hint"]{color:#bcb6a0!important;}',
  // The stock splash spinner is a bordered circle with a conic-gradient arc.
  // Replace it with the theme's spiral ring: the SVG's alpha becomes a mask
  // over a solid ink fill, so one concentric asset serves both schemes.
  '[data-dsh-boot-spinner]{width:22px!important;height:22px!important;',
  '  border:0!important;border-radius:0!important;background:#4e4b42!important;',
  `  -webkit-mask-image:${RING_URI};mask-image:${RING_URI};`,
  '  -webkit-mask-position:center;mask-position:center;',
  '  -webkit-mask-size:contain;mask-size:contain;',
  '  -webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;',
  '  animation:nier-boot-spin .82s linear infinite!important;',
  '  transform-origin:50% 50%;will-change:transform;}',
  'body[data-ds-dark-theme] [data-dsh-boot-spinner]{background:#b9b498!important;}',
  '[data-dsh-boot-spinner]::after{content:none!important;display:none!important;}',
  '@keyframes nier-boot-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
  '@media (prefers-reduced-motion:reduce){[data-dsh-boot-spinner]{animation:none!important}}',
].join('\n')

/** Stable Cordis plugin name. */
export const name = 'dsh-theme-nier'

/**
 * Contribute the splash stylesheet to every index render. The row is rebuilt
 * per render, so a theme change reaches the next page load immediately.
 * @param ctx - plugin context.
 */
export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    table.push({ kind: 'style', text: SPLASH_CSS })
  })
}
