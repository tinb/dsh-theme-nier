/**
 * NieR:Automata menu theme — Client half.
 * Original code: MIT. See THIRD_PARTY_NOTICES.md for artwork exclusions.
 *
 * Four mechanisms, all reversible on unload:
 *   1. `ctx.theme.overrideTokens` stacks an alias-token layer over the active
 *      built-in palette (light and dark values supplied for every token), so
 *      every surface that reads `--dsw-alias-*` adopts the warm beige language.
 *   2. A decorative frame is registered into the `shell.overlay` slot: a lens
 *      vignette and a one-shot boot sweep.
 *   3. A rotating white flower or local image rendered as ASCII rain.
 *   4. A built-in eight-cube activity indicator decorates
 *      `[data-chat-running]`, tinted olive.
 *
 * Design references: Hisayoshi Kijima's PlatinumGames UI write-up (flat beige
 * base, faint grid texture, lens distortion / limb darkening, musical-score
 * motif, a single drab red-orange accent). All colours below are original
 * values chosen to match that language.
 */

window.__ModuleLoader__.load({
  id: 'dsh-theme-nier',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;

    // --- Palettes ----------------------------------------------------------
    const ORANGE = '#77422a';
    const orangeRGB = ORANGE.slice(1).match(/../g).map(hex => parseInt(hex, 16));
    const orangeTint = alpha => 'rgba(' + orangeRGB.join(', ') + ', ' + alpha + ')';

    // Light: the classic warm beige menu paper.
    const LIGHT = {
      bgBase: '#d1cdb7',
      bgDocPreview: '#c7c3ac',
      bgDocSelection: orangeTint(0.22),
      bgPresentation: '#1b1a15',
      labelDocPreview: '#5f5a4e',
      bgLayer1: '#d8d4bf',
      bgLayer2: '#cfcbb4',
      bgLayer3: '#c9c5ae',
      bgMask1: 'rgba(40, 38, 30, 0.28)',
      bgMask2: 'rgba(40, 38, 30, 0.12)',
      bgMask3: 'rgba(40, 38, 30, 0.42)',
      bgMaskPhoto: 'rgba(20, 19, 15, 0.86)',
      bgMaskDrop: 'rgba(226, 222, 201, 0.7)',
      bgModule: '#cdc9b3',
      appSelFill: '#c4c0a9',
      appSelBorder: '#6f6959',
      bgMulti: '#c9c5ae',
      bgOverlay: '#e2dec9',
      bgSkeleton: 'rgba(69, 65, 58, 0.06)',
      lineInv2: 'rgba(69, 65, 58, 0)',
      lineInv: 'rgba(69, 65, 58, 0)',
      line1: 'rgba(69, 65, 58, 0.10)',
      line2Thin: 'rgba(69, 65, 58, 0.12)',
      line2: 'rgba(69, 65, 58, 0.16)',
      line3: 'rgba(69, 65, 58, 0.22)',
      line4: 'rgba(69, 65, 58, 0.30)',
      lineSelected: '#8a8168',
      brandInv: '#2b2922',
      brandNew: ORANGE,
      brand: '#3f3b31',
      brandText: '#3f3b31',
      btnContrast: '#5f5a4e',
      btnElevated: '#d8d4bf',
      btnFloat: '#d8d4bf',
      btnFloatHover: '#cfcbb4',
      btnGhostBorder: '#948d79',
      btnGhostFill: '#cbc7b0',
      btnGhostHover: '#c4c0a9',
      btnInfoFill: ORANGE,
      btnInfoHover: orangeTint(0.86),
      btnPrimaryDimmed: '#c9c5ae',
      btnPrimaryFill: '#3f3b31',
      btnPrimaryHover: '#55503f',
      cardFill: '#d6d2bd',
      cardFillHover: '#cfcbb4',
      cardTile: 'rgba(216, 212, 191, 0.5)',
      chartMsg: ORANGE,
      chartSys: '#948d79',
      chartTools: '#6f6b54',
      hcBg: '#33312a',
      hcPri: '#f0ecd8',
      hcSec: '#c9c3ad',
      hcTer: '#a39c86',
      hcDone: '#b08a4a',
      hcErr: ORANGE,
      illBg: '#d8d4bf',
      illBacking: '#b9b39c',
      illDetail: '#b9b39c',
      illInset: '#cbc7b0',
      illShadow: '#cbc7b0',
      illSurface: '#cdc9b3',
      hovActive: 'rgba(69, 65, 58, 0.10)',
      hovHoverAccent: orangeTint(0.14),
      hovDanger: orangeTint(0.08),
      hovHoverSolid: '#cfcbb4',
      hovHover: 'rgba(69, 65, 58, 0.06)',
      jsonHover: 'rgba(69, 65, 58, 0.05)',
      jsonIcon: '#6f6959',
      jsonKeyword: ORANGE,
      jsonNumber: ORANGE,
      jsonProperty: '#6f5a52',
      jsonPunct: '#3f3b31',
      jsonString: ORANGE,
      labelCaption: '#786f5b',
      labelDeepDiving: ORANGE,
      labelDeepDivingShimmer: orangeTint(0.65),
      labelDimmed: '#b4ae98',
      labelOnColor: '#e8e4d0',
      labelPrimaryBluish: '#3f3b31',
      labelPrimaryDimmed: '#33312a',
      labelPrimaryForeground: '#e8e4d0',
      labelPrimaryInverted: '#e8e4d0',
      labelPrimary: '#45413a',
      labelSecondary: '#575244',
      labelShimmer: 'rgba(69, 65, 58, 0.30)',
      labelTertiary: '#5f5949',
      menuIcon: '#4a463a',
      link: ORANGE,
      mdCitation: '#c9c5ae',
      mdBanner: '#d0ccb6',
      mdBlock: '#cac6b0',
      mdSegSel: '#d8d4bf',
      mdSegUn: '#cfcbb5',
      mdInline: '#cac6b0',
      mdPlaceholder: '#cdc9b3',
      mdTag: '#cfcbb4',
      sbBg1: '#bdb9a2',
      sbBg2: '#bdb9a2',
      sbHover1: '#aca890',
      sbHover2: '#aca890',
      bizPrimary: ORANGE,
      bizTertiary: '#dcd1b8',
      diffAdd: 'rgba(95, 107, 63, 0.12)',
      diffDel: orangeTint(0.10),
      fdAddedBg: '#cbd2bb',
      fdAddedGutter: '#d3d8c4',
      fdAddedMarker: '#5f6b3f',
      fdDeletedBg: '#dfcabd',
      fdDeletedGutter: '#e7d6cc',
      fdDeletedMarker: ORANGE,
      donePrimary: '#715426',
      errPrimary: ORANGE,
      errSecondary: ORANGE,
      idle: '#bcb6a0',
      succPrimary: '#4f5a33',
      succSecondary: '#66743f',
      succTertiary: '#dbe0cb',
      warnLabel: ORANGE,
      warnPrimary: ORANGE,
      warnSecondary: ORANGE,
      warnTertiary: '#e7dcc4',
      switchThumb: '#f0ecd8',
      toastAction: ORANGE,
      toastBg: '#33312a',
      toastLabel: '#f0ecd8',
      tipBg: '#33312a',
      tipKey: '#4a473b',
      tipLabel: '#f0ecd8',
      trajectory: ORANGE,
      turnBg: '#cac6b0',
      turnBgHover: 'rgba(69, 65, 58, 0.06)',
      bubbleHi: '#bcb499',
      bubble: '#c9c2a8',
      uploadTrack: 'rgba(0, 0, 0, 0.08)',
      guideHero: '#c4c0a9',
      sidebarFlash: ORANGE,
      inputMajor: '#dcd8c3',
      loginInput: '#d6d2bd',
      menuFill: 'rgba(216, 212, 191, 0.72)',
      menuHeader: 'rgba(213, 209, 188, 0.94)',
      specificMenu: 'rgba(216, 212, 191, 0.72)',
      selector: '#cfcbb4',
      sidebarFill: '#c3bfa8',
      sidebarNavAccent: '#dcd1b8',
      sidebarNavActive: '#b8b299',
      specificTip: '#cfcbb4',
      settingsCardFill: '#cfcbb4',
      settingsCardStroke: 'rgba(69, 65, 58, 0.16)',
      focusRing: ORANGE,
      // yorha-archive derived: 0.3rem grid line, two-tone button sweep, burnt orange.
      nierGridLine: '#ccc8b1',
      nierBtnA: '#b4af9a',
      nierBtnB: '#57544a',
      nierBtnText: '#57544a',
      nierBtnTextHover: '#b4af9a',
      nierAlert: ORANGE,
      nierStrip: '#4e4b42',
      nierOlive: '#4e4b42',
      nierOliveShimmer: '#6d6959',
      fontText: "var(--dsh-font-family-text, 'Bahnschrift', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif)",
      fontCode: "var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', 'SF Mono', 'JetBrains Mono', monospace)",
      fontBrand: "'Bahnschrift', 'Montserrat', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
    };

    // Dark: an olive-black "hacking" variant that keeps the same character.
    const DARK = {
      bgBase: '#211f1a',
      bgDocPreview: '#1b1a15',
      bgDocSelection: orangeTint(0.28),
      bgPresentation: '#0f0e0b',
      labelDocPreview: '#bcb6a0',
      bgLayer1: '#2b2922',
      bgLayer2: '#333026',
      bgLayer3: '#3b382c',
      bgMask1: 'rgba(0, 0, 0, 0.5)',
      bgMask2: 'rgba(0, 0, 0, 0.2)',
      bgMask3: 'rgba(0, 0, 0, 0.48)',
      bgMaskPhoto: 'rgba(0, 0, 0, 0.86)',
      bgMaskDrop: 'rgba(30, 28, 23, 0.7)',
      bgModule: '#302d24',
      appSelFill: '#3b382c',
      appSelBorder: '#8a8168',
      bgMulti: '#2b2922',
      bgOverlay: '#3f3c30',
      bgSkeleton: 'rgba(217, 212, 192, 0.08)',
      lineInv2: 'rgba(217, 212, 192, 0.08)',
      lineInv: 'rgba(217, 212, 192, 0.06)',
      line1: 'rgba(217, 212, 192, 0.08)',
      line2Thin: 'rgba(217, 212, 192, 0.08)',
      line2: 'rgba(217, 212, 192, 0.14)',
      line3: 'rgba(217, 212, 192, 0.20)',
      line4: 'rgba(217, 212, 192, 0.28)',
      lineSelected: '#8a8168',
      brandInv: '#d9d4c0',
      brandNew: ORANGE,
      brand: '#d9d4c0',
      brandText: '#d9d4c0',
      btnContrast: '#d9d4c0',
      btnElevated: '#3b382c',
      btnFloat: '#333026',
      btnFloatHover: '#3b382c',
      btnGhostBorder: '#797263',
      btnGhostFill: '#3b382c',
      btnGhostHover: '#454237',
      btnInfoFill: ORANGE,
      btnInfoHover: orangeTint(0.86),
      btnPrimaryDimmed: '#3b382c',
      btnPrimaryFill: '#d9d4c0',
      btnPrimaryHover: '#c9c3ac',
      cardFill: '#2b2922',
      cardFillHover: '#333026',
      cardTile: 'rgba(217, 212, 192, 0.05)',
      chartMsg: ORANGE,
      chartSys: '#9c9580',
      chartTools: '#9a8f6a',
      hcBg: '#2b2922',
      hcPri: '#f0ecd8',
      hcSec: '#c9c3ad',
      hcTer: '#a39c86',
      hcDone: '#c0a15e',
      hcErr: ORANGE,
      illBg: '#2b2922',
      illBacking: '#3b382c',
      illDetail: '#797263',
      illInset: '#3b382c',
      illShadow: '#3b382c',
      illSurface: '#454237',
      hovActive: 'rgba(217, 212, 192, 0.14)',
      hovHoverAccent: orangeTint(0.20),
      hovDanger: orangeTint(0.15),
      hovHoverSolid: '#3b382c',
      hovHover: 'rgba(217, 212, 192, 0.08)',
      jsonHover: 'rgba(217, 212, 192, 0.05)',
      jsonIcon: '#9c9580',
      jsonKeyword: ORANGE,
      jsonNumber: ORANGE,
      jsonProperty: '#c9a58a',
      jsonPunct: '#d9d4c0',
      jsonString: ORANGE,
      labelCaption: '#8a8470',
      labelDeepDiving: ORANGE,
      labelDeepDivingShimmer: orangeTint(0.65),
      labelDimmed: '#4c4838',
      labelOnColor: '#e8e4d0',
      labelPrimaryBluish: '#d9d4c0',
      labelPrimaryDimmed: '#e8e4d0',
      labelPrimaryForeground: '#1b1a15',
      labelPrimaryInverted: '#26241d',
      labelPrimary: '#d9d4c0',
      labelSecondary: '#bcb6a0',
      labelShimmer: 'rgba(240, 236, 216, 0.45)',
      labelTertiary: '#9c9580',
      menuIcon: '#d9d4c0',
      link: ORANGE,
      mdCitation: '#333026',
      mdBanner: '#2b2922',
      mdBlock: '#26241d',
      mdSegSel: '#333026',
      mdSegUn: '#26241d',
      mdInline: '#333026',
      mdPlaceholder: '#302d24',
      mdTag: '#333026',
      sbBg1: '#4c4838',
      sbBg2: '#5a5540',
      sbHover1: '#5a5540',
      sbHover2: '#6a6450',
      bizPrimary: ORANGE,
      bizTertiary: '#3a332a',
      diffAdd: 'rgba(95, 120, 70, 0.16)',
      diffDel: orangeTint(0.14),
      fdAddedBg: '#2b3427',
      fdAddedGutter: '#222a1e',
      fdAddedMarker: '#6ba85a',
      fdDeletedBg: '#3a2a24',
      fdDeletedGutter: '#2b1f1a',
      fdDeletedMarker: ORANGE,
      donePrimary: '#c0a15e',
      errPrimary: ORANGE,
      errSecondary: ORANGE,
      idle: '#6a6450',
      succPrimary: '#8a9a5f',
      succSecondary: '#9cab6f',
      succTertiary: '#2f3626',
      warnLabel: ORANGE,
      warnPrimary: ORANGE,
      warnSecondary: ORANGE,
      warnTertiary: '#3a3327',
      switchThumb: '#6a6450',
      toastAction: ORANGE,
      toastBg: '#33312a',
      toastLabel: '#f0ecd8',
      tipBg: '#3a372c',
      tipKey: '#524e3f',
      tipLabel: '#f0ecd8',
      trajectory: ORANGE,
      turnBg: 'rgba(217, 212, 192, 0.08)',
      turnBgHover: 'rgba(217, 212, 192, 0.14)',
      bubbleHi: '#4a463a',
      bubble: '#333026',
      uploadTrack: 'rgba(0, 0, 0, 0.08)',
      guideHero: '#454237',
      sidebarFlash: '#d9d4c0',
      inputMajor: '#333026',
      loginInput: '#26241d',
      menuFill: 'rgba(43, 41, 34, 0.66)',
      menuHeader: 'rgba(43, 41, 34, 0.94)',
      specificMenu: 'rgba(43, 41, 34, 0.66)',
      selector: '#333026',
      sidebarFill: '#26241d',
      sidebarNavAccent: '#3a332a',
      sidebarNavActive: '#3b382c',
      specificTip: '#333026',
      settingsCardFill: '#333026',
      settingsCardStroke: 'rgba(217, 212, 192, 0.16)',
      focusRing: ORANGE,
      nierGridLine: '#322f27',
      nierBtnA: '#3b382c',
      nierBtnB: '#c9c4ae',
      nierBtnText: '#d9d4c0',
      nierBtnTextHover: '#1b1a15',
      nierAlert: ORANGE,
      nierStrip: '#2b2922',
      nierOlive: '#b9b498',
      nierOliveShimmer: '#dcd8bc',
      fontText: "var(--dsh-font-family-text, 'Bahnschrift', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif)",
      fontCode: "var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', 'SF Mono', 'JetBrains Mono', monospace)",
      fontBrand: "'Bahnschrift', 'Montserrat', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
    };

    // --- Palette -> alias-token mapping ------------------------------------
    const TOKEN_MAP = {
      '--dsw-alias-bg-base': 'bgBase',
      '--dsw-alias-bg-document-preview': 'bgDocPreview',
      '--dsw-alias-bg-document-selection': 'bgDocSelection',
      '--dsw-alias-bg-presentation-stage': 'bgPresentation',
      '--dsw-alias-label-document-preview': 'labelDocPreview',
      '--dsw-alias-bg-layer-1': 'bgLayer1',
      '--dsw-alias-bg-layer-2': 'bgLayer2',
      '--dsw-alias-bg-layer-3': 'bgLayer3',
      '--dsw-alias-bg-mask-1': 'bgMask1',
      '--dsw-alias-bg-mask-2': 'bgMask2',
      '--dsw-alias-bg-mask-3': 'bgMask3',
      '--dsw-alias-bg-mask-photo': 'bgMaskPhoto',
      '--dsw-alias-bg-mask-drop': 'bgMaskDrop',
      '--dsw-alias-bg-module-platform': 'bgModule',
      '--dsw-alias-appearance-selected-fill': 'appSelFill',
      '--dsw-alias-appearance-selected-border': 'appSelBorder',
      '--dsw-alias-bg-multi-select': 'bgMulti',
      '--dsw-alias-bg-overlay': 'bgOverlay',
      '--dsw-alias-bg-skeleton': 'bgSkeleton',
      '--dsw-alias-border-inverted2': 'lineInv2',
      '--dsw-alias-border-inverted': 'lineInv',
      '--dsw-alias-border-l1': 'line1',
      '--dsw-alias-border-l2-darkmode-thin': 'line2Thin',
      '--dsw-alias-border-l2': 'line2',
      '--dsw-alias-border-l3': 'line3',
      '--dsw-alias-border-l4': 'line4',
      '--dsw-alias-border-selected': 'lineSelected',
      '--dsw-alias-brand-primary-invert': 'brandInv',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': 'brandNew',
      '--dsw-alias-brand-primary': 'brand',
      '--dsw-alias-brand-text': 'brandText',
      '--dsw-alias-button-contrast-fill': 'btnContrast',
      '--dsw-alias-button-elevated-fill': 'btnElevated',
      '--dsw-alias-button-floating-fill': 'btnFloat',
      '--dsw-alias-button-floating-hover': 'btnFloatHover',
      '--dsw-alias-button-ghost-active-border': 'btnGhostBorder',
      '--dsw-alias-button-ghost-active-fill': 'btnGhostFill',
      '--dsw-alias-button-ghost-active-hover': 'btnGhostHover',
      '--dsw-alias-button-info-fill': 'btnInfoFill',
      '--dsw-alias-button-info-hover': 'btnInfoHover',
      '--dsw-alias-button-primary-dimmed': 'btnPrimaryDimmed',
      '--dsw-alias-button-primary-fill': 'btnPrimaryFill',
      '--dsw-alias-button-primary-hover': 'btnPrimaryHover',
      '--dsw-alias-card-fill': 'cardFill',
      '--dsw-alias-card-fill-hover': 'cardFillHover',
      '--dsw-alias-card-tile-fill': 'cardTile',
      '--dsw-alias-chart-messages': 'chartMsg',
      '--dsw-alias-chart-system': 'chartSys',
      '--dsw-alias-chart-tools': 'chartTools',
      '--dsw-alias-hovercard-bg': 'hcBg',
      '--dsw-alias-hovercard-label-primary': 'hcPri',
      '--dsw-alias-hovercard-label-secondary': 'hcSec',
      '--dsw-alias-hovercard-label-tertiary': 'hcTer',
      '--dsw-alias-hovercard-state-done': 'hcDone',
      '--dsw-alias-hovercard-state-error': 'hcErr',
      '--dsw-alias-illustration-background': 'illBg',
      '--dsw-alias-illustration-backing': 'illBacking',
      '--dsw-alias-illustration-detail': 'illDetail',
      '--dsw-alias-illustration-inset': 'illInset',
      '--dsw-alias-illustration-shadow': 'illShadow',
      '--dsw-alias-illustration-surface': 'illSurface',
      '--dsw-alias-interactive-bg-active': 'hovActive',
      '--dsw-alias-interactive-bg-hover-accent': 'hovHoverAccent',
      '--dsw-alias-interactive-bg-hover-danger': 'hovDanger',
      '--dsw-alias-interactive-bg-hover-solid': 'hovHoverSolid',
      '--dsw-alias-interactive-bg-hover': 'hovHover',
      '--dsw-alias-json-tree-hover': 'jsonHover',
      '--dsw-alias-json-tree-icon': 'jsonIcon',
      '--dsw-alias-json-tree-keyword': 'jsonKeyword',
      '--dsw-alias-json-tree-number': 'jsonNumber',
      '--dsw-alias-json-tree-property': 'jsonProperty',
      '--dsw-alias-json-tree-punctuation': 'jsonPunct',
      '--dsw-alias-json-tree-string': 'jsonString',
      '--dsw-alias-label-caption': 'labelCaption',
      '--dsw-alias-label-deep-diving': 'labelDeepDiving',
      '--dsw-alias-label-deep-diving-shimmer': 'labelDeepDivingShimmer',
      '--dsw-alias-label-dimmed': 'labelDimmed',
      '--dsw-alias-label-on-color': 'labelOnColor',
      '--dsw-alias-label-primary-bluish': 'labelPrimaryBluish',
      '--dsw-alias-label-primary-dimmed': 'labelPrimaryDimmed',
      '--dsw-alias-label-primary-foreground': 'labelPrimaryForeground',
      '--dsw-alias-label-primary-inverted': 'labelPrimaryInverted',
      '--dsw-alias-label-primary': 'labelPrimary',
      '--dsw-alias-label-secondary': 'labelSecondary',
      '--dsw-alias-label-shimmer': 'labelShimmer',
      '--dsw-alias-label-tertiary': 'labelTertiary',
      '--dsw-alias-menu-icon': 'menuIcon',
      '--dsw-alias-link': 'link',
      '--dsw-alias-markdown-citation': 'mdCitation',
      '--dsw-alias-markdown-code-block-banner': 'mdBanner',
      '--dsw-alias-markdown-code-block': 'mdBlock',
      '--dsw-alias-markdown-code-segment-selected': 'mdSegSel',
      '--dsw-alias-markdown-code-segment-unselected': 'mdSegUn',
      '--dsw-alias-markdown-inline-code': 'mdInline',
      '--dsw-alias-markdown-placeholder': 'mdPlaceholder',
      '--dsw-alias-markdown-tag': 'mdTag',
      '--dsw-alias-scrollbar-bg-l1': 'sbBg1',
      '--dsw-alias-scrollbar-bg-l2': 'sbBg2',
      '--dsw-alias-scrollbar-hover-l1': 'sbHover1',
      '--dsw-alias-scrollbar-hover-l2': 'sbHover2',
      '--dsw-alias-state-business-primary': 'bizPrimary',
      '--dsw-alias-state-business-tertiary': 'bizTertiary',
      '--dsw-alias-code-diff-added': 'diffAdd',
      '--dsw-alias-code-diff-deleted': 'diffDel',
      '--dsw-alias-file-diff-added-bg': 'fdAddedBg',
      '--dsw-alias-file-diff-added-gutter': 'fdAddedGutter',
      '--dsw-alias-file-diff-added-marker': 'fdAddedMarker',
      '--dsw-alias-file-diff-deleted-bg': 'fdDeletedBg',
      '--dsw-alias-file-diff-deleted-gutter': 'fdDeletedGutter',
      '--dsw-alias-file-diff-deleted-marker': 'fdDeletedMarker',
      '--dsw-alias-state-done-primary': 'donePrimary',
      '--dsw-alias-state-error-primary': 'errPrimary',
      '--dsw-alias-state-error-secondary': 'errSecondary',
      '--dsw-alias-state-idle-primary': 'idle',
      '--dsw-alias-state-success-primary': 'succPrimary',
      '--dsw-alias-state-success-secondary': 'succSecondary',
      '--dsw-alias-state-success-tertiary': 'succTertiary',
      '--dsw-alias-state-warn-label': 'warnLabel',
      '--dsw-alias-state-warn-primary': 'warnPrimary',
      '--dsw-alias-state-warn-secondary': 'warnSecondary',
      '--dsw-alias-state-warn-tertiary': 'warnTertiary',
      '--dsw-alias-switch-thumb': 'switchThumb',
      '--dsw-alias-toast-action': 'toastAction',
      '--dsw-alias-toast-bg': 'toastBg',
      '--dsw-alias-toast-label': 'toastLabel',
      '--dsw-alias-tooltip-bg': 'tipBg',
      '--dsw-alias-tooltip-key-bg': 'tipKey',
      '--dsw-alias-tooltip-label': 'tipLabel',
      '--dsw-alias-trajectory-accent': 'trajectory',
      '--dsw-alias-turn-trigger-bg': 'turnBg',
      '--dsw-alias-turn-trigger-bg-hover': 'turnBgHover',
      '--dsw-specific-bubble-highlight': 'bubbleHi',
      '--dsw-specific-bubble': 'bubble',
      '--dsw-specific-file-upload-track': 'uploadTrack',
      '--dsw-specific-guide-hero': 'guideHero',
      '--dsw-specific-sidebar-right-flash': 'sidebarFlash',
      '--dsw-specific-input-major': 'inputMajor',
      '--dsw-specific-login-input': 'loginInput',
      '--dsw-menu-surface-fill': 'menuFill',
      '--dsw-alias-menu-group-header-fill': 'menuHeader',
      '--dsw-specific-menu': 'specificMenu',
      '--dsw-specific-selector': 'selector',
      '--dsw-specific-sidebar-fill': 'sidebarFill',
      '--dsw-specific-sidebar-nav-item-active-accent': 'sidebarNavAccent',
      '--dsw-specific-sidebar-nav-item-active': 'sidebarNavActive',
      '--dsw-specific-tip': 'specificTip',
      '--dsw-alias-settings-card-fill': 'settingsCardFill',
      '--dsw-alias-settings-card-stroke': 'settingsCardStroke',
      '--dsw-focus-ring-color': 'focusRing',
      '--nier-grid-line': 'nierGridLine',
      '--nier-btn-a': 'nierBtnA',
      '--nier-btn-b': 'nierBtnB',
      '--nier-btn-text': 'nierBtnText',
      '--nier-btn-text-hover': 'nierBtnTextHover',
      '--nier-alert': 'nierAlert',
      '--nier-strip': 'nierStrip',
      '--nier-olive': 'nierOlive',
      '--nier-olive-shimmer': 'nierOliveShimmer',
      '--dsw-font-family': 'fontText',
      '--ds-font-family-code': 'fontCode',
      '--dsw-font-family-brand': 'fontBrand',
    };

    /** Build one scheme's token map from a palette object. */
    function schemeTokens(palette) {
      const out = {};
      for (const token of Object.keys(TOKEN_MAP)) out[token] = palette[TOKEN_MAP[token]];
      return out;
    }

    /** Build the `{ token: { light, dark } }` override layer. */
    function buildOverrideLayer() {
      const light = schemeTokens(LIGHT);
      const dark = schemeTokens(DARK);
      const layer = {};
      for (const token of Object.keys(light)) layer[token] = { light: light[token], dark: dark[token] };
      return layer;
    }

    // --- Decorative frame --------------------------------------------------
    // Values below follow yorha-archive.netlify.app: the body grid is 1px
    // #ccc8b1 lines at a 0.3rem pitch. It has to sit BEHIND glyphs, so instead
    // of an overlay it is painted as the background-image of the host's paper
    // surfaces (compiled CSS-module names of this DSH build). The sidebar's
    // own solid fill covers it, so visibility stays regional.

    // Mathematically concentric 100x100 spiral-ring SVG (centered at 50,50),
    // matching the boot splash spinner in index.js so all rings rotate as one unit.
    const SPINNER_URI = 'url("data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
      + '<circle cx="50" cy="50" r="19" fill="#e6e4d8"/>'
      + '<circle cx="50" cy="50" r="30" fill="none" stroke="#e6e4d8" stroke-width="9"/>'
      + '<path d="M87.5 50A37.5 37.5 0 1 1 50 12.5" fill="none" stroke="#e6e4d8" stroke-width="8"/>'
      + '<circle cx="50" cy="50" r="46.5" fill="none" stroke="#e6e4d8" stroke-width="3"/>'
      + '</svg>',
    ) + '")';

    // Compiled DSH 0.3.0-rc.2 class names are kept first, with structural
    // CSS-module fallbacks in case a DSH rebuild regenerates hashes.
    const CONVERSATION_ROOT_EXACT = '.an3WzG_root';
    const CONVERSATION_ROOT_STRONG = [
      CONVERSATION_ROOT_EXACT,
      '[class*="_centerCol"] [class*="_root"]:has([data-composer-seat])',
      '[class*="_root"]:has([data-composer-seat]):not(:has([data-sidebar-scrollport], [class*="_root"] [data-composer-seat]))',
    ];
    const CONVERSATION_ROOT_PROVISIONAL = '[class*="_centerCol"] > [class*="_root"]';
    const CONVERSATION_ROOT_LAST_RESORT = '[class*="_centerCol"]';
    const CONVERSATION_HOST_ATTR = 'data-nier-ascii-host';
    const CONVERSATION_ROOT = CONVERSATION_ROOT_EXACT;
    const PAPER = '.mP3x-q_frame,:where([class*="_frame"]:has([class*="_centerCol"])),.mP3x-q_centerCol,.mP3x-q_bottomRow,[class*="_centerCol"],[class*="_bottomRow"]';
    const SIDEBAR = '[data-sidebar-scrollport]';
    const SESSION_ROW = '[data-row-key^="session:"]';
    const MOVING = '.nier-position input:is(:active,[data-moving])';
    const MOVE_PANEL = '[data-shortcut-modal="settings"]:has(' + MOVING + ')';
    const SETTINGS_ACTION = '.nier-actions button,.nier-actions a.nier-star';
    const POSITION_ROW = '.nier-position .nier-time';
    const BUTTON_FILL = ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"],' + SETTINGS_ACTION + ')';
    const SWEEP_BUTTON = ':is(' + BUTTON_FILL + ',' + POSITION_ROW + ')';
    const SWEEP_ACTIVE = SWEEP_BUTTON + ':is(:hover,:where(' + POSITION_ROW + '):focus-within,:where(' + SETTINGS_ACTION + '):focus-visible):not(:disabled)';
    const FRAME_CSS = [
      '.nier-frame{position:fixed;inset:0;pointer-events:none;overflow:hidden;',
      '  animation:nier-frame-fade .9s ease both;}',
      // The host paints its own opaque `background:` shorthand on each paper
      // surface, and its Windows-titlebar variants raise that to two-class
      // specificity. A single-class `background-image` therefore loses as soon
      // as the host's stylesheet happens to load last — which is what a restart
      // can flip. PAPER's `:has()` fallback is wrapped in `:where(...)` so
      // `body.nier-theme :is(...)` keeps exact `(0,2,1)` specificity with
      // `!important` and survives any injection order.
      'body.nier-theme :is(' + PAPER + ',' + CONVERSATION_ROOT_EXACT + ',[' + CONVERSATION_HOST_ATTR + ']){',
      '  background-image:linear-gradient(to right,var(--nier-grid-line) 1px,transparent 0),',
      '  linear-gradient(to bottom,var(--nier-grid-line) 1px,transparent 0)!important;',
      '  background-size:.3rem .3rem!important;}',
      // The sticky composer seat used to paint its own opaque fade across the
      // bottom of the conversation, which hid the single grid layer. Drop that
      // fade so the one existing grid runs unchanged to the bottom edge.
      'body.nier-theme [data-composer-seat]{background-image:none!important;}',
      CONVERSATION_ROOT_EXACT + ',[' + CONVERSATION_HOST_ATTR + ']{isolation:isolate;}',
      '.nier-frame__vignette{position:absolute;inset:0;contain:strict;transform:translateZ(0);background:',
      '  radial-gradient(130% 130% at 50% 46%,transparent 56%,color-mix(in srgb,var(--dsw-alias-label-primary) 17%,transparent) 100%);}',
      '.nier-frame__boot{position:absolute;left:0;right:0;top:0;height:36%;opacity:0;',
      '  background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--dsw-alias-brand-primary-new-colorprimary-new-color) 12%,transparent),transparent);',
      '  animation:nier-frame-boot 2.6s ease-out 1 both;}',
      // A 210px strip for the flower or custom rain in the
      // top-right seat. It is mounted inside the conversation root's stacking
      // context with z-index:-1: above the base colour and grid, below the UI.
      '.nier-ascii-layer{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;}',
      '.nier-ascii{position:fixed;top:0;right:12px;bottom:0;width:210px;opacity:.55;pointer-events:none;contain:strict;transform:translateZ(0);}',
      'pre.nier-bloom{display:block;width:560px;height:624px;margin:0;padding:0;overflow:hidden;white-space:pre;',
      '  font:700 10px/12px Consolas,monospace;letter-spacing:calc(6.2px - 1ch);color:var(--nier-olive);background:none;',
      '  transform-origin:top left;transform:scale(.375,.388889);pointer-events:none;}',
      '.nier-ascii:has(> .nier-bloom){opacity:.84;}',
      '.nier-ascii .nier-bloom{position:absolute;top:var(--nier-flower-top,68px);left:0;margin:0;}',
      '.nier-sample .nier-bloom{transform-origin:center;transform:scale(.375,.388889);margin:-190px -175px;}',
      // Keep the mask hit target and the active controls, but reveal the artwork underneath.
      '[role="presentation"]:has(> [data-shortcut-modal="settings"] ' + MOVING + '){background:transparent!important;}',
      '[role="presentation"]>[aria-hidden="true"]:has(~ [data-shortcut-modal="settings"] ' + MOVING + '){opacity:0!important;backdrop-filter:none!important;}',
      // Visibility preserves layout and lets the slider rows remain visible independently.
      MOVE_PANEL + '{visibility:hidden!important;}',
      '.nier-position .nier-time{box-sizing:border-box;gap:0;flex-wrap:nowrap;align-items:stretch;margin:18px 0;border:1px solid var(--nier-olive);cursor:pointer;background:var(--nier-btn-a);color:var(--nier-btn-text);}',
      '.nier-position .nier-time span{padding:6px 12px;background:var(--nier-btn-b);color:var(--nier-btn-text-hover);}',
      '.nier-position .nier-time output{padding:6px 12px;font-variant-numeric:tabular-nums;}',
      '.nier-position .nier-time input[type=range]{min-width:0;border:none;padding:0;margin:0;appearance:none;cursor:pointer;direction:ltr;',
      '  background:linear-gradient(90deg,var(--nier-btn-b) var(--fill),var(--nier-btn-a) var(--fill));}',
      '.nier-position input[type=range]::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,var(--nier-btn-text-hover) var(--fill),var(--nier-btn-text) var(--fill));}',
      '.nier-position input[type=range]::-webkit-slider-thumb{appearance:none;width:10px;height:18px;margin-top:-8px;background:var(--nier-alert);border-radius:0;}',
      MOVE_PANEL + ' .nier-position .nier-time{visibility:visible!important;}',
      '.nier-options{padding:16px;line-height:1.6;color:var(--nier-olive);}',
      '.nier-options p{font-size:13px;margin:8px 0;}',
      '.nier-sample{display:grid;place-items:center;min-height:240px;background:var(--dsw-alias-settings-card-fill);margin:16px 0;}',
      '.nier-sample canvas{display:block;width:210px;height:210px;}',
      'body[data-ds-dark-theme] .nier-sample canvas{filter:invert(1);}',
      '.nier-time{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0;}',
      '.nier-time input{margin-left:auto;width:88px;background:transparent;border:1px solid currentColor;color:inherit;padding:4px 6px;}',
      '.nier-actions{display:flex;align-items:center;gap:18px 8px;flex-wrap:wrap;margin-bottom:18px;',
      '  --nier-selected-fill:var(--nier-btn-b);--nier-selected-ink:var(--nier-btn-text-hover);}',
      SETTINGS_ACTION + '{border:0;padding:6px 12px;cursor:pointer;overflow:visible;}',
      '.nier-project{margin:24px 0 8px;padding-top:18px;border-top:1px solid var(--nier-olive);gap:12px 18px;}',
      '.nier-project p{flex:1 1 210px;margin:0;}',
      '.nier-project a.nier-star{font-size:14px;text-decoration:none;white-space:nowrap;}',
      '.nier-actions button:disabled{cursor:default;}',
      ':is(' + SETTINGS_ACTION + '):focus-visible{outline:1px solid var(--nier-olive);outline-offset:3px;}',
      // Reverse the palette on the selected mode so it still sweeps on hover.
      '.nier-actions button[aria-pressed=true]{--nier-btn-a:var(--nier-selected-fill);--nier-btn-b:var(--dsw-alias-settings-card-fill);',
      '  --nier-rule-ink:var(--nier-olive);--nier-btn-text:var(--nier-selected-ink);--nier-btn-text-hover:var(--nier-olive);box-shadow:inset 3px 0 var(--nier-alert);}',
      // NieR-style selection pointer beside the conversation list. The
      // sessionRow keeps a 24px left lane for it, so the row's hover sweep
      // (and its 2px rules) starts after the pointer and never overlaps it.
      '.nier-pointer{position:fixed;left:0;top:0;width:22px;height:16px;z-index:30;color:var(--nier-olive);pointer-events:none;opacity:0;',
      '  transition:transform .18s cubic-bezier(.25,.8,.25,1),opacity .12s linear,color .22s ease;will-change:transform;}',
      '.nier-pointer.is-away{color:color-mix(in srgb,var(--nier-olive) 52%,transparent);',
      '  transition:transform .18s cubic-bezier(.25,.8,.25,1),opacity .12s linear,color .65s ease .15s;}',
      '.nier-pointer svg{display:block;width:100%;height:100%;}',
      '.nier-pointer__body{fill:currentColor;}',
      // Vertical double-bar motif beside the conversation list (thick 6px bar on
      // the left under the pointer tip, 4px gap under the circular cutout, and
      // thin 1.5px bar on the right). Height and transform animate smoothly on
      // initial appearance and workspace expand/collapse; `.is-instant` snaps
      // during direct scrolling or initial unroll setup.
      '.nier-rules{position:fixed;left:0;top:0;width:11.5px;height:0;z-index:29;pointer-events:none;opacity:0;',
      '  transition:height .28s cubic-bezier(.22,1,.36,1),transform .28s cubic-bezier(.22,1,.36,1),opacity .18s ease;',
      '  will-change:transform,opacity;}',
      '.nier-rules.is-instant{transition:none!important;}',
      '.nier-rules::before,.nier-rules::after{content:"";position:absolute;top:0;bottom:0;background:var(--nier-olive);opacity:.24;}',
      '.nier-rules::before{left:0;width:6px;}',
      '.nier-rules::after{left:10px;width:1.5px;}',
      '[class*="_sessionRow"]{margin-left:24px;}',
      // yorha-archive button language: square, 200%-wide two-tone gradient that
      // slides on hover, 2px rules that grow above/below (translate ±8px),
      // transition .2s linear, disabled dimmed to .6.
      `${SWEEP_BUTTON}{position:relative;border-radius:0!important;letter-spacing:.02em;}`,
      `${BUTTON_FILL}{`,
      '  background-image:linear-gradient(90deg,var(--nier-btn-a) 50%,var(--nier-btn-a) 50%,var(--nier-btn-b) 50%,var(--nier-btn-b) 100%)!important;',
      '  background-size:200% 100%!important;background-position:0 0!important;',
      '  color:var(--nier-btn-text)!important;',
      '  transition:background-position .2s linear,color .2s linear!important;}',
      `${SWEEP_BUTTON}::before,${SWEEP_BUTTON}::after{content:"";position:absolute;left:0;width:100%;height:0;`,
      '  background:var(--nier-rule-ink,var(--nier-btn-b));transition:height .2s linear,transform .2s linear;pointer-events:none;}',
      `${SWEEP_BUTTON}::before{top:0;}`,
      `${SWEEP_BUTTON}::after{bottom:0;}`,
      `${SWEEP_ACTIVE}:not(:where(${POSITION_ROW})){background-position:-100% 0!important;color:var(--nier-btn-text-hover)!important;}`,
      `${SWEEP_ACTIVE}:not(:where(${POSITION_ROW})) *{color:var(--nier-btn-text-hover)!important;}`,
      // Keep the Ctrl+N shortcut hint on the New Session button plain (no keycap boxes) and crisp against the hover sweep.
      ':is(button[class*="_newSession"],[class*="_newSessionRow"]) :is(kbd,[class*="shortcut" i],[class*="hotkey" i],[class*="kbd" i],[class*="key" i]){background:transparent!important;border:0!important;box-shadow:none!important;}',
      ':is(button[class*="_newSession"]:hover:not(:disabled) :is(kbd,[class*="shortcut" i],[class*="hotkey" i],[class*="kbd" i],[class*="key" i],[class*="hint" i],[class*="accel" i],span:last-of-type),[class*="_newSessionRow"]:hover :is(kbd,[class*="shortcut" i],[class*="hotkey" i],[class*="kbd" i])){color:var(--dsw-alias-label-primary-inverted)!important;}',
      `${SWEEP_ACTIVE}::before{height:2px;transform:translateY(-8px);}`,
      `${SWEEP_ACTIVE}::after{height:2px;transform:translateY(8px);}`,
      `${SWEEP_BUTTON}:disabled{opacity:.6!important;}`,
      // Square UI surfaces without flattening every status dot and pseudo-element.
      'body.nier-theme :where(button,input,textarea,select,[role="button"],[role="dialog"],[role="menu"],[role="menuitem"],[data-row-key],[data-avatar-status],[class*="_card"],[class*="_panel"],[class*="_popover"],[class*="_composer"]){border-radius:0!important;}',
      // DSH rounds the moving thumb and the avatar image independently of their parents.
      'body.nier-theme button[role="switch"] > span:only-child,',
      'body.nier-theme button[role="switch"] > [data-on],',
      'body.nier-theme button[role="switch"] > [data-on] > span,',
      'body.nier-theme [data-avatar-status] > img{border-radius:0!important;}',
      // The archive's two-bar ornament ($Q: 10px + 4px bars, 5px apart, #b4af9a)
      // to the left of the New Session button (a flex child, so it precedes it).
      '[class*="_newSessionRow"]::before{content:"";flex:none;width:19px;height:26px;',
      '  background:linear-gradient(to right,var(--nier-btn-a) 0 10px,transparent 10px 15px,var(--nier-btn-a) 15px 19px,transparent 19px);}',
      '[class*="_collapsed"] [class*="_newSessionRow"]::before{display:none;}',
      // A softened version of the archive title's text-shadow on the WORDMARK only:
      // shorter offset (3px 2px) and lighter ink (16%). The whale icon gets no shadow.
      '[class*="_brandName"]{filter:drop-shadow(3px 2px 0 rgba(0,0,0,.16));}',
      // NieR avatar frame: four 1px open corner brackets (middle 60% of each
      // side left blank) 2px outside the avatar, with four 1px solid corner
      // squares touching their outer vertices.
      '[data-avatar-status]{position:relative!important;border:0!important;box-sizing:border-box!important;}',
      '[data-avatar-status]::before{content:"";position:absolute;inset:-4px;z-index:1;pointer-events:none;background:',
      '  linear-gradient(90deg,var(--nier-olive) 0 20%,transparent 20% 80%,var(--nier-olive) 80% 100%) left 1px top 1px/calc(100% - 2px) 1px no-repeat,',
      '  linear-gradient(90deg,var(--nier-olive) 0 20%,transparent 20% 80%,var(--nier-olive) 80% 100%) left 1px bottom 1px/calc(100% - 2px) 1px no-repeat,',
      '  linear-gradient(180deg,var(--nier-olive) 0 20%,transparent 20% 80%,var(--nier-olive) 80% 100%) left 1px top 1px/1px calc(100% - 2px) no-repeat,',
      '  linear-gradient(180deg,var(--nier-olive) 0 20%,transparent 20% 80%,var(--nier-olive) 80% 100%) right 1px top 1px/1px calc(100% - 2px) no-repeat!important;}',
      // Transcript thinking indicator: olive canvas ink and olive label.
      '[data-chat-running]{color:var(--nier-olive)!important;',
      '  --dsw-alias-label-shimmer:var(--nier-olive-shimmer)!important;}',
      '[data-chat-running] [class*="_runningText"],',
      '[data-chat-running] [class*="_runningIcon"]{color:var(--nier-olive)!important;}',
      // Sidebar conversation rows and secondary menus (settings nav, popup menus):
      // the same two-tone sweep + 2px hover rules.
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]){position:relative;',
      '  background-image:linear-gradient(90deg,transparent 50%,var(--nier-btn-b) 50%,var(--nier-btn-b) 100%)!important;',
      '  background-size:200% 100%!important;background-position:0 0!important;',
      '  transition:background-position .2s linear,color .2s linear!important;}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::before,:is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::after{content:"";position:absolute;left:0;width:100%;height:0;',
      '  background:var(--nier-btn-b);transition:height .2s linear,transform .2s linear;pointer-events:none;}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::before{top:0;}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::after{bottom:0;}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]):hover{background-position:-100% 0!important;color:var(--nier-btn-text-hover)!important;}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]):hover *{color:var(--nier-btn-text-hover)!important;}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]):hover::before{height:2px;transform:translateY(-8px);}',
      ':is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]):hover::after{height:2px;transform:translateY(8px);}',
      // Sidebar "ongoing" indicator: single mathematically concentric vector SVG
      // on ::before (matching index.js) rotating around exact (50%, 50%) so rings
      // and arc never misalign or wobble.
      '[class*="_spinner"][data-state="ongoing"]{position:relative!important;box-sizing:border-box!important;border:0!important;padding:0!important;',
      '  overflow:visible!important;border-radius:0!important;background:none!important;animation:none!important;',
      '  filter:drop-shadow(0 0 .45px rgba(24,23,19,.85));}',
      '[class*="_spinner"][data-state="ongoing"]::before{content:""!important;display:block!important;position:absolute!important;inset:0!important;',
      '  width:100%!important;height:100%!important;margin:0!important;padding:0!important;border:0!important;pointer-events:none;',
      `  background:${SPINNER_URI} center/contain no-repeat!important;`,
      '  animation:nier-ring-turn .82s linear infinite!important;transform-origin:50% 50%!important;}',
      '[class*="_spinner"][data-state="ongoing"]::after{content:none!important;display:none!important;}',
      '[class*="_spinner"][data-state="ongoing"] [class*="_spinnerTrack"],',
      '[class*="_spinner"][data-state="ongoing"] [class*="_spinnerRotor"]{display:none!important;}',
      '@keyframes nier-ring-turn{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
      '.nier-theme ::selection{background:color-mix(in srgb,var(--dsw-alias-brand-primary-new-colorprimary-new-color) 30%,transparent);',
      '  color:var(--dsw-alias-label-primary);}',
      '@keyframes nier-frame-fade{from{opacity:0}to{opacity:1}}',
      '@keyframes nier-frame-boot{0%{transform:translateY(-100%);opacity:0}9%{opacity:.8}',
      '  26%{opacity:0;transform:translateY(220%)}100%{opacity:0;transform:translateY(220%)}}',
      '@media (prefers-reduced-motion:reduce){.nier-frame{animation:none!important}',
      '  .nier-frame__boot{animation:none!important;display:none}',
      '  .nier-pointer,.nier-rules{transition:none!important}',
      `  ${SWEEP_BUTTON},${SWEEP_BUTTON}::before,${SWEEP_BUTTON}::after{transition:none!important}`,
      '  :is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]),:is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::before,:is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::after{transition:none!important}',
      '  [class*="_spinner"][data-state="ongoing"],[class*="_spinner"][data-state="ongoing"]::before,[class*="_spinner"][data-state="ongoing"]::after{animation:none!important}}',
    ].join('\n');

    const ASCII_RAIN_GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>\\/|[]{}()=+*#%$&@?!';

    /** Read the active deep-olive ink written by the theme token layer. */
    function readNierOlive() {
      const value = window.getComputedStyle(document.body).getPropertyValue('--nier-olive').trim();
      return value || '#4e4b42';
    }

    function hasClassToken(element, token) {
      return typeof element?.className === 'string' && element.className.indexOf(token) !== -1;
    }

    function safeQuery(root, selector) {
      if (!root || typeof root.querySelector !== 'function') return null;
      try {
        return root.querySelector(selector);
      } catch {
        return null;
      }
    }

    function safeMatches(el, selector) {
      if (!el || typeof el.matches !== 'function') return false;
      try {
        return el.matches(selector);
      } catch {
        return false;
      }
    }

    function hasElementNode(list) {
      if (!list) return false;
      for (let i = 0; i < list.length; i += 1) {
        if (list[i].nodeType === 1) return true;
      }
      return false;
    }

    function hasChildListElementMutation(mutations) {
      if (!mutations) return true;
      for (let i = 0; i < mutations.length; i += 1) {
        const m = mutations[i];
        if (m.type === 'childList' && (hasElementNode(m.addedNodes) || hasElementNode(m.removedNodes))) {
          return true;
        }
      }
      return false;
    }

    /**
     * Resolve the conversation container by strict priority tier even if DSH
     * regenerates CSS-module hashes, preventing provisional containers (such as
     * a dialog directly inside `_centerCol`) from shadowing the real root.
     */
    function resolveConversationRoot(doc = document) {
      for (let i = 0; i < CONVERSATION_ROOT_STRONG.length; i += 1) {
        const match = safeQuery(doc, CONVERSATION_ROOT_STRONG[i]);
        if (match) return { el: match, tier: i, primary: true };
      }
      const centerCol = safeQuery(doc, CONVERSATION_ROOT_LAST_RESORT);
      const seat = safeQuery(doc, '[data-composer-seat]');
      if (seat) {
        let cur = seat.parentElement;
        let candidate = null;
        const insideCenterCol = Boolean(centerCol && typeof centerCol.contains === 'function' && centerCol.contains(seat));
        while (cur && cur !== doc.body && cur !== doc.documentElement) {
          if (insideCenterCol && cur === centerCol) break;
          if (safeMatches(cur, SIDEBAR) || safeQuery(cur, SIDEBAR)) break;
          if (hasClassToken(cur, '_root')) {
            if (insideCenterCol) {
              candidate = cur;
            } else if (!candidate) {
              candidate = cur;
            }
          }
          cur = cur.parentElement;
        }
        if (candidate) return { el: candidate, tier: 3, primary: true };
      }
      const provisional = safeQuery(doc, CONVERSATION_ROOT_PROVISIONAL);
      if (provisional) return { el: provisional, tier: 4, primary: false };
      return centerCol ? { el: centerCol, tier: 5, primary: false } : { el: null, tier: Infinity, primary: false };
    }

    // --- Shared ref-counted DOM & theme observer hubs ----------------------
    const bodyThemeListeners = new Set();
    let bodyThemeObserver = null;

    function notifyBodyTheme() {
      for (const fn of Array.from(bodyThemeListeners)) fn();
    }

    function subscribeBodyTheme(fn) {
      if (typeof fn !== 'function') return () => {};
      bodyThemeListeners.add(fn);
      if (!bodyThemeObserver && document.body && typeof MutationObserver === 'function') {
        bodyThemeObserver = new MutationObserver(notifyBodyTheme);
        bodyThemeObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ['data-ds-dark-theme', 'style'],
        });
      }
      return () => {
        bodyThemeListeners.delete(fn);
        if (bodyThemeListeners.size === 0 && bodyThemeObserver) {
          bodyThemeObserver.disconnect();
          bodyThemeObserver = null;
        }
      };
    }

    const SIDEBAR_ROLE_ATTR = 'data-sidebar-scrollport';
    const COMPOSER_SEAT_ATTR = 'data-composer-seat';
    const STRUCTURAL_BODY_ATTRS = [SIDEBAR_ROLE_ATTR, COMPOSER_SEAT_ATTR];
    const ACTIVITY_ATTRS = [
      'data-process-activity',
      'data-chat-flow-kind',
      'data-state',
      'data-active',
      'data-streaming',
      'data-shimmer',
    ];
    const BODY_DOM_ATTRS = [...ACTIVITY_ATTRS, ...STRUCTURAL_BODY_ATTRS];
    const bodyDomListeners = new Map();
    let bodyDomObserver = null;
    let bodyDomHasAttrs = null;

    function notifyBodyDom(mutations) {
      for (const fn of Array.from(bodyDomListeners.keys())) fn(mutations);
    }

    function syncBodyDomObserver() {
      if (!document.body || typeof MutationObserver !== 'function') return;
      if (bodyDomListeners.size === 0) {
        if (bodyDomObserver) {
          bodyDomObserver.disconnect();
          bodyDomObserver = null;
        }
        bodyDomHasAttrs = null;
        return;
      }
      let needAttrs = false;
      for (const opts of bodyDomListeners.values()) {
        if (opts.attributes) {
          needAttrs = true;
          break;
        }
      }
      if (bodyDomObserver && needAttrs === bodyDomHasAttrs) return;
      if (!bodyDomObserver) {
        bodyDomObserver = new MutationObserver(notifyBodyDom);
      }
      // Update registration via observe() without disconnecting so queued records are preserved.
      bodyDomHasAttrs = needAttrs;
      bodyDomObserver.observe(document.body, needAttrs
        ? { childList: true, subtree: true, attributes: true, attributeFilter: BODY_DOM_ATTRS }
        : { childList: true, subtree: true, attributes: true, attributeFilter: STRUCTURAL_BODY_ATTRS });
    }

    function subscribeBodyDom(fn, { attributes = false } = {}) {
      if (typeof fn !== 'function') return () => {};
      bodyDomListeners.set(fn, { attributes: Boolean(attributes) });
      syncBodyDomObserver();
      return () => {
        bodyDomListeners.delete(fn);
        syncBodyDomObserver();
      };
    }

    const SIDEBAR_ATTRS = [
      'aria-selected',
      'data-row-key',
      'aria-expanded',
      'class',
      'style',
      'hidden',
      'data-state',
    ];
    const SIDEBAR_ANCESTOR_ATTRS = ['class', 'style', 'hidden', 'data-state'];
    const sidebarListeners = new Set();
    let currentSidebar = null;
    let currentSidebarParent = null;
    let currentSidebarContent = null;
    let currentSidebarAncestors = [];
    let sidebarObserved = false;
    let sidebarActive = false;
    let sidebarObserver = null;
    let sidebarResizeObserver = null;
    let unsubSidebarBodyDom = null;

    function notifySidebar(event) {
      for (const fn of Array.from(sidebarListeners)) fn(event);
    }

    function isSidebarRoleMutation(mutations) {
      if (!mutations) return false;
      for (let i = 0; i < mutations.length; i += 1) {
        const m = mutations[i];
        if (m.type === 'attributes' && m.attributeName === SIDEBAR_ROLE_ATTR) return true;
      }
      return false;
    }

    function isStructuralRoleMutation(mutations) {
      if (!mutations) return false;
      for (let i = 0; i < mutations.length; i += 1) {
        const m = mutations[i];
        if (m.type === 'attributes'
          && (m.attributeName === SIDEBAR_ROLE_ATTR || m.attributeName === COMPOSER_SEAT_ATTR)) {
          return true;
        }
      }
      return false;
    }

    function affectsSidebarAncestry(mutations, sp) {
      if (!mutations || !sp) return false;
      for (let i = 0; i < mutations.length; i += 1) {
        const m = mutations[i];
        if (m.type !== 'childList' || !m.target) continue;
        if (!hasElementNode(m.addedNodes) && !hasElementNode(m.removedNodes)) continue;
        const t = m.target;
        if (t !== sp && typeof t.contains === 'function' && t.contains(sp)) return true;
      }
      return false;
    }

    function collectSidebarAncestors(sp) {
      const ancestors = [];
      let cur = sp ? sp.parentElement : null;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        ancestors.push(cur);
        cur = cur.parentElement;
      }
      return ancestors;
    }

    function sameNodeList(a, b) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i += 1) {
        if (a[i] !== b[i]) return false;
      }
      return true;
    }

    function syncSidebar() {
      const next = safeQuery(document, SIDEBAR);
      const nextParent = next && next.parentElement
        && next.parentElement !== document.body && next.parentElement !== document.documentElement
        ? next.parentElement
        : null;
      const nextContent = next ? (next.firstElementChild || null) : null;
      const nextAncestors = collectSidebarAncestors(next);
      const sameAncestors = sameNodeList(nextAncestors, currentSidebarAncestors);
      if (next === currentSidebar && nextParent === currentSidebarParent
        && nextContent === currentSidebarContent && sameAncestors && (!next || sidebarObserved)) {
        return { changed: false, rebound: false };
      }
      const changed = next !== currentSidebar;
      const needMutationRebind = changed || !sidebarObserved || !sameAncestors;
      currentSidebar = next || null;
      currentSidebarParent = nextParent;
      currentSidebarContent = nextContent;
      currentSidebarAncestors = nextAncestors;
      if (needMutationRebind && sidebarObserver) {
        sidebarObserver.disconnect();
        sidebarObserved = false;
        if (currentSidebar) {
          sidebarObserver.observe(currentSidebar, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: SIDEBAR_ATTRS,
          });
          for (let i = 0; i < currentSidebarAncestors.length; i += 1) {
            sidebarObserver.observe(currentSidebarAncestors[i], {
              attributes: true,
              attributeFilter: SIDEBAR_ANCESTOR_ATTRS,
            });
          }
          sidebarObserved = true;
        }
      }
      if (sidebarResizeObserver) {
        sidebarResizeObserver.disconnect();
        if (currentSidebar) {
          sidebarResizeObserver.observe(currentSidebar);
          if (currentSidebarParent) sidebarResizeObserver.observe(currentSidebarParent);
          if (currentSidebarContent) sidebarResizeObserver.observe(currentSidebarContent);
        }
      }
      return { changed, rebound: true };
    }

    function getSidebar() {
      const stale = !currentSidebar || !currentSidebar.isConnected
        || (typeof currentSidebar.hasAttribute === 'function' && !currentSidebar.hasAttribute(SIDEBAR_ROLE_ATTR));
      if (stale) {
        if (sidebarListeners.size > 0) {
          if (syncSidebar().changed) notifySidebar({ type: 'sidebar-change', sidebar: currentSidebar });
          return currentSidebar;
        }
        currentSidebar = safeQuery(document, SIDEBAR);
      }
      return currentSidebar;
    }

    const onSidebarScroll = (event) => {
      const t = event.target;
      const sp = currentSidebar;
      if (sp && t !== document && t !== sp
        && !(t && typeof t.contains === 'function' && t.contains(sp))) {
        return;
      }
      notifySidebar({ type: 'scroll', sidebar: sp });
    };

    const onSidebarResize = () => {
      notifySidebar({ type: 'resize', sidebar: currentSidebar });
    };

    const onSidebarVisibility = () => {
      if (document.hidden) return;
      if (syncSidebar().changed) {
        notifySidebar({ type: 'sidebar-change', sidebar: currentSidebar });
      } else {
        notifySidebar({ type: 'visibility', sidebar: currentSidebar });
      }
    };

    const onSidebarTransitionEnd = (event) => {
      const sp = currentSidebar;
      const t = event.target;
      if (!sp || !t) return;
      if (t === sp
        || (typeof sp.contains === 'function' && sp.contains(t))
        || (typeof t.contains === 'function' && t.contains(sp))) {
        notifySidebar({ type: 'transition', sidebar: sp });
      }
    };

    const onSidebarFontLoad = () => {
      if (currentSidebar) notifySidebar({ type: 'layout', sidebar: currentSidebar });
    };

    function startSidebarHub() {
      if (sidebarActive) return;
      sidebarActive = true;
      if (typeof MutationObserver === 'function') {
        sidebarObserver = new MutationObserver(() => {
          if (currentSidebar && (currentSidebar.firstElementChild || null) !== currentSidebarContent) {
            syncSidebar();
          }
          notifySidebar({ type: 'mutation', sidebar: currentSidebar });
        });
      }
      if (typeof ResizeObserver === 'function') {
        sidebarResizeObserver = new ResizeObserver(() => {
          notifySidebar({ type: 'resize', sidebar: currentSidebar });
        });
      }
      // Subscribe to bodyDomHub first so sidebarObserver binds last when present.
      unsubSidebarBodyDom = subscribeBodyDom((mutations) => {
        if (!mutations) {
          if (syncSidebar().changed) {
            notifySidebar({ type: 'sidebar-change', sidebar: currentSidebar });
          } else {
            notifySidebar({ type: 'mutation', sidebar: currentSidebar });
          }
          return;
        }
        if (!hasChildListElementMutation(mutations) && !isSidebarRoleMutation(mutations)) return;
        const { changed, rebound } = syncSidebar();
        if (changed) {
          notifySidebar({ type: 'sidebar-change', sidebar: currentSidebar });
        } else if (rebound || affectsSidebarAncestry(mutations, currentSidebar)) {
          notifySidebar({ type: 'layout', sidebar: currentSidebar });
        }
      });
      syncSidebar();
      document.addEventListener('scroll', onSidebarScroll, { capture: true, passive: true });
      window.addEventListener('resize', onSidebarResize);
      document.addEventListener('visibilitychange', onSidebarVisibility);
      document.addEventListener('transitionend', onSidebarTransitionEnd, true);
      document.addEventListener('animationend', onSidebarTransitionEnd, true);
      if (typeof document.fonts?.addEventListener === 'function') {
        document.fonts.addEventListener('loadingdone', onSidebarFontLoad);
      }
    }

    function stopSidebarHub() {
      if (!sidebarActive) return;
      sidebarActive = false;
      document.removeEventListener('scroll', onSidebarScroll, { capture: true, passive: true });
      window.removeEventListener('resize', onSidebarResize);
      document.removeEventListener('visibilitychange', onSidebarVisibility);
      document.removeEventListener('transitionend', onSidebarTransitionEnd, true);
      document.removeEventListener('animationend', onSidebarTransitionEnd, true);
      if (typeof document.fonts?.removeEventListener === 'function') {
        document.fonts.removeEventListener('loadingdone', onSidebarFontLoad);
      }
      if (sidebarObserver) {
        sidebarObserver.disconnect();
        sidebarObserver = null;
      }
      if (sidebarResizeObserver) {
        sidebarResizeObserver.disconnect();
        sidebarResizeObserver = null;
      }
      if (unsubSidebarBodyDom) {
        unsubSidebarBodyDom();
        unsubSidebarBodyDom = null;
      }
      currentSidebar = null;
      currentSidebarParent = null;
      currentSidebarContent = null;
      currentSidebarAncestors = [];
      sidebarObserved = false;
    }

    function subscribeSidebar(fn) {
      if (typeof fn !== 'function') return () => {};
      sidebarListeners.add(fn);
      if (sidebarListeners.size === 1) startSidebarHub();
      return () => {
        sidebarListeners.delete(fn);
        if (sidebarListeners.size === 0) stopSidebarHub();
      };
    }

    // Only the converted grid is persisted. The source bitmap never leaves this tab.
    const ART_KEY = 'dsh-theme-nier.art.v1';
    const ART_PREVIEW = 'dsh-theme-nier:position-preview';
    let previewingPosition = false;
    function previewPosition(active) {
      if (active === previewingPosition) return;
      previewingPosition = active;
      window.dispatchEvent(new Event(ART_PREVIEW));
    }
    const ART_CHANGE = 'dsh-theme-nier:art';
    const SHADES = ' .:-=+*#%@';
    const COLS = 60;
    const ROWS = 30;

    const DEFAULT_SECONDS = 60;
    const MAX_SECONDS = 86400;
    const validSeconds = n => Number.isInteger(n) && n >= 1 && n <= MAX_SECONDS;

    function validGrid(rows) {
      return Array.isArray(rows) && rows.length === ROWS &&
        rows.every(row => typeof row === 'string' && row.length === COLS &&
          [...row].every(ch => SHADES.includes(ch))) && rows.some(row => row.trim());
    }

    const POSITIONS = ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'custom'];
    const percent = (n, fallback) => Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback;

    // Presets keep the original inset. Custom coordinates span the full travel.
    function placement(position, x, y) {
      const custom = position === 'custom';
      const horizontal = custom ? x : position.endsWith('left') ? 0 : 100;
      const vertical = custom ? y : position.startsWith('top') ? 0 : 100;
      const inset = (axis, size, margin) => {
        const distance = 'max(0px, 100% - ' + size + 'px)';
        if (custom) return 'calc(' + distance + ' * ' + axis / 100 + ')';
        return axis ? 'max(0px, 100% - ' + (size + margin) + 'px)' : 'min(' + margin + 'px, ' + distance + ')';
      };
      return {
        style: { left: inset(horizontal, 210, 12), right: 'auto', '--nier-flower-top': inset(vertical, 243, 68) },
        rainY: height => {
          const travel = Math.max(0, height - ROWS * 7);
          return custom ? travel * vertical / 100 : vertical ? Math.max(0, travel - 80) : Math.min(80, travel);
        },
      };
    }

    function readArt() {
      let value;
      try {
        value = JSON.parse(window.localStorage.getItem(ART_KEY));
      } catch { /* Invalid or unavailable storage falls back to the flower. */ }
      // Older installations stored one grid under rows.
      const grids = Array.isArray(value?.images) ? value.images : [value?.rows];
      const images = grids.filter(validGrid);
      return {
        position: POSITIONS.includes(value?.position) ? value.position : 'top-right',
        x: percent(value?.x, 100), y: percent(value?.y, 0),
        images, rain: images.length > 0 && value.rain === true,
        interval: validSeconds(value?.interval) ? value.interval : DEFAULT_SECONDS,
        rotation: validSeconds(value?.rotation) ? value.rotation : DEFAULT_SECONDS,
      };
    }

    // Each missed round adds one ticket. The current image gets none.
    function createPicker(count) {
      const weights = Array(count).fill(1);
      weights[0] = 0;
      return (random = Math.random) => {
        if (count <= 1) return 0;
        let roll = random() * weights.reduce((sum, n) => sum + n, 0);
        const picked = weights.findIndex(weight => (roll -= weight) < 0);
        for (let i = 0; i < count; i++) weights[i] = i === picked ? 0 : weights[i] + 1;
        return picked;
      };
    }

    function useArt() {
      const [art, setArt] = React.useState(readArt);
      React.useEffect(() => {
        const sync = e => {
          if (e?.type === 'storage' && e.key != null && e.key !== ART_KEY) return;
          const next = readArt();
          setArt(prev => JSON.stringify(prev.images) === JSON.stringify(next.images)
            ? { ...next, images: prev.images } : next);
        };
        window.addEventListener(ART_CHANGE, sync);
        window.addEventListener('storage', sync);
        sync();
        return () => {
          window.removeEventListener(ART_CHANGE, sync);
          window.removeEventListener('storage', sync);
        };
      }, []);
      return art;
    }

    // Sample the border to distinguish light backgrounds from light subjects.
    function toAscii(pixels, w, h) {
      const tones = [];
      let border = 0, count = 0, transparent = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const luma = (pixels[i] * .2126 + pixels[i+1] * .7152 + pixels[i+2] * .0722) / 255;
          const alpha = pixels[i+3] / 255;
          tones.push({ luma, alpha });
          if (!x || !y || x === w-1 || y === h-1) {
            border += luma * alpha;
            transparent += 1 - alpha;
            count++;
          }
        }
      }
      const silhouette = transparent > count * .5;
      const invert = border > (count - transparent) * .5;
      const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(' '));
      const left = Math.floor((COLS - w) / 2), top = Math.floor((ROWS - h) / 2);
      tones.forEach(({ luma, alpha }, i) => {
        const ink = silhouette ? .32 + .68 * (1 - luma) : invert ? 1 - luma : luma;
        grid[top + Math.floor(i / w)][left + i % w] = SHADES[Math.round(ink * alpha * (SHADES.length - 1))];
      });
      return grid.map(row => row.join(''));
    }

    async function convertImage(file) {
      const bitmap = await window.createImageBitmap(file);
      try {
        const scale = Math.min(COLS / bitmap.width, ROWS * 2 / bitmap.height);
        const canvas = document.createElement('canvas');
        const w = Math.max(1, Math.round(bitmap.width * scale));
        const h = Math.max(1, Math.round(bitmap.height * scale / 2));
        // Sample square pixels first. Filtering straight to non-square cells
        // gives horizontal and vertical edges different halos in Chromium.
        canvas.width = w;
        canvas.height = h * 2;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(bitmap, 0, 0, w, h * 2);
        const pixels = ctx.getImageData(0, 0, w, h * 2).data;
        for (let i = 0; i < w * h; i++) {
          const a = 4 * (i + Math.floor(i / w) * w), b = a + 4 * w;
          const alpha = pixels[a+3] + pixels[b+3];
          for (let k = 0; k < 3; k++) {
            pixels[i*4+k] = alpha ? (pixels[a+k] * pixels[a+3] + pixels[b+k] * pixels[b+3]) / alpha : 0;
          }
          pixels[i*4+3] = alpha / 2;
        }
        return toAscii(pixels, w, h);
      } finally {
        bitmap.close();
      }
    }

    // Project a sampled flower onto a 90 x 52 character grid. Positive Z faces
    // the camera. Tilt the whole projected axis clockwise before scaling to rectangular cells.
    function createFlowerRenderer() {
      const cols = 90, rows = 52;
      const points = [];
      const { sin, cos, PI, floor } = Math;
      // Radius, tip height, arch, edge twist, half-width and sweep.
      const petals = [
        [73, 62, 6, 6, 25, -.13],
        [86, 27, 10, -10, 27, .10],
        [91, -6, 12, -9, 26, -.08],
        [87, 31, 7, 12, 23, .14],
        [80, 47, 9, 7, 24, -.08],
      ];
      petals.forEach(([radius, height, arch, twist, halfWidth, sweep], i) => {
        const angle = i * 2 * PI / petals.length - PI / 2 - .13;
        for (let k = 0; k <= 112; k++) {
          const t = k / 112;
          const a = angle + sweep * t * t;
          const wave = sin(PI * t);
          const width = halfWidth * Math.pow(wave, .77) * (.52 + .96 * t) * (1 - .36 * t ** 7);
          for (let j = -32; j <= 32; j++) {
            const u = j / 32;
            const side = width * u;
            const r = radius * t ** 1.13 - 4 * u * u * wave;
            const fold = (5 * u * u + .85 * cos(9 * u) + twist * u * (1.6 * t)) * wave;
            const y = height * t + arch * wave + 9 * (1 - t) + fold;
            const vein = Math.cos(u * 18 + t) * .055 + (Math.abs(u) < .055 ? .17 : 0);
            const shade = .48 + .35 * t + .25 * u + vein + .07 * sin(i * 5);
            points.push(r * cos(a) - side * sin(a), y, r * sin(a) + side * cos(a),
              shade, i + 1);
          }
        }
      });
      for (let i = 0; i < 7; i++) {
        const a = i * PI / 3;
        for (let k = 0; k <= 70; k++) {
          const t = k / 70, r = i === 6 ? 0 : 10 * t * t;
          const y = 10 + t * (i === 6 ? 21 : 15 + 3 * sin(i * 7));
          const w = k > 63 ? 2.3 : .85;
          for (let j = -4; j <= 4; j++) {
            points.push(r * cos(a) + w * cos(j), y, r * sin(a) + 4 * t + w * sin(j),
              k > 63 ? 1 : .28, 8);
          }
        }
      }
      const tilt = PI / 6;
      const right = sin(tilt), up = cos(tilt);
      // View the open corolla from above so the five blades stay distinct.
      const pitch = PI * .16;
      const lift = sin(pitch), facing = cos(pitch);
      const centerX = 41, centerY = 28;
      const model = new Float32Array(points);
      const depth = new Float32Array(cols * rows);
      const surface = new Uint8Array(depth.length);
      const ink = new Float32Array(depth.length);
      const glyphs = ' .:-=+*x#%@';
      return angle => {
        depth.fill(-Infinity);
        surface.fill(0);
        const c = cos(angle), s = sin(angle);
        for (let i = 0; i < model.length; i += 5) {
          const x = model[i] * c - model[i+2] * s;
          const z = model[i] * s + model[i+2] * c;
          const height = model[i+1] * facing - lift * z;
          const distance = model[i+1] * lift + facing * z;
          const col = floor(centerX + (x * up + height * right) / 2.22);
          const row = floor(centerY + (x * right - height * up) / 4.44);
          if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
          const p = row * cols + col;
          if (distance > depth[p]) {
            depth[p] = distance;
            surface[p] = model[i+4];
            ink[p] = model[i+3] + z * .001;
          }
        }
        let output = '';
        for (let y = 0; y < rows; y++) {
          const along = (y + .5 - centerY) / up;
          // A short taper with a flared calyx and a gently swept tip.
          const t = Math.max(0, along / 17);
          const stem = centerX - .5 - 2 * along * right - 4.5 * t * t;
          const radius = .59 + .91 * (1 - t) + 2.6 * Math.max(0, 1 - Math.abs(along + 1) / 4);
          // Read the grid right to left and mirror the diagonal stem glyph.
          for (let x = cols - 1; x >= 0; x--) {
            const p = y * cols + x;
            const id = surface[p];
            const stalk = along >= -3 && along <= 17 && Math.abs(x - stem) < radius;
            if (stalk && depth[p] < 0) {
              output += t < .16 && x >= stem ? '#' : '\\';
            } else if (id) {
              const edge = surface[p-1] !== id || surface[p+1] !== id ||
                surface[p-cols] !== id || surface[p+cols] !== id;
              const value = edge && id !== 8 ? (surface[p+cols] ? .24 : .85) : ink[p];
              output += glyphs[Math.max(1, Math.min(10, Math.round(value * 10)))];
            } else output += ' ';
          }
          if (y < rows - 1) output += '\n';
        }
        return output;
      };
    }

    function Flower({ rotation = DEFAULT_SECONDS } = {}) {
      const ref = React.useRef(null);
      React.useEffect(() => {
        const el = ref.current;
        const render = createFlowerRenderer();
        const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        const period = rotation * 1000;
        // Keep 24 fps through the default speed, then scale with angular velocity.
        const tickMs = Math.min(1000, Math.max(1000 / 24, period / (DEFAULT_SECONDS * 24)));
        let timer, phase = 0, last, lastFrame;
        const tick = () => {
          const now = performance.now();
          phase = (phase + now - last) % period;
          last = now;
          const frame = render(phase * 2 * Math.PI / period);
          if (lastFrame !== frame) {
            el.textContent = frame;
            lastFrame = frame;
          }
        };
        const sync = () => {
          window.clearInterval(timer);
          if (document.hidden) return;
          if (motion?.matches) phase = 0;
          last = performance.now();
          tick();
          if (!motion?.matches) timer = window.setInterval(tick, tickMs);
        };
        sync();
        motion?.addEventListener('change', sync);
        document.addEventListener('visibilitychange', sync);
        return () => {
          window.clearInterval(timer);
          motion?.removeEventListener('change', sync);
          document.removeEventListener('visibilitychange', sync);
        };
      }, [rotation]);
      return h('pre', { ref, className: 'nier-bloom', 'aria-hidden': true });
    }

    function Artwork() {
      const { rain, images, rotation, interval, position, x, y } = useArt();
      return rain ? h(YorhaAscii, { images, interval, position, x, y }) :
        h('div', { className: 'nier-ascii', style: placement(position, x, y).style, 'aria-hidden': true }, h(Flower, { rotation }));
    }

    // The live renderer positions glyphs individually. Do the same in Settings
    // so fallback font metrics cannot squeeze or stretch the 210px square.
    function ArtPreview({ rows }) {
      const ref = React.useRef(null);
      React.useEffect(() => {
        const ctx = ref.current.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, 420, 420);
        ctx.font = '700 12px "Cascadia Code", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        rows.forEach((row, y) => {
          for (let x = 0; x < row.length; x++) {
            if (row[x] !== ' ') ctx.fillText(row[x], x * 7 + 3.5, y * 14 + 7);
          }
        });
      }, [rows]);
      return h('canvas', { ref, width: 420, height: 420, 'aria-hidden': true });
    }

    const ART_MESSAGES = {
      zh: {
        heading: "装饰",
        position: "装饰位置", positions: ["左上","右上","左下","右下","自定义"],
        horizontal: "水平", vertical: "垂直",
        flower: "旋转白花",
        rain: "字符雨",
        add: "添加图片",
        previous: "上一张",
        next: "下一张",
        remove: "移除这张",
        interval: "字符画刷新间隔",
        rotation: "白花旋转一圈",
        seconds: "秒",
        busy: "正在转换…",
        invalid: "请输入 1 到 86400 之间的整数秒。",
        storage: "无法保存，请检查本地存储空间和权限。",
        skipped: "已添加 {n} 张，跳过重复、空白、超限或不支持的图片。",
        timing: "图案成形后开始计时，多张图片随机轮换，不连续重复。旋转用时越长，白花转得越慢。",
        privacy: "可多选 PNG、JPEG、WebP，每张最大 5 MB。只在本机保存字符画，不上传原图。移除最后一张会恢复白花。",
        support: "喜欢这个主题？欢迎在仓库页点击 Star 支持项目。",
        star: "去 GitHub 点星",
      },
      en: {
        heading: "Decoration",
        position: "Position", positions: ["Top left","Top right","Bottom left","Bottom right","Custom"],
        horizontal: "Horizontal", vertical: "Vertical",
        flower: "Spinning flower",
        rain: "ASCII rain",
        add: "Add images",
        previous: "Previous",
        next: "Next",
        remove: "Remove image",
        interval: "ASCII refresh interval",
        rotation: "Time per flower rotation",
        seconds: "s",
        busy: "Converting…",
        invalid: "Enter whole seconds from 1 to 86400.",
        storage: "Check local storage space and permissions.",
        skipped: "Added {n}. Skipped duplicate, empty, oversized or unsupported images.",
        timing: "The timer starts after the rain settles. Multiple images rotate randomly without consecutive repeats. Longer turns slow the flower.",
        privacy: "Select one or more PNG, JPEG or WebP images up to 5 MB each. Only ASCII grids are stored locally. Removing the last image restores the flower.",
        support: "Enjoy the theme? Click Star on the repository page to support it.",
        star: "Star on GitHub",
      },
      ja: {
        heading: "装飾",
        position: "表示位置", positions: ["左上","右上","左下","右下","カスタム"],
        horizontal: "水平", vertical: "垂直",
        flower: "回転する白い花",
        rain: "文字の雨",
        add: "画像を追加",
        previous: "前へ",
        next: "次へ",
        remove: "画像を削除",
        interval: "文字絵の更新間隔",
        rotation: "花が一周する時間",
        seconds: "秒",
        busy: "変換中…",
        invalid: "1～86400 の整数で秒数を入力してください。",
        storage: "保存できません。空き容量とアクセス権を確認してください。",
        skipped: "{n} 枚追加しました。重複、空白、容量超過、非対応の画像は除外しました。",
        timing: "文字絵が完成するとタイマーが始まります。複数の画像は同じものが続かないようランダムに切り替わります。回転時間を長くすると花はゆっくり回ります。",
        privacy: "PNG、JPEG、WebP を複数選択できます（各 5 MB まで）。文字絵だけを端末に保存し、元画像は送信しません。最後の画像を削除すると白い花に戻ります。",
        support: "気に入ったらリポジトリの Star で応援してください。",
        star: "GitHub でスターを付ける",
      },
      es: {
        heading: "Decoración",
        position: "Posición", positions: ["Arriba izquierda","Arriba derecha","Abajo izquierda","Abajo derecha","Personalizada"],
        horizontal: "Horizontal", vertical: "Vertical",
        flower: "Flor giratoria",
        rain: "Lluvia ASCII",
        add: "Añadir imágenes",
        previous: "Anterior",
        next: "Siguiente",
        remove: "Eliminar imagen",
        interval: "Intervalo de actualización ASCII",
        rotation: "Duración de una vuelta",
        seconds: "s",
        busy: "Convirtiendo…",
        invalid: "Introduce un número entero de segundos entre 1 y 86400.",
        storage: "No se pudo guardar. Comprueba el espacio y los permisos.",
        skipped: "Imágenes añadidas: {n}. Se omitieron las duplicadas, vacías, demasiado grandes o incompatibles.",
        timing: "El tiempo empieza a contar cuando se forma la imagen. Las imágenes se alternan al azar sin repetirse de forma consecutiva. Una duración mayor ralentiza el giro.",
        privacy: "Selecciona archivos PNG, JPEG o WebP de hasta 5 MB cada uno. Solo se guarda el arte ASCII en el dispositivo. No se suben los originales. Al eliminar la última imagen vuelve la flor.",
        support: "¿Te gusta el tema? Pulsa Star en el repositorio para apoyarlo.",
        star: "Dar una estrella en GitHub",
      },
      fr: {
        heading: "Décoration",
        position: "Position", positions: ["En haut à gauche","En haut à droite","En bas à gauche","En bas à droite","Personnalisée"],
        horizontal: "Horizontal", vertical: "Vertical",
        flower: "Fleur en rotation",
        rain: "Pluie ASCII",
        add: "Ajouter des images",
        previous: "Précédente",
        next: "Suivante",
        remove: "Retirer cette image",
        interval: "Intervalle de rafraîchissement ASCII",
        rotation: "Durée d’un tour",
        seconds: "s",
        busy: "Conversion…",
        invalid: "Saisissez un nombre entier de secondes entre 1 et 86400.",
        storage: "Échec de l’enregistrement. Vérifiez l’espace disponible et les autorisations.",
        skipped: "Images ajoutées : {n}. Les doublons et les images vides, trop grandes ou incompatibles ont été ignorés.",
        timing: "Le décompte commence une fois l’image formée. Les images défilent au hasard sans répétition immédiate. Plus la durée est longue, plus la fleur tourne lentement.",
        privacy: "Sélectionnez des PNG, JPEG ou WebP de 5 Mo maximum chacun. Seul le dessin ASCII est conservé localement. Les originaux ne sont pas envoyés. La fleur revient après le retrait de la dernière image.",
        support: "Ce thème vous plaît ? Cliquez sur Star sur la page du dépôt.",
        star: "Donner une étoile sur GitHub",
      },
      de: {
        heading: "Dekoration",
        position: "Position", positions: ["Oben links","Oben rechts","Unten links","Unten rechts","Benutzerdefiniert"],
        horizontal: "Horizontal", vertical: "Vertikal",
        flower: "Drehende Blume",
        rain: "ASCII-Regen",
        add: "Bilder hinzufügen",
        previous: "Zurück",
        next: "Weiter",
        remove: "Bild entfernen",
        interval: "Intervall für ASCII-Bilder",
        rotation: "Dauer einer Umdrehung",
        seconds: "s",
        busy: "Konvertierung läuft…",
        invalid: "Gib eine ganze Zahl zwischen 1 und 86400 Sekunden ein.",
        storage: "Speichern fehlgeschlagen. Prüfe Speicherplatz und Berechtigungen.",
        skipped: "Hinzugefügte Bilder: {n}. Doppelte, leere, zu große oder nicht unterstützte Bilder wurden übersprungen.",
        timing: "Die Zeit läuft, sobald das Bild fertig ist. Die Bilder wechseln zufällig ohne direkte Wiederholung. Je länger die Dauer, desto langsamer dreht sich die Blume.",
        privacy: "Mehrere PNG-, JPEG- oder WebP-Dateien mit je bis zu 5 MB möglich. Nur ASCII-Bilder werden lokal gespeichert. Originale werden nicht hochgeladen. Nach Entfernen des letzten Bildes erscheint wieder die Blume.",
        support: "Gefällt dir das Theme? Unterstütze es mit einem Klick auf Star im Repository.",
        star: "Auf GitHub einen Stern geben",
      },
      ru: {
        heading: "Украшение",
        position: "Положение", positions: ["Слева вверху","Справа вверху","Слева внизу","Справа внизу","Вручную"],
        horizontal: "По горизонтали", vertical: "По вертикали",
        flower: "Вращающийся цветок",
        rain: "ASCII-дождь",
        add: "Добавить изображения",
        previous: "Назад",
        next: "Вперёд",
        remove: "Удалить изображение",
        interval: "Интервал смены ASCII-рисунков",
        rotation: "Время полного оборота",
        seconds: "с",
        busy: "Преобразование…",
        invalid: "Введите целое число секунд от 1 до 86400.",
        storage: "Не удалось сохранить. Проверьте свободное место и права доступа.",
        skipped: "Добавлено изображений: {n}. Пропущены дубликаты, пустые, слишком большие или неподдерживаемые изображения.",
        timing: "Отсчёт начинается после появления рисунка. Изображения сменяются случайно без повторов подряд. Чем больше время оборота, тем медленнее вращается цветок.",
        privacy: "Выберите файлы PNG, JPEG или WebP до 5 МБ каждый. На устройстве сохраняются только ASCII-рисунки. Оригиналы не отправляются. После удаления последнего изображения снова появится цветок.",
        support: "Нравится тема? Нажмите Star на странице репозитория.",
        star: "Поставить звезду на GitHub",
      },
      pt: {
        heading: "Decoração",
        position: "Posição", positions: ["Superior esquerdo","Superior direito","Inferior esquerdo","Inferior direito","Personalizada"],
        horizontal: "Horizontal", vertical: "Vertical",
        flower: "Flor giratória",
        rain: "Chuva ASCII",
        add: "Adicionar imagens",
        previous: "Anterior",
        next: "Seguinte",
        remove: "Remover imagem",
        interval: "Intervalo de atualização ASCII",
        rotation: "Tempo por volta",
        seconds: "s",
        busy: "Convertendo…",
        invalid: "Insira um número inteiro de segundos entre 1 e 86400.",
        storage: "Não foi possível salvar. Verifique o espaço disponível e as permissões.",
        skipped: "Imagens adicionadas: {n}. Imagens duplicadas, vazias, grandes demais ou incompatíveis foram ignoradas.",
        timing: "A contagem começa quando a imagem se forma. As imagens alternam aleatoriamente sem repetições consecutivas. Quanto maior a duração, mais devagar a flor gira.",
        privacy: "Selecione arquivos PNG, JPEG ou WebP de até 5 MB cada. Apenas a arte ASCII é salva no dispositivo. Os originais não são enviados. A flor volta ao remover a última imagem.",
        support: "Gostou do tema? Clique em Star na página do repositório para apoiar o projeto.",
        star: "Dar uma estrela no GitHub",
      },
    };

    function artMessages() {
      const lang = (document.documentElement.lang || window.navigator.language || 'en').toLowerCase().split(/[-_]/)[0];
      return Object.hasOwn(ART_MESSAGES, lang) ? ART_MESSAGES[lang] : ART_MESSAGES.en;
    }

    function ArtSettings() {
      const [msg, setMessages] = React.useState(artMessages);
      React.useEffect(() => {
        const sync = () => setMessages(artMessages());
        const observer = new MutationObserver(sync);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        window.addEventListener('languagechange', sync);
        sync();
        return () => {
          observer.disconnect();
          window.removeEventListener('languagechange', sync);
        };
      }, []);
      const { rain, images, rotation, interval, position, x, y } = useArt();
      const [notice, notify] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const [index, select] = React.useState(0);
      const current = Math.max(0, Math.min(index, images.length - 1));
      const input = React.useRef(null);
      const request = React.useRef(0);
      React.useEffect(() => () => { request.current++; }, []);

      function save(patch) {
        try {
          const next = { ...readArt(), ...patch };
          if (!next.images.length) next.rain = false;
          window.localStorage.setItem(ART_KEY, JSON.stringify(next));
          window.dispatchEvent(new Event(ART_CHANGE));
          notify('');
          return true;
        } catch {
          notify({ key: 'storage' });
          return false;
        }
      }

      async function choose(event) {
        const files = Array.from(event.target.files || []);
        event.target.value = '';
        if (!files.length) return;
        const id = ++request.current;
        setBusy(true);
        notify('');
        const added = [];
        for (const file of files) {
          if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) continue;
          try {
            const grid = await convertImage(file);
            if (validGrid(grid)) added.push(grid);
          } catch { /* Skip unreadable files without discarding valid ones. */ }
          if (id !== request.current) return;
        }
        setBusy(false);
        const previous = readArt().images;
        const seen = new Set(previous.map(grid => grid.join('')));
        const next = previous.slice();
        for (const grid of added) {
          const key = grid.join('');
          if (seen.has(key)) continue;
          seen.add(key);
          next.push(grid);
        }
        const count = next.length - previous.length;
        if (count) {
          if (!save({ images: next, rain: true })) return;
          select(previous.length);
        }
        if (count < files.length) notify({ key: 'skipped', count });
      }

      const button = (label, onClick, pressed) => h('button', {
        type: 'button', onClick, disabled: busy, 'aria-pressed': pressed,
      }, label);
      const seconds = (key, label, value) => h('label', { className: 'nier-time' },
        label, h('input', {
          type: 'number', defaultValue: value, key: key + value, disabled: busy,
          min: 1, max: MAX_SECONDS, step: 1,
          onKeyDown: e => { if (e.key === 'Enter') e.currentTarget.blur(); },
          onBlur: e => {
            const el = e.currentTarget;
            const n = el.valueAsNumber;
            if (!validSeconds(n)) {
              el.value = value;
              notify({ key: 'invalid' });
            } else if (n !== value && !save({ [key]: n })) el.value = value;
          },
        }), msg.seconds);
      React.useEffect(() => {
        const stop = () => previewPosition(false);
        const events = ['pointerup', 'pointercancel', 'blur'];
        for (const event of events) window.addEventListener(event, stop, true);
        return () => {
          for (const event of events) window.removeEventListener(event, stop, true);
          stop();
        };
      }, []);
      const stopMoving = e => {
        e.currentTarget.removeAttribute('data-moving');
        previewPosition(false);
      };
      const slider = (key, label, value) => h('label', { className: 'nier-time' },
        h('span', null, label), h('input', {
          type: 'range', min: 0, max: 100, step: 0.1, value, disabled: busy,
          onPointerDown: () => previewPosition(true),
          onKeyDown: e => {
            if (/^(Arrow(Left|Right|Up|Down)|Home|End|PageUp|PageDown)$/.test(e.key)) {
              previewPosition(true);
              e.currentTarget.setAttribute('data-moving', '');
            }
          },
          onKeyUp: stopMoving, onBlur: stopMoving,
          // The 10px thumb travels from 5px to width - 5px.
          style: { flex: 1, '--fill': 'calc(' + value + '% + ' + (5 - value / 10).toFixed(2) + 'px)' },
          onChange: e => save({ [key]: e.currentTarget.valueAsNumber }),
        }), h('output', { style: { minWidth: '5em', textAlign: 'right' } }, value + '%'));
      return h('section', { className: 'nier-options' },
        h('h3', null, msg.heading),
        h('div', { className: 'nier-sample' }, rain ? h(ArtPreview, { rows: images[current] }) : h(Flower, { rotation })),
        rain && h('div', { className: 'nier-actions' },
          images.length > 1 && button(msg.previous, () => select((current + images.length - 1) % images.length)),
          h('span', null, (current + 1) + ' / ' + images.length),
          images.length > 1 && button(msg.next, () => select((current + 1) % images.length)),
          button(msg.remove, () => save({ images: images.filter((_, i) => i !== current) }))),
        h('div', { className: 'nier-actions' },
          button(msg.flower, () => save({ rain: false }), !rain),
          images.length > 0 && button(msg.rain, () => save({ rain: true }), rain),
          button(msg.add, () => input.current.click())),
        h('input', { ref: input, type: 'file', multiple: true, hidden: true, accept: 'image/png,image/jpeg,image/webp', onChange: choose }),
        h('section', { className: 'nier-position' },
          h('h4', null, msg.position),
          h('div', { className: 'nier-actions' },
            ...POSITIONS.map((id, i) => button(msg.positions[i], () => save({ position: id }), position === id))),
          position === 'custom' && slider('x', msg.horizontal, x),
          position === 'custom' && slider('y', msg.vertical, y)),
        seconds('interval', msg.interval, interval),
        seconds('rotation', msg.rotation, rotation),
        h('p', null, msg.timing),
        h('p', null, msg.privacy),
        h('div', { role: 'status' }, busy ? msg.busy : notice && msg[notice.key].replace('{n}', notice.count)),
        h('footer', { className: 'nier-actions nier-project' },
          h('p', null, msg.support),
          h('a', {
            className: 'nier-star', href: 'https://github.com/tinb/dsh-theme-nier',
            target: '_blank', rel: 'noopener noreferrer',
          }, '★ ' + msg.star + ' ↗')));
    }

    function YorhaAscii({ images, interval = DEFAULT_SECONDS, position = 'top-right', x = 100, y = 0 }) {
      const { style, rainY } = placement(position, x, y);
      const moveRef = React.useRef(null);
      React.useEffect(() => {
        if (typeof moveRef.current === 'function') moveRef.current(rainY);
      }, [position, x, y]);
      const canvasRef = React.useRef(null);
      React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const cols = COLS;
        const cellW = 3.5;
        const cellH = 7;
        const width = cols * cellW;
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        const viewW = width;
        let viewH = document.documentElement.clientHeight || window.innerHeight;
        let originY = rainY(viewH);
        // Even physical sprite dimensions keep half-sizes integer so glyphs
        // blit at 1:1 physical pixel coordinates without subpixel blur.
        const spriteW = Math.ceil(4 * scale) * 2;
        const spriteH = Math.ceil(5 * scale) * 2;
        const halfSpriteW = spriteW / 2;
        const halfSpriteH = spriteH / 2;
        // One speed distribution for every drop: a correct glyph falls at the
        // same 70–140 px/s pace as the rest of the Matrix rain.
        const rainSpeed = () => 70 + Math.random() * 70;
        const fitCanvas = () => {
          viewH = document.documentElement.clientHeight || window.innerHeight;
          const targetW = Math.round(viewW * scale);
          const targetH = Math.round(viewH * scale);
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
            canvas.style.width = viewW + 'px';
            canvas.style.height = viewH + 'px';
          }
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.imageSmoothingEnabled = false;
        };
        fitCanvas();
        const font = '700 ' + Math.round(cellH * 0.82) + 'px "Cascadia Code", Consolas, monospace';

        // Pre-render all distinct artwork + rain glyphs once per ink change so
        // animation frames blit sprites instead of calling fillText thousands of times.
        const uniqueSet = new Set(SHADES.slice(1));
        for (let i = 0; i < ASCII_RAIN_GLYPHS.length; i += 1) {
          const ch = ASCII_RAIN_GLYPHS[i];
          if (ch !== ' ') uniqueSet.add(ch);
        }
        const uniqueChars = Array.from(uniqueSet);
        const glyphMap = new Map();
        for (let i = 0; i < uniqueChars.length; i += 1) {
          glyphMap.set(uniqueChars[i], i * spriteW);
        }
        const atlasCanvas = document.createElement('canvas');
        atlasCanvas.width = Math.max(1, uniqueChars.length * spriteW);
        atlasCanvas.height = spriteH;
        const atlasCtx = atlasCanvas.getContext('2d');
        const buildAtlas = (nextInk) => {
          if (!atlasCtx) return;
          atlasCtx.setTransform(1, 0, 0, 1, 0, 0);
          atlasCtx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
          atlasCtx.setTransform(scale, 0, 0, scale, 0, 0);
          atlasCtx.font = font;
          atlasCtx.textAlign = 'center';
          atlasCtx.textBaseline = 'middle';
          atlasCtx.fillStyle = nextInk;
          for (let i = 0; i < uniqueChars.length; i += 1) {
            atlasCtx.fillText(
              uniqueChars[i],
              (i * spriteW + halfSpriteW) / scale,
              halfSpriteH / scale,
            );
          }
        };

        // Offscreen cache for landed cells so each settled glyph is stamped once
        // and composited onto the main canvas with a single drawImage call.
        const settledCanvas = document.createElement('canvas');
        const settledCtx = settledCanvas.getContext('2d');
        const ensureSettledCanvas = () => {
          const settledH = Math.max(1, Math.round(Math.min(viewH, originY + ROWS * cellH + 40) * scale));
          if (settledCanvas.width !== canvas.width || settledCanvas.height !== settledH) {
            settledCanvas.width = canvas.width;
            settledCanvas.height = settledH;
          } else if (settledCtx) {
            settledCtx.clearRect(0, 0, settledCanvas.width, settledCanvas.height);
          }
          if (settledCtx) {
            settledCtx.setTransform(1, 0, 0, 1, 0, 0);
            settledCtx.imageSmoothingEnabled = false;
            settledCtx.globalAlpha = 1;
          }
        };
        const releaseSettledCanvas = () => {
          if (settledCanvas.width !== 0 || settledCanvas.height !== 0) {
            settledCanvas.width = 0;
            settledCanvas.height = 0;
          }
        };

        const pickNext = createPicker(images.length);
        const buildCells = (art) => {
          const list = [];
          for (let row = 0; row < art.length; row += 1) {
            const line = art[row];
            for (let col = 0; col < line.length; col += 1) {
              const char = line[col];
              if (char === ' ') continue;
              const ox = col * cellW + cellW / 2;
              const oy = row * cellH + cellH / 2;
              const y = originY + oy;
              list.push({
                char,
                sx: glyphMap.has(char) ? glyphMap.get(char) : -1,
                ox,
                oy,
                x: ox,
                y,
                dx: Math.round(ox * scale) - halfSpriteW,
                dy: Math.round(y * scale) - halfSpriteH,
                row,
              });
            }
          }
          return list;
        };
        let ink = readNierOlive();
        buildAtlas(ink);
        let cells = buildCells(images[0]);
        let fallingCells = [];
        let landedCells = [];
        let waitingPrev = [];
        let washingPrev = [];

        const restampSettled = () => {
          if (!settledCtx || landedCells.length === 0) return;
          ensureSettledCanvas();
          for (let i = 0; i < landedCells.length; i += 1) {
            const cell = landedCells[i];
            if (cell.sx >= 0) {
              settledCtx.drawImage(atlasCanvas, cell.sx, 0, spriteW, spriteH, cell.dx, cell.dy, spriteW, spriteH);
            }
          }
        };

        const drawFinal = () => {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.imageSmoothingEnabled = false;
          ctx.globalAlpha = 1;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          for (let i = 0; i < cells.length; i += 1) {
            const cell = cells[i];
            if (cell.sx >= 0) {
              ctx.drawImage(atlasCanvas, cell.sx, 0, spriteW, spriteH, cell.dx, cell.dy, spriteW, spriteH);
            }
          }
        };
        const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        let reduced = Boolean(motion?.matches);
        const streamPool = ASCII_RAIN_GLYPHS;
        const FRAME_MIN_MS = 28;
        let finished = false;
        let raf = 0;
        let refreshTimer = 0;
        let resizeTimer = 0;
        let pendingRefresh = false;
        let disposed = false;
        let started = 0;
        let lastFrameAt = 0;
        let washing = false;
        let streams = [];
        let rainEnd = 0;
        let imageEnd = 0;

        const computeRainEnd = () => {
          let end = 0;
          for (let i = 0; i < streams.length; i += 1) {
            const stream = streams[i];
            const sEnd = stream.at + (viewH + stream.gap * stream.sxList.length) / stream.speed;
            if (sEnd > end) end = sEnd;
          }
          if (washing) {
            for (let i = 0; i < waitingPrev.length; i += 1) {
              const cell = waitingPrev[i];
              const wEnd = cell.washAt + (viewH + 12 - cell.y) / cell.washSpeed;
              if (wEnd > end) end = wEnd;
            }
            for (let i = 0; i < washingPrev.length; i += 1) {
              const cell = washingPrev[i];
              const wEnd = cell.washAt + (viewH + 12 - cell.y) / cell.washSpeed;
              if (wEnd > end) end = wEnd;
            }
          }
          rainEnd = end;
        };

        const scheduleRefresh = () => {
          if (disposed || reduced || previewingPosition) return;
          if (refreshTimer) window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => {
            refreshTimer = 0;
            if (disposed || reduced) return;
            if (document.hidden) {
              pendingRefresh = true;
              return;
            }
            startCycle(true);
          }, interval * 1000);
        };

        const finishCycle = () => {
          raf = 0;
          finished = true;
          washing = false;
          waitingPrev = [];
          washingPrev = [];
          fallingCells = [];
          streams = [];
          drawFinal();
          releaseSettledCanvas();
          scheduleRefresh();
        };

        const frame = (now) => {
          if (disposed) return;
          if (document.hidden) {
            raf = 0;
            return;
          }
          if (lastFrameAt && now - lastFrameAt < FRAME_MIN_MS) {
            raf = window.requestAnimationFrame(frame);
            return;
          }
          lastFrameAt = now;
          const t = (now - started) / 1000;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          let curAlpha = 1;
          ctx.globalAlpha = 1;

          // Matrix-style rain inside the art's own 210px column: each column
          // launches streams of random length at random moments and speeds —
          // a fixed glyph per drop, a bright leading edge and a fading trail.
          for (let s = streams.length - 1; s >= 0; s -= 1) {
            const stream = streams[s];
            const travel = (t - stream.at) * stream.speed;
            if (travel < -12) continue;
            const sxList = stream.sxList;
            const len = sxList.length;
            if (travel - (len - 1) * stream.gap > viewH + 12) {
              const last = streams.length - 1;
              if (s !== last) streams[s] = streams[last];
              streams.pop();
              continue;
            }
            const dx = stream.dx;
            const alphas = stream.alphas;
            for (let i = 0; i < len; i += 1) {
              const y = travel - i * stream.gap;
              if (y < -12 || y > viewH + 12) continue;
              const alpha = alphas[i];
              if (alpha <= 0) continue;
              if (curAlpha !== alpha) {
                ctx.globalAlpha = alpha;
                curAlpha = alpha;
              }
              const sx = sxList[i];
              if (sx >= 0) {
                const dy = Math.round(y * scale) - halfSpriteH;
                ctx.drawImage(atlasCanvas, sx, 0, spriteW, spriteH, dx, dy, spriteW, spriteH);
              }
            }
          }

          if (washing) {
            while (waitingPrev.length > 0 && t >= waitingPrev[waitingPrev.length - 1].washAt) {
              washingPrev.push(waitingPrev.pop());
            }
            if (waitingPrev.length > 0) {
              if (curAlpha !== 1) {
                ctx.globalAlpha = 1;
                curAlpha = 1;
              }
              for (let i = 0; i < waitingPrev.length; i += 1) {
                const cell = waitingPrev[i];
                if (cell.sx >= 0) {
                  ctx.drawImage(atlasCanvas, cell.sx, 0, spriteW, spriteH, cell.dx, cell.dy, spriteW, spriteH);
                }
              }
            }
            for (let i = washingPrev.length - 1; i >= 0; i -= 1) {
              const cell = washingPrev[i];
              const wy = cell.y + (t - cell.washAt) * cell.washSpeed;
              if (wy > viewH + 12) {
                const last = washingPrev.length - 1;
                if (i !== last) washingPrev[i] = washingPrev[last];
                washingPrev.pop();
                continue;
              }
              const rawAlpha = 0.9 * (1 - (wy - cell.y) / cell.fadeDist);
              if (rawAlpha <= 0.01) {
                const last = washingPrev.length - 1;
                if (i !== last) washingPrev[i] = washingPrev[last];
                washingPrev.pop();
                continue;
              }
              const alpha = Math.round(rawAlpha * 20) * 0.05;
              if (alpha <= 0) continue;
              if (curAlpha !== alpha) {
                ctx.globalAlpha = alpha;
                curAlpha = alpha;
              }
              if (cell.sx >= 0) {
                const wdy = Math.round(wy * scale) - halfSpriteH;
                ctx.drawImage(atlasCanvas, cell.sx, 0, spriteW, spriteH, cell.dx, wdy, spriteW, spriteH);
              }
            }
          }

          // The correct glyph for each slot falls too; once it lands it is
          // stamped onto `settledCanvas` so subsequent frames composite it in one call.
          for (let i = fallingCells.length - 1; i >= 0; i -= 1) {
            const cell = fallingCells[i];
            if (t >= cell.arrive) {
              if (settledCtx && cell.sx >= 0) {
                settledCtx.drawImage(atlasCanvas, cell.sx, 0, spriteW, spriteH, cell.dx, cell.dy, spriteW, spriteH);
              }
              landedCells.push(cell);
              const last = fallingCells.length - 1;
              if (i !== last) fallingCells[i] = fallingCells[last];
              fallingCells.pop();
            } else if (t >= cell.delay) {
              const progress = (t - cell.delay) / cell.duration;
              const py = cell.fromY + (cell.y - cell.fromY) * progress;
              if (curAlpha !== 0.95) {
                ctx.globalAlpha = 0.95;
                curAlpha = 0.95;
              }
              if (cell.sx >= 0) {
                const curDy = Math.round(py * scale) - halfSpriteH;
                ctx.drawImage(atlasCanvas, cell.sx, 0, spriteW, spriteH, cell.dx, curDy, spriteW, spriteH);
              }
            }
          }
          if (curAlpha !== 1) {
            ctx.globalAlpha = 1;
          }
          if (landedCells.length > 0 && settledCanvas.width > 0) {
            ctx.drawImage(settledCanvas, 0, 0);
          }

          if (fallingCells.length === 0 && t >= rainEnd) {
            finishCycle();
            return;
          }
          raf = window.requestAnimationFrame(frame);
        };

        const startCycle = (isRefresh) => {
          if (disposed) return;
          if (raf) {
            window.cancelAnimationFrame(raf);
            raf = 0;
          }
          if (refreshTimer) {
            window.clearTimeout(refreshTimer);
            refreshTimer = 0;
          }
          pendingRefresh = false;
          washing = Boolean(isRefresh);
          finished = false;
          if (washing) {
            waitingPrev = cells.slice();
            washingPrev = [];
            const curFadeBase = viewH;
            for (let i = 0; i < waitingPrev.length; i += 1) {
              const cell = waitingPrev[i];
              cell.washAt = 0.45 + cell.oy / 130 + Math.random() * 0.7;
              cell.washSpeed = rainSpeed();
              cell.fadeDist = Math.max(120, curFadeBase - cell.y);
            }
            waitingPrev.sort((a, b) => b.washAt - a.washAt);
            cells = buildCells(images[pickNext()]);
          } else {
            waitingPrev = [];
            washingPrev = [];
          }
          ensureSettledCanvas();
          landedCells = [];
          fallingCells = cells.slice();
          const baseDelay = washing ? 0.6 : 0;
          imageEnd = 0;
          // Each cell's correct glyph is the drop that will occupy it: it falls
          // straight down from above the page and locks the moment it reaches
          // the cell. The rest of the rain is Matrix-style columns of streams.
          for (let i = 0; i < cells.length; i += 1) {
            const cell = cells[i];
            cell.x = cell.ox;
            cell.delay = baseDelay + Math.random() * 1.8 + cell.row * 0.012;
            cell.fromY = -8 - Math.random() * 90;
            cell.speed = rainSpeed();
            cell.duration = (cell.y - cell.fromY) / cell.speed;
            cell.arrive = cell.delay + cell.duration;
            if (cell.arrive > imageEnd) imageEnd = cell.arrive;
          }
          streams = [];
          const spawnStop = imageEnd * 0.62;
          for (let col = 0; col < cols; col += 1) {
            let at = Math.random() * 0.8;
            while (at < spawnStop) {
              const length = 3 + Math.floor(Math.random() * 10);
              const gap = 6 + Math.random() * 5;
              const speed = rainSpeed();
              const baseAlpha = 0.28 + Math.random() * 0.38;
              const jitter = (Math.random() - 0.5) * 1.4;
              const sxList = new Array(length);
              const alphas = new Array(length);
              for (let i = 0; i < length; i += 1) {
                const ch = streamPool[Math.floor(Math.random() * streamPool.length)];
                sxList[i] = glyphMap.has(ch) ? glyphMap.get(ch) : -1;
                alphas[i] = Math.round(baseAlpha * (1 - i / (length + 1)) * 20) * 0.05;
              }
              streams.push({
                at,
                speed,
                gap,
                dx: Math.round((col * cellW + cellW / 2 + jitter) * scale) - halfSpriteW,
                sxList,
                alphas,
              });
              at += 0.25 + Math.random() * 1.3;
            }
          }
          computeRainEnd();
          started = performance.now();
          lastFrameAt = 0;
          if (!document.hidden) {
            raf = window.requestAnimationFrame(frame);
          }
        };

        const showStill = () => {
          if (raf) window.cancelAnimationFrame(raf);
          if (refreshTimer) window.clearTimeout(refreshTimer);
          refreshTimer = 0;
          pendingRefresh = false;
          finishCycle();
        };
        const syncMotion = () => {
          if (disposed) return;
          reduced = Boolean(motion?.matches);
          if (reduced || previewingPosition) showStill();
          else startCycle(false);
        };
        const syncPreview = () => {
          if (previewingPosition) showStill();
          else scheduleRefresh();
        };
        window.addEventListener(ART_PREVIEW, syncPreview);
        motion?.addEventListener('change', syncMotion);
        syncMotion();

        let resolveY = rainY;
        const reposition = next => {
          if (next) resolveY = next;
          originY = resolveY(viewH);
          // Falling and landed lists share the same cells. Preserve animation timing.
          for (const group of [cells, waitingPrev, washingPrev]) {
            for (const cell of group) {
              cell.y = originY + cell.oy;
              cell.dy = Math.round(cell.y * scale) - halfSpriteH;
            }
          }
          if (next) return showStill();
          if (washing) {
            for (let i = 0; i < waitingPrev.length; i += 1) {
              waitingPrev[i].fadeDist = Math.max(120, viewH - waitingPrev[i].y);
            }
            for (let i = 0; i < washingPrev.length; i += 1) {
              washingPrev[i].fadeDist = Math.max(120, viewH - washingPrev[i].y);
            }
          }
          computeRainEnd();
          if (finished) {
            drawFinal();
          } else {
            restampSettled();
          }
        };
        moveRef.current = reposition;
        const onResize = () => {
          if (resizeTimer) window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            resizeTimer = 0;
            if (disposed) return;
            fitCanvas();
            reposition();
          }, 100);
        };
        const onVisibilityChange = () => {
          if (document.hidden || disposed || reduced) return;
          if (pendingRefresh && finished) {
            pendingRefresh = false;
            startCycle(true);
            return;
          }
          if (!finished && !raf) {
            const elapsed = (performance.now() - started) / 1000;
            if (elapsed >= Math.max(rainEnd, imageEnd)) {
              finishCycle();
            } else {
              lastFrameAt = 0;
              raf = window.requestAnimationFrame(frame);
            }
          }
        };
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVisibilityChange);
        const unsubscribeTheme = subscribeBodyTheme(() => {
          const next = readNierOlive();
          if (next === ink) return;
          ink = next;
          buildAtlas(ink);
          if (finished) {
            drawFinal();
          } else if (landedCells.length > 0) {
            restampSettled();
          }
        });
        return () => {
          disposed = true;
          moveRef.current = null;
          window.removeEventListener(ART_PREVIEW, syncPreview);
          if (raf) window.cancelAnimationFrame(raf);
          if (refreshTimer) window.clearTimeout(refreshTimer);
          if (resizeTimer) window.clearTimeout(resizeTimer);
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibilityChange);
          motion?.removeEventListener('change', syncMotion);
          unsubscribeTheme();
          atlasCanvas.width = 0;
          atlasCanvas.height = 0;
          releaseSettledCanvas();
        };
      }, [images, interval]);
      return h('div', { className: 'nier-ascii', style, 'aria-hidden': 'true' },
        h('canvas', { ref: canvasRef }),
      );
    }

    /**
     * NieR-style pointer beside the conversation list. It rests on the
     * selected session row and slides (CSS transform transition) to whichever
     * session row is hovered. The 24px left lane is reserved by the
     * sessionRow margin rule, so the row hover sweep never touches it.
     */
    function ConversationPointer() {
      const pointerRef = React.useRef(null);
      React.useEffect(() => {
        const el = pointerRef.current;
        if (!el) return;
        const POINTER_W = 22;
        const POINTER_H = 16;
        const rowOf = (node) => (node && typeof node.closest === 'function'
          ? node.closest(SESSION_ROW)
          : null);
        const sidebarOf = (node) => (node && typeof node.closest === 'function'
          ? node.closest(SIDEBAR)
          : null);
        const selectedRow = () => document.querySelector(SIDEBAR + ' ' + SESSION_ROW + '[aria-selected="true"]');
        let target = null;
        let hovering = false;
        let raf = 0;
        let lastX = null;
        let lastY = null;
        let lastOpacity = '';
        let lastAway = null;
        const hidePointer = () => {
          if (lastOpacity !== '0') {
            el.style.opacity = '0';
            lastOpacity = '0';
          }
        };
        const snap = () => {
          if (!target?.isConnected) hovering = false;
          if (!hovering) target = selectedRow();
          if (!target || !target.isConnected) { hidePointer(); return; }
          const box = target.getBoundingClientRect();
          if (box.width <= 0 || box.height <= 0) { hidePointer(); return; }
          if (lastOpacity !== '1') {
            el.style.opacity = '1';
            lastOpacity = '1';
          }
          const away = !hovering;
          if (lastAway !== away) {
            el.classList.toggle('is-away', away);
            lastAway = away;
          }
          const x = Math.round(box.left - POINTER_W - 2);
          const y = Math.round(box.top + box.height / 2 - POINTER_H / 2);
          if (x !== lastX || y !== lastY) {
            el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
            lastX = x;
            lastY = y;
          }
        };
        const scheduleSnap = () => {
          if (raf) return;
          raf = window.requestAnimationFrame(() => {
            raf = 0;
            snap();
          });
        };
        // Bridge the 8px hover-rule area without changing the rows' click targets.
        const EDGE = 8;
        let inGap = false;
        const updateHover = (node, event) => {
          const sp = sidebarOf(node);
          const row = sp && rowOf(node);
          inGap = false;
          if (row) {
            if (hovering && target === row) return;
            target = row;
            hovering = true;
          } else {
            if (!hovering) return;
            if (sp && target?.isConnected && sidebarOf(target) === sp) {
              const box = target.getBoundingClientRect();
              const { clientX: x, clientY: y } = event;
              if (x >= box.left && x < box.right &&
                  ((y >= box.top - EDGE && y <= box.top) ||
                   (y >= box.bottom && y <= box.bottom + EDGE))) {
                inGap = true;
                return;
              }
            }
            hovering = false;
          }
          scheduleSnap();
        };
        const onOver = (event) => updateHover(event.target, event);
        const onOut = (event) => {
          if (hovering) updateHover(event.relatedTarget, event);
        };
        const onMove = (event) => {
          if (inGap) updateHover(event.target, event);
        };
        const onClick = (event) => {
          const sp = sidebarOf(event.target);
          if (!sp) return;
          target = rowOf(event.target) || null;
          scheduleSnap();
        };
        document.addEventListener('pointerover', onOver);
        document.addEventListener('pointerout', onOut);
        document.addEventListener('pointermove', onMove);
        document.addEventListener('click', onClick, { capture: true, passive: true });
        const unsubscribeSidebar = subscribeSidebar((event) => {
          if (event.type === 'sidebar-change') {
            hovering = false;
            target = null;
          }
          scheduleSnap();
        });
        snap();
        return () => {
          document.removeEventListener('pointerover', onOver);
          document.removeEventListener('pointerout', onOut);
          document.removeEventListener('pointermove', onMove);
          document.removeEventListener('click', onClick, { capture: true, passive: true });
          unsubscribeSidebar();
          if (raf) window.cancelAnimationFrame(raf);
        };
      }, []);
      return h('div', { className: 'nier-pointer', 'aria-hidden': 'true', ref: pointerRef },
        h('svg', { viewBox: '20 27 40 30' },
          h('polygon', { className: 'nier-pointer__body', points: '23,41.5 34.5,34.5 55,41.5 34.5,48.5', fill: 'currentColor' }),
          h('circle', { cx: 31.5, cy: 41.5, r: 2.5, fill: 'var(--dsw-specific-sidebar-fill)' }),
          h('rect', { x: 54, y: 30, width: 3, height: 3, fill: 'currentColor' }),
          h('rect', { x: 54, y: 51, width: 3, height: 3, fill: 'currentColor' }),
        ),
      );
    }

    /**
     * Vertical double-bar decoration (6px thick left + 1.5px thin right)
     * running down the conversation list's pointer lane. Lives outside
     * `.nier-frame` so the frame fade-in never hides it, clamps to the sidebar
     * scrollport, and animates smoothly when expanding or collapsing.
     */
    function ConversationRules() {
      const rulesRef = React.useRef(null);
      React.useEffect(() => {
        const rules = rulesRef.current;
        if (!rules) return;
        let visible = false;
        let lastScrollTop = null;
        let lastX = null;
        let lastY = null;
        let lastH = null;
        let pendingFromScroll = false;
        let boundsRows = null;
        let raf = 0;
        let clearInstantRaf = 0;

        const clearInstantSoon = () => {
          if (clearInstantRaf) window.cancelAnimationFrame(clearInstantRaf);
          clearInstantRaf = window.requestAnimationFrame(() => {
            clearInstantRaf = 0;
            rules.classList.remove('is-instant');
          });
        };

        const snapRules = (fromScroll = false) => {
          const sp = getSidebar();

          // Scrolling translates the rows together. Re-read the two extrema,
          // and rediscover them on any layout or list change.
          const nodeList = boundsRows || (sp ? sp.querySelectorAll(SESSION_ROW) : []);
          let first = null;
          let last = null;
          let top = Infinity;
          let bottom = -Infinity;
          let left = 0;
          let count = 0;
          for (let i = 0; i < nodeList.length; i += 1) {
            const box = nodeList[i].getBoundingClientRect();
            if (box.width <= 0 || box.height <= 0) continue;
            if (box.top < top) { top = box.top; left = box.left; first = nodeList[i]; }
            if (box.bottom > bottom) { bottom = box.bottom; last = nodeList[i]; }
            count += 1;
          }
          if (boundsRows && count !== boundsRows.length) {
            boundsRows = null;
            return snapRules(fromScroll);
          }
          if (!boundsRows && count) boundsRows = first === last ? [first] : [first, last];

          if (count === 0) {
            if (clearInstantRaf) {
              window.cancelAnimationFrame(clearInstantRaf);
              clearInstantRaf = 0;
            }
            if (visible) {
              rules.classList.remove('is-instant');
              rules.style.height = '0px';
              rules.style.opacity = '0';
              visible = false;
            }
            lastX = null;
            lastY = null;
            lastH = null;
            lastScrollTop = sp ? sp.scrollTop : null;
            return;
          }

          if (sp) {
            const spBox = sp.getBoundingClientRect();
            if (spBox.width > 0 && spBox.height > 0) {
              if (spBox.top > top) top = spBox.top;
              if (spBox.bottom < bottom) bottom = spBox.bottom;
            }
          }

          const h = Math.round(bottom - top);
          if (h <= 0) {
            if (clearInstantRaf) {
              window.cancelAnimationFrame(clearInstantRaf);
              clearInstantRaf = 0;
            }
            if (visible) {
              rules.classList.remove('is-instant');
              rules.style.height = '0px';
              rules.style.opacity = '0';
              visible = false;
            }
            lastX = null;
            lastY = null;
            lastH = null;
            lastScrollTop = sp ? sp.scrollTop : null;
            return;
          }

          const x = Math.round(left - 25);
          const y = Math.round(top);
          const curScrollTop = sp ? sp.scrollTop : null;
          const isGenuineScroll = Boolean(
            fromScroll && sp && lastScrollTop !== null && curScrollTop !== lastScrollTop,
          );
          lastScrollTop = curScrollTop;

          if (!visible) {
            if (clearInstantRaf) {
              window.cancelAnimationFrame(clearInstantRaf);
              clearInstantRaf = 0;
            }
            rules.classList.add('is-instant');
            rules.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
            rules.style.height = '0px';
            rules.style.opacity = '0';
            void rules.offsetHeight;
            rules.classList.remove('is-instant');
            rules.style.height = h + 'px';
            rules.style.opacity = '1';
            visible = true;
            lastX = x;
            lastY = y;
            lastH = h;
            return;
          }

          if (x === lastX && y === lastY && h === lastH) {
            return;
          }
          lastX = x;
          lastY = y;
          lastH = h;

          if (isGenuineScroll) {
            rules.classList.add('is-instant');
            rules.style.height = h + 'px';
            rules.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
            rules.style.opacity = '1';
            clearInstantSoon();
            return;
          }

          if (clearInstantRaf) {
            window.cancelAnimationFrame(clearInstantRaf);
            clearInstantRaf = 0;
          }
          rules.classList.remove('is-instant');
          rules.style.height = h + 'px';
          rules.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
          rules.style.opacity = '1';
        };

        const scheduleSnap = (fromScroll = false) => {
          if (fromScroll) pendingFromScroll = true;
          if (raf) return;
          raf = window.requestAnimationFrame(() => {
            raf = 0;
            const wasScroll = pendingFromScroll;
            pendingFromScroll = false;
            snapRules(wasScroll);
          });
        };

        const unsubscribeSidebar = subscribeSidebar((event) => {
          if (event.type !== 'scroll') boundsRows = null;
          scheduleSnap(event.type === 'scroll');
        });
        snapRules(false);
        return () => {
          unsubscribeSidebar();
          if (raf) window.cancelAnimationFrame(raf);
          if (clearInstantRaf) window.cancelAnimationFrame(clearInstantRaf);
        };
      }, []);
      return h('div', { className: 'nier-rules', 'aria-hidden': 'true', ref: rulesRef });
    }

    /**
     * Mounts the flower or character-art canvas inside the conversation root's stacking
     * context, in a layer below its children: base colour -> grid -> ascii ->
     * everything else. A single plain-DOM host element is reused and re-attached
     * across conversation root remounts so switching sessions does not remount
     * `YorhaAscii` or replay its animation.
     */
    function AsciiLayer() {
      const [host, setHost] = React.useState(null);
      React.useEffect(() => {
        const hostEl = document.createElement('div');
        hostEl.className = 'nier-ascii-layer';
        let mounted = false;
        let syncRaf = 0;
        let attachedRoot = null;
        let attachedTier = Infinity;
        const clearHostAttr = (el) => {
          if (el && typeof el.removeAttribute === 'function') {
            el.removeAttribute(CONVERSATION_HOST_ATTR);
          }
        };
        const markHostAttr = (el) => {
          if (el && typeof el.setAttribute === 'function') {
            el.setAttribute(CONVERSATION_HOST_ATTR, '');
          }
        };
        const sync = () => {
          const { el: root, tier } = resolveConversationRoot();
          if (!root) {
            if (attachedRoot) {
              clearHostAttr(attachedRoot);
              attachedRoot = null;
              attachedTier = Infinity;
            }
            if (hostEl.parentNode) hostEl.parentNode.removeChild(hostEl);
            return;
          }
          if (attachedRoot && attachedRoot !== root) {
            clearHostAttr(attachedRoot);
          }
          if (hostEl.parentNode !== root) {
            const children = Array.from(root.children || []);
            for (let i = children.length - 1; i >= 0; i -= 1) {
              const child = children[i];
              if (child !== hostEl && (child.classList?.contains?.('nier-ascii-layer') || hasClassToken(child, 'nier-ascii-layer'))) {
                if (typeof child.remove === 'function') child.remove();
                else if (child.parentNode) child.parentNode.removeChild(child);
              }
            }
            root.insertBefore(hostEl, root.firstChild || null);
          }
          markHostAttr(root);
          attachedRoot = root;
          attachedTier = tier;
          if (!mounted) {
            mounted = true;
            setHost((old) => (old === hostEl ? old : hostEl));
          }
        };
        const onMutate = (mutations) => {
          const roleChanged = isStructuralRoleMutation(mutations);
          if (mutations && !hasChildListElementMutation(mutations) && !roleChanged) return;
          if (!roleChanged && mounted && hostEl.isConnected && attachedRoot && hostEl.parentNode === attachedRoot) {
            if (attachedTier === 0 && safeMatches(attachedRoot, CONVERSATION_ROOT_EXACT)) return;
            if (attachedTier === 1 && !safeQuery(document, CONVERSATION_ROOT_EXACT)
              && safeMatches(attachedRoot, CONVERSATION_ROOT_STRONG[1])) {
              return;
            }
          }
          if (syncRaf) return;
          syncRaf = window.requestAnimationFrame(() => {
            syncRaf = 0;
            sync();
          });
        };
        sync();
        const unsubscribe = subscribeBodyDom(onMutate);
        return () => {
          unsubscribe();
          if (syncRaf) window.cancelAnimationFrame(syncRaf);
          clearHostAttr(attachedRoot);
          attachedRoot = null;
          attachedTier = Infinity;
          if (hostEl.parentNode) hostEl.parentNode.removeChild(hostEl);
        };
      }, []);
      if (!host) return null;
      return ReactDOM.createPortal(h(Artwork), host);
    }

    function Frame() {
      return h(React.Fragment, null,
        h('div', { className: 'nier-frame', 'aria-hidden': 'true' },
          h('div', { className: 'nier-frame__vignette' }),
          h('div', {
            className: 'nier-frame__boot',
            onAnimationEnd: (e) => { e.currentTarget.style.display = 'none'; },
          }),
          h(ConversationPointer),
        ),
        h(ConversationRules),
        h(AsciiLayer),
      );
    }


    // --- Eight-cube activity indicator ------------------------------------
    // Right-handed coordinates, with +Y up and +Z towards the viewer.
    function rotateCubePoint(p, axis, angle) {
      const i = (axis + 1) % 3, j = (axis + 2) % 3;
      const c = Math.cos(angle), s = Math.sin(angle);
      const q = p.slice();
      q[i] = p[i] * c - p[j] * s;
      q[j] = p[i] * s + p[j] * c;
      return q;
    }

    const cubeCorners = Array.from({ length: 8 }, (_, i) =>
      [0, 1, 2].map(axis => (i & (1 << axis)) ? 1 : -1));

    // Each beat ends with a short hold. A slice coasts to rest, while the
    // assembled cube accelerates into a hard stop at each quarter turn.
    const TURN_BEAT = .81;
    const TURN_DURATION = .69;
    const BALL_SCALE = Math.cbrt(.5);

    function sliceTurn(t) {
      return 1 - (1 - Math.min(1, t / TURN_DURATION)) ** 3;
    }

    function workSpin(seconds) {
      const beat = Math.floor(seconds / TURN_BEAT);
      const t = Math.min(1, (seconds - beat * TURN_BEAT) / TURN_DURATION);
      return (beat + t * t) * Math.PI / 2;
    }

    function cubeMotion(random = Math.random) {
      const pick = n => Math.floor(random() * n);
      let turn = -1, axis = pick(3), side, direction;
      // A hop can follow an edge, a face diagonal or a space diagonal.
      // Keep endpoints in model space so the entire trail rotates with the cubes.
      const hop = .54;
      const from = pick(8);
      const route = [{ a: from, b: (from + 1 + pick(7)) % 8, step: 0 }];
      return (state, seconds, azimuth = 0) => {
        const line = state === 'connecting';
        const search = state === 'searching';
        const puzzle = state === 'thinking';
        const working = state === 'working';
        const yaw = line ? -.16 : azimuth + (working ? -.61 : search ? -.48 : -.67);
        const pitch = line ? .27 : working ? .46 : search ? .38 : .52;
        // The whole assembly turns about its center before camera projection.
        // A completed X/Y/Z sequence is a quarter turn about Y, so four
        // sequences restore the initial orientation of every individual block.
        const spin = working ? workSpin(seconds) : 0;
        const quarter = Math.PI / 2;
        const completed = Math.floor(spin / quarter);
        const view = p => {
          if (working) {
            p = rotateCubePoint(p, 1, (Math.floor(completed / 3) % 4) * quarter);
            for (let i = 0; i < completed % 3; i++) p = rotateCubePoint(p, i, quarter);
            p = rotateCubePoint(p, completed % 3, spin - completed * quarter);
          }
          return rotateCubePoint(rotateCubePoint(p, 1, yaw), 0, pitch);
        };
        const half = line ? 1.64 : search ? 1.59 : 2.48;
        const spacing = search ? 4.05 : 2.76;
        let angle = 0, marker = null;
        if (puzzle) {
          const phase = seconds / TURN_BEAT;
          if (turn !== Math.floor(phase)) {
            turn = Math.floor(phase);
            axis = (axis + 1 + pick(2)) % 3;
            side = pick(2) ? 1 : -1;
            direction = pick(2) ? 1 : -1;
          }
          // All four blocks in a slice share a pivot. A completed quarter
          // turn restores the same occupied cells, so no reset is visible.
          angle = direction * Math.PI / 2 * sliceTurn(seconds - turn * TURN_BEAT);
        }
        let active = -1;
        const trail = [];
        if (search) {
          const phase = seconds / hop + .5;
          const oldest = Math.max(.5, phase - ACTIVITY_SPEED / hop);
          let leg = route[route.length - 1];
          while (leg.step < Math.floor(phase)) {
            const choices = cubeCorners.map((_, i) => i).filter(i => i !== leg.a && i !== leg.b);
            leg = { a: leg.b, b: choices[pick(choices.length)], step: leg.step + 1 };
            route.push(leg);
            if (route[0].step + 1 <= oldest) route.shift();
          }
          const point = ({ a, b }, u) => view(cubeCorners[a].map((v, i) =>
            spacing * (v + (cubeCorners[b][i] - v) * u)));
          const u = phase - leg.step;
          marker = point(leg, u);
          // The first face crossing occurs at the same fraction on every axis.
          const distance = half / (2 * spacing);
          if (u <= distance) active = leg.a;
          else if (u >= 1 - distance) active = leg.b;
          for (const part of route) {
            const start = Math.max(distance, oldest - part.step);
            const end = Math.min(1 - distance, phase - part.step);
            if (start >= end) continue;
            const age = (phase - part.step - end) * hop / ACTIVITY_SPEED;
            trail.push({ start: point(part, start), end: point(part, end), strength: 1 - age });
          }
        }

        // Cubic ease-out on release, cubic ease-in on return. The incoming
        // block stops on contact as the opposite one takes its full velocity.
        const beat = seconds / .81;
        const phase = beat - Math.floor(beat);
        const swing = (Math.floor(beat) % 2 ? -1 : 1) * (1 - Math.abs(2 * phase - 1) ** 3);
        const cubes = cubeCorners.map((sign, index) => {
          const moving = puzzle && sign[axis] === side;
          const transform = p => view(moving ? rotateCubePoint(p, axis, angle) : p);
          const offset = line ? (index - 3.5) * 3.36 +
            (index === 0 ? -5.6 * Math.max(0, swing) : index === 7 ? 5.6 * Math.max(0, -swing) : 0) : 0;
          const center = line ? [offset, 0, 0] : transform(sign.map(v => v * spacing));
          const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(transform);
          // Draw the far slice first even while the two layers are misaligned.
          const slice = puzzle ? sign[axis] * Math.sign(view([0, 1, 2].map(i => +(i === axis)))[2]) : 0;
          const block = projectBlock(center, axes, half, slice);
          block.index = index;
          block.glow = index === active ? 1 : 0;
          return block;
        });
        cubes.sort((a, b) => a.slice - b.slice || a.center[2] - b.center[2]);
        return { cubes, marker, trail, markerOpacity: search && active < 0 ? 1 : 0, width: line ? 40 : 20 };
      };
    }

    function projectBlock(center, axes, half, slice) {
      const vertices = cubeCorners.map(corner => {
        const delta = [0, 1, 2].map(k => half * (
          axes[0][k] * corner[0] + axes[1][k] * corner[1] + axes[2][k] * corner[2]
        ));
        return delta.map((v, k) => center[k] + v);
      });
      const faces = [];
      for (let k = 0; k < 3; k++) {
        const normal = axes[k];
        const front = normal[2] > 0;
        if (Math.abs(normal[2]) < .001) continue;
        const base = front ? 1 << k : 0;
        const u = 1 << ((k + 1) % 3), v = 1 << ((k + 2) % 3);
        const light = (front ? 1 : -1) * (-.52 * normal[0] + .8 * normal[1] + .29 * normal[2]);
        faces.push({ corners: [base, base | u, base | u | v, base | v], light });
      }
      return { center, axes, half, vertices, faces, slice };
    }

    // Match all eight positions together. A mask represents the destination
    // cells already used, so even the line-to-cube move takes only 256 cases.
    function matchBlocks(from, to) {
      const memo = new Map();
      function visit(i, mask) {
        if (i === from.length) return { cost: 0, order: [] };
        if (memo.has(mask)) return memo.get(mask);
        let best = { cost: Infinity };
        for (let j = 0; j < to.length; j++) {
          if (mask & (1 << j)) continue;
          const rest = visit(i + 1, mask | (1 << j));
          const [x, y, z] = from[i].center.map((v, k) => v - to[j].center[k]);
          const cost = x*x + y*y + .45*z*z + rest.cost;
          if (cost < best.cost) best = { cost, order: [j, ...rest.order] };
        }
        memo.set(mask, best);
        return best;
      }
      return visit(0, 0).order;
    }

    const cubeDot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
    const cubeCross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
    function cubeUnit(v) {
      const length = Math.hypot(...v);
      return v.map(x => x / length);
    }

    // Every unmarked cube has 24 equivalent orientations. Choose the nearest
    // one before interpolating so no block turns inside out or flattens.
    function alignedAxes(start, end) {
      let score = -Infinity, best;
      for (const x of end) for (const y of end) {
        if (x === y) continue;
        for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
          const a = x.map(v => v * sx), b = y.map(v => v * sy);
          const c = cubeCross(a, b);
          const value = cubeDot(start[0], a) + cubeDot(start[1], b) + cubeDot(start[2], c);
          if (value > score) { score = value; best = [a, b, c]; }
        }
      }
      return best;
    }

    function cubeTransition(from, to) {
      const order = matchBlocks(from.cubes, to.cubes);
      const pairs = from.cubes.map((a, i) => {
        const b = to.cubes[order[i]];
        return { a, b, axes: alignedAxes(a.axes, b.axes) };
      });
      return t => {
        if (t <= 0) return from;
        if (t >= 1) return to;
        const u = t*t*t * (10 + t * (6*t - 15));
        const mix = (a, b) => a + (b - a) * u;
        const vector = (a, b) => a.map((v, i) => mix(v, b[i]));
        const cubes = pairs.map(({ a, b, axes }) => {
          const x = cubeUnit(vector(a.axes[0], axes[0]));
          const z = cubeUnit(cubeCross(x, vector(a.axes[1], axes[1])));
          const half = mix(a.half, b.half) * (1 - .12 * Math.sin(Math.PI * u));
          const block = projectBlock(vector(a.center, b.center), [x, cubeCross(z, x), z], half, 0);
          block.glow = mix(a.glow, b.glow);
          return block;
        });
        cubes.sort((a, b) => a.center[2] - b.center[2]);
        const marker = from.marker || to.marker;
        return {
          cubes, width: mix(from.width, to.width),
          marker: marker && vector(from.marker || [0, 0, 0], to.marker || [0, 0, 0]),
          markerOpacity: mix(from.markerOpacity, to.markerOpacity),
          trail: from.trail.map(p => ({ ...p, strength: p.strength * (1 - u) })),
        };
      };
    }

    const ACTIVITY_SPEED = 2.25;
    function activityTimeline(initial, still, random = Math.random) {
      let state = initial, motion = cubeMotion(random), time = 0;
      let azimuth = 0;
      let scene = motion(state, 0), transition = null;
      const duration = .48;
      return {
        change(next) {
          if (next === state) return;
          state = next;
          time = 0;
          motion = cubeMotion(random);
          const first = motion(state, 0, azimuth);
          // Capture the actual on-screen pose, including interrupted moves.
          if (still) scene = first;
          else transition = cubeTransition(scene, first);
        },
        advance(dt = 0) {
          if (still || dt <= 0) return scene;
          time += dt * ACTIVITY_SPEED;
          if (transition && time >= duration) {
            time -= duration;
            transition = null;
          }
          if (!transition && state !== 'connecting') {
            // One turn every twelve real seconds, independent of the action speed.
            const activeTime = Math.min(dt, time / ACTIVITY_SPEED);
            azimuth = (azimuth + activeTime * Math.PI / 6) % (2 * Math.PI);
          }
          scene = transition ? transition(time / duration) : motion(state, time, azimuth);
          return scene;
        },
      };
    }

    function drawCubes(ctx, scene, dark) {
      const [shadow, highlight, seam] = dark
        ? [89, 229, '#211f1a'] : [48, 181, '#d1cdb7'];
      ctx.lineJoin = 'round';
      ctx.lineWidth = .42;
      ctx.strokeStyle = dark ? '#fff9e4' : '#000000';
      for (const { start, end, strength } of scene.trail) {
        ctx.globalAlpha = .64 * strength;
        ctx.beginPath();
        ctx.moveTo(start[0], -start[1]);
        ctx.lineTo(end[0], -end[1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.lineWidth = .3 - .13 * (scene.width - 20) / 20;
      for (const cube of scene.cubes) {
        for (const face of cube.faces) {
          const tone = Math.round(shadow + (highlight - shadow) * (.5 + face.light * .5));
          const shade = 1 + face.light * .28;
          const blend = (base, orange) => Math.round(base + (orange - base) * cube.glow);
          const red = blend(tone + 4, orangeRGB[0] * shade);
          const green = blend(tone, orangeRGB[1] * shade);
          const blue = blend(tone * .86, orangeRGB[2] * shade);
          ctx.fillStyle = 'rgb(' + red + ',' + green + ',' + blue + ')';
          ctx.strokeStyle = seam;
          ctx.beginPath();
          face.corners.forEach((idx, i) => {
            const [x, y] = cube.vertices[idx];
            if (i) ctx.lineTo(x, -y);
            else ctx.moveTo(x, -y);
          });
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
      if (scene.marker && scene.markerOpacity > 0) {
        ctx.globalAlpha = scene.markerOpacity;
        const [x, y] = scene.marker;
        ctx.beginPath();
        ctx.arc(x, -y, 1.15 * BALL_SCALE, 0, Math.PI * 2);
        ctx.fillStyle = ORANGE;
        ctx.fill();
        ctx.lineWidth = .42 * BALL_SCALE;
        ctx.strokeStyle = dark ? DARK.labelPrimary : LIGHT.labelPrimary;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    function createActivityIndicator({ size, state }) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      canvas.style.display = 'block';
      canvas.style.height = size + 'px';
      const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      let last = null, frame = 0, disposed = false;
      const timeline = activityTimeline(state, still);

      function repaint() {
        if (disposed) return;
        const scene = timeline.advance();
        const px = Math.round(size * Math.min(3, Math.max(2, window.devicePixelRatio || 1)));
        const width = Math.ceil(px * scene.width / 20);
        if (canvas.width !== width || canvas.height !== px) {
          canvas.width = width;
          canvas.height = px;
          canvas.style.width = size * width / px + 'px';
        }
        ctx.setTransform(px / 20, 0, 0, px / 20, width / 2, px / 2);
        ctx.clearRect(-width * 10 / px, -10, width * 20 / px, 20);
        drawCubes(ctx, scene, document.body.hasAttribute('data-ds-dark-theme'));
      }

      function tick(now) {
        if (disposed || document.hidden) return;
        if (last === null) last = now;
        if (now - last >= 1000 / 60 - 1) {
          timeline.advance(Math.min(100, now - last) / 1000);
          last = now;
          repaint();
        }
        frame = window.requestAnimationFrame(tick);
      }
      function visibility() {
        window.cancelAnimationFrame(frame);
        last = null;
        if (!document.hidden && !disposed) frame = window.requestAnimationFrame(tick);
      }
      repaint();
      if (!still) {
        document.addEventListener('visibilitychange', visibility);
        visibility();
      }
      return {
        canvas, repaint,
        setState(next) {
          if (next === state) return;
          state = next;
          timeline.change(next);
          repaint();
        },
        destroy() {
          disposed = true;
          document.removeEventListener('visibilitychange', visibility);
          window.cancelAnimationFrame(frame);
        },
      };
    }

    // DSH running-status adapter and activity detection.
    const HOST_SELECTOR = '[data-chat-running]'
    const CONTENT_CLASS = 'runningContent'
    const ICON_CLASS = 'runningIcon'
    const TEXT_CLASS = 'runningText'
    const CANVAS_SIZE = 20
    const SEARCH_ACTIVITIES = new Set(['search', 'webSearch', 'webFetch'])
    const SEARCH_TOOLS = new Set(['grep', 'glob', 'web_search', 'web_fetch'])

    const STYLE = `
    [data-nier-thinking-host] {
      position: relative;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: auto;
      height: calc(20px + var(--dsh-content-font-delta, 0px));
      overflow: visible;
    }

    [data-nier-thinking-host] > canvas {
      flex: none;
      display: block;
      pointer-events: none;
    }

    [data-nier-thinking-native] {
      display: none !important;
    }
    `

    /** Find the flex row that owns the icon and label without depending on a hash. */
    function findContent(root) {
      const direct = root.querySelector('[class*="' + CONTENT_CLASS + '"]')
      if (direct) return direct
      for (const child of root.children) {
        if (child.querySelector && (child.querySelector('svg') || child.querySelector('[class*="' + TEXT_CLASS + '"]'))) {
          return child
        }
      }
      return null
    }

    function findNativeIcon(content) {
      const byClass = content.querySelector('[class*="' + ICON_CLASS + '"]')
      if (byClass) return byClass
      const first = content.firstElementChild
      if (first && !hasClassToken(first, TEXT_CLASS)) return first
      return null
    }

    /**
     * Read the live work state from the Chat DOM around the running status.
     *
     * Chat exposes stable markers for the pieces this needs: a running compaction
     * row (`data-state="running"`), an active model retry row (`data-active`), and
     * the live process header (`data-process-activity` with an active
     * `data-shimmer`). The header disappears between turns, which is the
     * `connecting` state while the status is mounted.
     */
    function resolveState(root) {
      try {
        const column = root.parentElement
        if (!column) return 'connecting'
        const compression = ':is([data-chat-flow-kind="compaction"],[data-chat-flow-kind="manual-compaction"])'
        if (column.querySelector(compression + '[data-state="running"],' + compression + ' [data-state="running"]')) {
          return 'compacting'
        }
        if (column.querySelector('[data-retry-row][data-active]')) return 'connecting'

        const live = column.querySelectorAll('[data-step-process] [data-process-activity] [data-shimmer]')
        const marker = live[live.length - 1]
        if (marker) {
          const activity = marker.closest('[data-process-activity]')?.getAttribute('data-process-activity') ?? ''
          if (activity === 'thinking') return 'thinking'
          if (SEARCH_ACTIVITIES.has(activity)) return 'searching'
          if (activity !== '') return 'working'
        }
        const runningTool = column.querySelector(
          '[data-tool][data-state="running"], [data-tool][data-state="preparing"], '
          + '[data-program-call][data-state="running"], [data-program-call][data-state="preparing"]',
        )
        if (runningTool) {
          const name = runningTool.getAttribute('data-tool') ?? runningTool.getAttribute('data-program-call') ?? ''
          return SEARCH_TOOLS.has(name) || name.endsWith('_inspect') ? 'searching' : 'working'
        }
        if (column.querySelector('[data-chat-flow-kind="assistant-step"] [data-streaming]')) return 'thinking'
        return 'connecting'
      } catch {
        return 'thinking'
      }
    }

    function install() {
      if (typeof document === 'undefined' || !document.body) return () => {}

      const style = document.createElement('style')
      style.setAttribute('data-nier-thinking-style', '')
      style.textContent = STYLE
      ;(document.head || document.documentElement).append(style)

      const records = new Set()
      const byRoot = new WeakMap()
      let scheduled = false
      let disposed = false
      let rafId = 0
      let colorDirty = true
      let motionQuery = null

      const handleMotionChange = () => {
        if (disposed) return
        // Recreate instead of pausing: the renderer reads the media query when an
        // instance is created and paints its reduced-motion frame then.
        for (const record of Array.from(records)) destroy(record)
        sweep()
      }
      if (typeof window.matchMedia === 'function') {
        motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        if (typeof motionQuery.addEventListener === 'function') {
          motionQuery.addEventListener('change', handleMotionChange)
        } else if (typeof motionQuery.addListener === 'function') {
          motionQuery.addListener(handleMotionChange)
        }
      }

      function destroy(record) {
        records.delete(record)
        byRoot.delete(record.root)
        try {
          record.instance.destroy()
        } catch {
          // The renderer may already have stopped itself.
        }
        if (record.host.parentNode) record.host.remove()
        if (record.native) {
          record.native.removeAttribute('data-nier-thinking-native')
        }
      }

      function upgrade(root) {
        const state = resolveState(root)
        if (state === 'compacting') {
          const record = byRoot.get(root)
          if (record) destroy(record)
          return
        }
        const content = findContent(root)
        if (!content) return

        const existing = byRoot.get(root)
        if (existing && existing.content === content
          && existing.host.isConnected && existing.native.isConnected) {
          if (existing.state !== state) {
            existing.host.setAttribute('data-nier-thinking-state', state)
            existing.instance.setState(state)
            existing.state = state
          } else if (colorDirty) existing.instance.repaint()
          return
        }
        if (existing) destroy(existing)

        const native = findNativeIcon(content)
        if (!native) return

        const host = document.createElement('span')
        host.setAttribute('data-nier-thinking-host', '')
        host.setAttribute('aria-hidden', 'true')

        let instance
        try {
          instance = createActivityIndicator({ size: CANVAS_SIZE, state })
        } catch {
          return
        }

        const canvas = instance.canvas
        canvas.setAttribute('data-nier-thinking-canvas', '')
        canvas.setAttribute('aria-hidden', 'true')
        host.append(canvas)

        native.parentNode.insertBefore(host, native)
        native.setAttribute('data-nier-thinking-native', '')
        host.setAttribute('data-nier-thinking-state', state)
        const record = { root, content, native, host, instance, state }
        records.add(record)
        byRoot.set(root, record)
      }

      function sweep() {
        if (disposed) return
        for (const root of document.querySelectorAll(HOST_SELECTOR)) upgrade(root)
        for (const record of Array.from(records)) {
          if (!record.root.isConnected || !record.host.isConnected) destroy(record)
        }
        colorDirty = false
      }

      function schedule() {
        if (scheduled || disposed) return
        scheduled = true
        const run = () => {
          scheduled = false
          rafId = 0
          sweep()
        }
        if (typeof window.requestAnimationFrame === 'function') rafId = window.requestAnimationFrame(run)
        else rafId = window.setTimeout(run, 16)
      }

      function onMutations(mutations) {
        if (disposed) return
        if (!mutations) {
          schedule()
          return
        }
        const hasRecords = records.size > 0 || !!document.querySelector(HOST_SELECTOR)
        for (let i = 0; i < mutations.length; i += 1) {
          const m = mutations[i]
          if (m.type === 'attributes') {
            if (m.attributeName === SIDEBAR_ROLE_ATTR || m.attributeName === COMPOSER_SEAT_ATTR) continue
            if (hasRecords || m.attributeName === 'data-state' || m.attributeName === 'data-chat-flow-kind') {
              schedule()
              return
            }
            continue
          }
          if (hasElementNode(m.addedNodes) || (hasRecords && hasElementNode(m.removedNodes))) {
            schedule()
            return
          }
        }
      }

      const unsubscribeDom = subscribeBodyDom(onMutations, { attributes: true })
      const unsubscribeTheme = subscribeBodyTheme(() => {
        colorDirty = true
        schedule()
      })
      sweep()
      schedule()

      return () => {
        disposed = true
        unsubscribeDom()
        unsubscribeTheme()
        if (rafId) {
          if (typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(rafId)
          else window.clearTimeout(rafId)
          rafId = 0
        }
        if (motionQuery) {
          if (typeof motionQuery.removeEventListener === 'function') {
            motionQuery.removeEventListener('change', handleMotionChange)
          } else if (typeof motionQuery.removeListener === 'function') {
            motionQuery.removeListener(handleMotionChange)
          }
        }
        for (const record of Array.from(records)) destroy(record)
        style.remove()
      }
    }

    const SOURCE = 'dsh-theme-nier';

    function apply(ctx) {
      // 1) Palette override layer (reversible). Both schemes always supplied.
      ctx.effect(
        () => ctx.theme.overrideTokens(SOURCE, buildOverrideLayer()),
        'nier-automata-theme: alias-token overrides',
      );

      // 2) Global stylesheet for the frame decorative layer.
      ctx.effect(() => {
        const tag = document.createElement('style');
        tag.setAttribute('data-nier-automata-theme', '');
        tag.textContent = FRAME_CSS;
        document.head.appendChild(tag);
        document.body.classList.add('nier-theme');
        return () => {
          tag.remove();
          document.body.classList.remove('nier-theme');
        };
      }, 'nier-automata-theme: stylesheet');

      // 3) eight-cube activity indicator.
      ctx.effect(() => install(), 'nier-automata-theme: thinking indicator');

      const section = { id: SOURCE + '.art', order: 51, label: () => 'NieR' };
      ctx.slots.inject('settings.section', () => ctx.slots.register({
        ...section, name: 'settings.section',
      }, ArtSettings));
      ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
        ...section, name: 'settings.section.icon',
      }, ({ size = 16 }) => h('svg', { width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': true },
        h('path', { fill: 'currentColor', fillRule: 'evenodd', d: 'M8 0 16 8 8 16 0 8Z M8 3 3 8 8 13 13 8Z M8 6 10 8 8 10 6 8Z' }))));

      // 4) Frame overlay inside the frame-wide floating layer.
      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'nier-automata-frame',
        order: -1000,
        label: 'NieR:Automata frame',
      }, Frame));
    }

    return {
      name: SOURCE,
      inject: ['theme', 'slots'],
      apply,
    };
  },
});
