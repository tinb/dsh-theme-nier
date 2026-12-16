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
 *   3. A top-right ASCII YoRHa emblem whose characters rain in and settle.
 *   4. A built-in 27-dot 3D orbital thinking indicator decorates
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
    // Light: the classic warm beige menu paper.
    const LIGHT = {
      bgBase: '#d1cdb7',
      bgDocPreview: '#c7c3ac',
      bgDocSelection: 'rgba(157, 74, 44, 0.22)',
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
      brandNew: '#9d4a2c',
      brand: '#3f3b31',
      brandText: '#3f3b31',
      btnContrast: '#5f5a4e',
      btnElevated: '#d8d4bf',
      btnFloat: '#d8d4bf',
      btnFloatHover: '#cfcbb4',
      btnGhostBorder: '#948d79',
      btnGhostFill: '#cbc7b0',
      btnGhostHover: '#c4c0a9',
      btnInfoFill: '#8a4a30',
      btnInfoHover: '#9d5838',
      btnPrimaryDimmed: '#c9c5ae',
      btnPrimaryFill: '#3f3b31',
      btnPrimaryHover: '#55503f',
      cardFill: '#d6d2bd',
      cardFillHover: '#cfcbb4',
      cardTile: 'rgba(216, 212, 191, 0.5)',
      chartMsg: '#9d4a2c',
      chartSys: '#948d79',
      chartTools: '#6f6b54',
      hcBg: '#33312a',
      hcPri: '#f0ecd8',
      hcSec: '#c9c3ad',
      hcTer: '#a39c86',
      hcDone: '#b08a4a',
      hcErr: '#c97350',
      illBg: '#d8d4bf',
      illBacking: '#b9b39c',
      illDetail: '#b9b39c',
      illInset: '#cbc7b0',
      illShadow: '#cbc7b0',
      illSurface: '#cdc9b3',
      hovActive: 'rgba(69, 65, 58, 0.10)',
      hovHoverAccent: 'rgba(157, 74, 44, 0.14)',
      hovDanger: 'rgba(162, 65, 42, 0.08)',
      hovHoverSolid: '#cfcbb4',
      hovHover: 'rgba(69, 65, 58, 0.06)',
      jsonHover: 'rgba(69, 65, 58, 0.05)',
      jsonIcon: '#6f6959',
      jsonKeyword: '#7a4a2a',
      jsonNumber: '#7a4a2a',
      jsonProperty: '#6f5a52',
      jsonPunct: '#3f3b31',
      jsonString: '#9d4a2c',
      labelCaption: '#786f5b',
      labelDeepDiving: '#8a5a34',
      labelDeepDivingShimmer: '#b98a5e',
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
      link: '#7f3f24',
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
      bizPrimary: '#7f3f24',
      bizTertiary: '#dcd1b8',
      diffAdd: 'rgba(95, 107, 63, 0.12)',
      diffDel: 'rgba(162, 65, 42, 0.10)',
      fdAddedBg: '#cbd2bb',
      fdAddedGutter: '#d3d8c4',
      fdAddedMarker: '#5f6b3f',
      fdDeletedBg: '#dfcabd',
      fdDeletedGutter: '#e7d6cc',
      fdDeletedMarker: '#a2412a',
      donePrimary: '#715426',
      errPrimary: '#9a3d26',
      errSecondary: '#8f4728',
      idle: '#bcb6a0',
      succPrimary: '#4f5a33',
      succSecondary: '#66743f',
      succTertiary: '#dbe0cb',
      warnLabel: '#7c4f20',
      warnPrimary: '#86531f',
      warnSecondary: '#96622c',
      warnTertiary: '#e7dcc4',
      switchThumb: '#f0ecd8',
      toastAction: '#c97350',
      toastBg: '#33312a',
      toastLabel: '#f0ecd8',
      tipBg: '#33312a',
      tipKey: '#4a473b',
      tipLabel: '#f0ecd8',
      trajectory: '#9d4a2c',
      turnBg: '#cac6b0',
      turnBgHover: 'rgba(69, 65, 58, 0.06)',
      bubbleHi: '#bcb499',
      bubble: '#c9c2a8',
      uploadTrack: 'rgba(0, 0, 0, 0.08)',
      guideHero: '#c4c0a9',
      sidebarFlash: '#9d4a2c',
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
      focusRing: '#8a4527',
      // yorha-archive derived: 0.3rem grid line, two-tone button sweep, alert red.
      nierGridLine: '#ccc8b1',
      nierBtnA: '#b4af9a',
      nierBtnB: '#57544a',
      nierBtnText: '#57544a',
      nierBtnTextHover: '#b4af9a',
      nierAlert: '#cd664d',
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
      bgDocSelection: 'rgba(201, 115, 80, 0.28)',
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
      brandNew: '#c97350',
      brand: '#d9d4c0',
      brandText: '#d9d4c0',
      btnContrast: '#d9d4c0',
      btnElevated: '#3b382c',
      btnFloat: '#333026',
      btnFloatHover: '#3b382c',
      btnGhostBorder: '#797263',
      btnGhostFill: '#3b382c',
      btnGhostHover: '#454237',
      btnInfoFill: '#9c5030',
      btnInfoHover: '#8f4a2a',
      btnPrimaryDimmed: '#3b382c',
      btnPrimaryFill: '#d9d4c0',
      btnPrimaryHover: '#c9c3ac',
      cardFill: '#2b2922',
      cardFillHover: '#333026',
      cardTile: 'rgba(217, 212, 192, 0.05)',
      chartMsg: '#c97350',
      chartSys: '#9c9580',
      chartTools: '#9a8f6a',
      hcBg: '#2b2922',
      hcPri: '#f0ecd8',
      hcSec: '#c9c3ad',
      hcTer: '#a39c86',
      hcDone: '#c0a15e',
      hcErr: '#cf6a4e',
      illBg: '#2b2922',
      illBacking: '#3b382c',
      illDetail: '#797263',
      illInset: '#3b382c',
      illShadow: '#3b382c',
      illSurface: '#454237',
      hovActive: 'rgba(217, 212, 192, 0.14)',
      hovHoverAccent: 'rgba(201, 115, 80, 0.20)',
      hovDanger: 'rgba(207, 106, 78, 0.15)',
      hovHoverSolid: '#3b382c',
      hovHover: 'rgba(217, 212, 192, 0.08)',
      jsonHover: 'rgba(217, 212, 192, 0.05)',
      jsonIcon: '#9c9580',
      jsonKeyword: '#d7a26e',
      jsonNumber: '#d7a26e',
      jsonProperty: '#c9a58a',
      jsonPunct: '#d9d4c0',
      jsonString: '#cf8a63',
      labelCaption: '#8a8470',
      labelDeepDiving: '#c98a5a',
      labelDeepDivingShimmer: '#e0a878',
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
      link: '#d98a63',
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
      bizPrimary: '#c97350',
      bizTertiary: '#3a332a',
      diffAdd: 'rgba(95, 120, 70, 0.16)',
      diffDel: 'rgba(207, 106, 78, 0.14)',
      fdAddedBg: '#2b3427',
      fdAddedGutter: '#222a1e',
      fdAddedMarker: '#6ba85a',
      fdDeletedBg: '#3a2a24',
      fdDeletedGutter: '#2b1f1a',
      fdDeletedMarker: '#cf6a4e',
      donePrimary: '#c0a15e',
      errPrimary: '#dd8a6e',
      errSecondary: '#dd8a6e',
      idle: '#6a6450',
      succPrimary: '#8a9a5f',
      succSecondary: '#9cab6f',
      succTertiary: '#2f3626',
      warnLabel: '#d0a066',
      warnPrimary: '#c08a4a',
      warnSecondary: '#d0a066',
      warnTertiary: '#3a3327',
      switchThumb: '#6a6450',
      toastAction: '#e0a878',
      toastBg: '#33312a',
      toastLabel: '#f0ecd8',
      tipBg: '#3a372c',
      tipKey: '#524e3f',
      tipLabel: '#f0ecd8',
      trajectory: '#c97350',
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
      focusRing: '#d98a63',
      nierGridLine: '#322f27',
      nierBtnA: '#3b382c',
      nierBtnB: '#c9c4ae',
      nierBtnText: '#d9d4c0',
      nierBtnTextHover: '#1b1a15',
      nierAlert: '#e08566',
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

    // 60-column pure-ASCII rendition of the YoRHa emblem (swords + wings), generated
    // from the reference image and used by the top-right character-rain mark.
    const ASCII_EMBLEM = [
      "                     -                -",
      "                    =@               .@-",
      "                    @+-              ##=",
      "                   -@-=              @+--",
      "                   *@:-:     =-     -@+.=",
      "                   %@:.=    .@#     +@* +",
      "                  .@@- +    *@==    #@* +",
      "                  :@@- +    %@.+    %@* +.",
      "                  :@@- *    @@ +    %@* +:",
      "                  -@@- +   .@@ +.   @@* =:",
      "                  =@@- + -.:@@ +.:: @@* =-",
      "                  +@@- +.@+:@@ =.##.@@* -=",
      "                  -#@=.=:@%-@@ =-@%.#@#.=:",
      "                .*#*=-+##+**@@ -#*=**+-=*#+",
      "                :**@%=@##==@@@ -@:*#%@=@@#*.",
      "                   .@@+ :#*+@@ -+##. *@#",
      "                   *@=@= :-:*%-=:-. *@+@=",
      "            .***-  .%#-#+-+%#:=%%+-+#-%#   =**+",
      "           =-@@@=*+. *#+**+:@%%#:+**+#+ :+++@@@:-",
      "           ++*@*-@@* .%@###.*@@=:###@*  #@@:#@=*=",
      "        .=##*=@@=*@%:@@: .-+@@@%=-. =@@.@@+=@@-+-::.",
      "      :*@@#==@@@@+=%=**-:  =*@@+- .:-*+=%-+@@@@+-..::.",
      "    -#%#=:.:*-:=*@#-%%#%@%.=%@@#=:@@%#%%:#@*=:-%@@#+=--.",
      " .+##+-::...     :@*=@@@@@@#:@%:%@@@@@@=*@.      .-+*****-",
      ":==.           .#%@-*%+++*%@+--#@%*++*%%::-=          ..-==.",
      "               #@@= =+     =@*:%-     +@%. :+",
      "              =@@: --.    -@@@  =:    .*@@= --",
      "             .@%.:=:      :@@@  +.      :#@* +.",
      "             %#:-:         #@% .+         -%#:=",
      "            +%--           -@% =:           =##-",
      "           -%:              @% +             .+%.",
      "           :                +%--               .:",
      "                            .@*",
      "                             #+",
      "                             .",
    ];

    const ASCII_LUNAR_TEAR = [
      "             :=======-:.",
      "             .=+++++++++=-:",
      "              ==+++++===++++-          :::::.",
      "              -++++++===++=++:    :=====-:  .",
      "              :+=+**+++++++++=  :+***+=:::-=-",
      "               +*+***+++++++++ -*****++==+=:",
      "               +********+*+++=-******+*+*=",
      "               =*************++*+*******=",
      "               -**************++++****+-",
      "               .**************++++***+:        .:-===.",
      "       :---::   -#***#**#*****+*++**=  :::-=++++***=:",
      "    :---=+++++-: =*************+***+-=++*****+**+-",
      "   :----==+++***+--*####*####*************+++++-",
      " :---===+++*******++*######******####**+++**+-",
      " :-===++++*************####*##**##**++++**+-",
      " -====++*****************###*####**++***+:",
      " :=++++************#**######%####**##*=:",
      "  :=+++**************####%%#%%##*##+-",
      "    :=+********##***+++++=++*##*#*",
      "       :--======--:.::...:. -=-=+%+",
      "                   :::  :      : :*#-",
      "               .:::-::::::         -#+",
      "             ::-----------:.         +*-",
      "            ::------====--:::         :=+-",
      "           .--==--==++==-----           :==:",
      "            -======++++====-:             .--:",
      "            :======++++===-.                .-:",
      "             ====++++++==-",
      "              =+=+++++=-.",
      "              .===++=-.",
      "               :=++-:",
      "                -=:",
    ];

    const ASCII_POD_042 = [
      "         =+*###+",
      "         +#%#***",
      "         =*##**+",
      "         =*##**#",
      "         -*%%%#+",
      "           =@%",
      "            %%",
      "         ---**-----===---------",
      "        +++++======++++##*******",
      "       -==++++=======+*#********:",
      "       :==+++=+=+====++*********:",
      "       :=============++**++*****-",
      "        =============++*++++++++-",
      "        =====+=======++*+++**+++-",
      "        ===============++*+***+*-",
      "        ===============+**+++++*=",
      "        -===========-==+***++++*=",
      "        -=======-===-=++**+++++*+            :==",
      "        -===+=======-=++**+++++*+            #%%+",
      "        -=======-----=+****+++**+        -=++#%%#=+-",
      "        :=========---=++**++*++++ =+**%@%+-=#%@%*%%@+",
      "        :====-------=+*########* +%%@%+-- -#%@@%*%%@*",
      "          --+*+**###%%%@%#=---   +%%@*=*%@%%%%%@@%#-",
      "            *#%%@@@%%@%@@%*++*++*#%%@@@@@%@*-  %%%%*-",
      "      *%%%@##@@%##@**%%%@%*#@@%##*%@@%%@#=   -#@%%%%%%:",
      "     +%%%%#=%%%++*%##%%%%*=#@@##**@@@@%      *%%#***#%*",
      "     =%%%%%+%%%#+#%#+#@@%@#%@@@###%@@%=      -#%#***#%*",
      "      =##%@%#%#%#**+=+##%@@%%%@@%#%%%=        +@%%%%%+",
      "          %%# -#**#*****#%%%@%%=- +%%%       -*%%%%%%:",
      "          +%%* -- -=++*%%%%%%%     #%#-     =*##**#%=",
      "          =%#-       -*#####%=  =#%%*     :+*******#",
      "    -==+#%%#=      :=######*:==%@%@*     -+**+++***-",
      "     ==-#*-      .-+######= -+-#%#-    :=+*+++++*+",
      "     = -=       :+***###*:  ----+     -+*++==++*=",
      "               *#%#*###=            :=+*++++++*:",
      "            .:=#@@@%%*             =%%%#*++**+",
      "           *****#@@*-            :=***#@%#**-",
      "          %%%%%+=+%*-           =#%**++#@%*",
      "       =%*#%%%=    *@*         -%%= ##%%*-",
      "       *@ *@=       *%-      -@%+- *%*+@+",
      "       #@+@%         @#-     #@= =%%+ *@-   -",
      "    -=++#@@*          --    -@* -@%-  =@#*#++%",
      "        ==-               =*#+  %%-    **=",
      "                          -  =*#*-",
    ];

    const ASCII_MAMA = [
      "           ::::::::::::.",
      "        ::::..:::.......:::",
      "      --::::::::...........::",
      "    :=-::::.:................::",
      "    =-::::::..:......=*+:....:.:.",
      "   +---:::::--.:.....+@%#:....:::::",
      "  -==-:::::*@%=::.....==+-.:.:.:::::",
      "  +==-:::::-##%-.::::..:..:....:::::-",
      "  *==--:::::-=-::::::::::::::::::::-:-",
      "  *==--:::::::::::::::::::::::::::::---:",
      "  +===--::::::::::::::::::::::--:.:.:::-=:",
      "  +====---::::::::::::::::::::--:::::::::---:::::.",
      "  -+=====---:::::::::::::::----==----===--------:::-:----",
      "   +=-=====---:::--------:----==+=--==-------======--=++**",
      "   -=--======---::::-=============----------=======+#++++#",
      "    +=---======----:-------------==-=======------=+*++*+*+",
      "    -+=+-:=+=---=========-----::::::::-=+*##=---+**#****=",
      "     +=++---====-==========-=-----::=+++*++#+++**+*-  -:",
      "     :=-+=----======----=---------=*#**+++++==****=",
      "      =--==-------=+===--===-----+###%##*#*+====+*++*=",
      "      =---=----------===---=====*######%#*#*++++*++++",
      "      ==--==--------===+**+=-===+###%%%%%*+*+++++*+-",
      "      ----==---:-=+*##**++**---+##**##%%%@%*++**+-",
      "      ---=-+--:-+#######**+---+*++=++++**%%%%=",
      "      --:-===:-**##%%%##%#+++*++++++++:   -+#%*:",
      "      -=::-=+=+*+++*%@@%%%+++*++++++*        -+=",
      "      +++====#+=**+=+#@@%%*++**++===+",
      "      *+**#+==++++++==+%@%%-:+==++=-",
      "       =++***+++++**====*%%#  :::",
      "                 -==-:    *@*",
      "                           -#=",
    ];

    const ASCII_WATCHER_CREST = [
      "                             -=",
      "                             +*",
      "                             ##",
      "                            -%+=",
      "                            #@:*",
      "                           =@@ ==",
      "         ::               .%@@: *:                :",
      "         :*+:             #@@@: -*             :+*:",
      "          :##=--         *@@@%:  =+         :+*##:",
      "            #%+-==-:    :*#%@@::-:+:    :-+#@#=+.",
      "            :%@*: -*  -=+*#*+#=+##*+=:  #@@%+ +:",
      "             -@@@+=##@@@@%##*:-*#%%@@@%##%+: +=",
      "              =*#@@@%*****##%%%%##****#%@@%*==",
      " -==-::::::  :+%@%*+*#@@@@@@@@@@@@@@@%#*+*@@%=      ::--==-",
      " .-*##+=-:=+=%@%++%@##@-%#- =@@- -#%-@#%@#=+@@%-+%%@%#*#*-.",
      "    :*%@#*=#@@*=#@#- @=*%  =%@@#- :@++% -%@*=#@@%%*====:",
      "      :*@#%@@+=@@+  :@=*%  -#@@*-  @*=%   *@%=*@@*-==-",
      "         =@@+=@@#    *%-%#:  -:  -##-%+    %@@-#@@=:",
      "   :+==+*@@#:@@@#     *%+*#*+==*##*+%+     %@@%:%@%+====",
      "   :*+%@@@@%#@@@@%*:   -******##**#*-   -*%@@@@#%@@@@%**",
      "    -=:-+#%%%#***##=  :=*@@@@%++===-:   +*****#%@%#*-:+-",
      "     -==-  =*%%%%%#*+--#@@@@@%     =###%%@@@@%#*-  :-=:",
      "       :--*%%#####%@@@%*=+#@@%  -*%@@@@@%#####%@@+:-:",
      "         =*-        .-+#%#+=%%:=*@@@#=:         -#+",
      "          :==--::::::----+%#=#+:*@+::===----------:",
      "             ::------:::*=-*+:  #*-#@*-:    .:.",
      "                        =%:##=  -#@@=",
      "                         @*=@@*  :++",
      "                        =@%:@@@=",
      "                        *@%:@@@@+",
      "                         *=*@@@@@-",
      "                          +@@@@@@-",
      "                         +@@@@@@@:",
      "                         -%@@@@@#",
      "                          :@@@@@+",
      "                           =@@@@:",
      "                            *@@*",
      "                            :@%",
      "                             +=",
    ];

    const ASCII_EMIL = [
      "                      -=++******+++==-",
      "                :=+***+==-::     ::---====-",
      "             =*##+=:                      :=+=:",
      "           +##=                               ==-",
      "         **=                                    :=-",
      "       +*=                                        :=:",
      "      *+                                            ==",
      "    -#=                                              =+",
      "   -#-     =*#****+                      -+***+=      =+",
      "   #=    -%*++=-==*#                    ##++=+**#+     ==",
      "  +*     %=-=    + *#                  #*:=   :+-##     +-",
      "  #:    =@ *     +--%                 :@ +=    -+ @:    -+",
      " =*      %+:=   -=-%+                  ##:+:   =-=%      +-",
      " ++     +-#*++++**#=       =-  :=-      *#+*+=+++#=      +=",
      " +*     +: -==+==-        =@#  +@*       :=+***++ :#-    ++",
      " =*                        :    :                        *=",
      " :#    :-                                          =     #-",
      "  *+    *+           --===++++=++====-::          **    =*",
      "  :%:    +*-  -+*###%#@*%#=%++@=*%=%#*%*#**+=-  =#=     *-",
      "   =#     :*%@@@%=#:# # ++ *::# =* #=-#:#-%=@@@%*:     *=",
      "    +%:     :+%@%+*++*+*+*=+*=#-*=*+**+***#*@%+:      *=",
      "     =#=       -+*#%*#-#+**=*:%:#=#**#+%#%#+-       =*-",
      "       **:        :=+*##%%%%%%@@%%%%%##*=:        -**",
      "        -**-                                    =**:",
      "          -**=:                              -+*+:",
      "             =**+-                       :=+**=",
      "                -++++=--:          :-=+**+=:",
      "                     -=+++*********++=-",
    ];

    const ASCII_PLAYLIST = [
      ASCII_EMBLEM,
      ASCII_LUNAR_TEAR,
      ASCII_POD_042,
      ASCII_MAMA,
      ASCII_WATCHER_CREST,
      ASCII_EMIL,
    ];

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

    // Compiled DSH 0.3.0-rc.2 class names are kept here for upgrade checks.
    const CONVERSATION_ROOT = '.an3WzG_root';
    const PAPER = '.mP3x-q_frame,.mP3x-q_centerCol,.mP3x-q_bottomRow,[class*="_centerCol"],[class*="_bottomRow"]';
    const SIDEBAR = '[data-sidebar-scrollport]';
    const SESSION_ROW = '[data-row-key^="session:"]';
    const FRAME_CSS = [
      '.nier-frame{position:fixed;inset:0;pointer-events:none;overflow:hidden;',
      '  animation:nier-frame-fade .9s ease both;}',
      // The host paints its own opaque `background:` shorthand on each paper
      // surface, and its Windows-titlebar variants raise that to two-class
      // specificity. A single-class `background-image` therefore loses as soon
      // as the host's stylesheet happens to load last — which is what a restart
      // can flip. Anchor the rule on `body.nier-theme` (0,2,1) and keep
      // `!important` so the texture survives any injection order.
      'body.nier-theme :is(' + PAPER + ',' + CONVERSATION_ROOT + '){',
      '  background-image:linear-gradient(to right,var(--nier-grid-line) 1px,transparent 0),',
      '  linear-gradient(to bottom,var(--nier-grid-line) 1px,transparent 0)!important;',
      '  background-size:.3rem .3rem!important;}',
      // The sticky composer seat used to paint its own opaque fade across the
      // bottom of the conversation, which hid the single grid layer. Drop that
      // fade so the one existing grid runs unchanged to the bottom edge.
      'body.nier-theme [data-composer-seat]{background-image:none!important;}',
      CONVERSATION_ROOT + '{isolation:isolate;}',
      '.nier-frame__vignette{position:absolute;inset:0;contain:strict;transform:translateZ(0);background:',
      '  radial-gradient(130% 130% at 50% 46%,transparent 56%,color-mix(in srgb,var(--dsw-alias-label-primary) 17%,transparent) 100%);}',
      '.nier-frame__boot{position:absolute;left:0;right:0;top:0;height:36%;opacity:0;',
      '  background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--dsw-alias-brand-primary-new-colorprimary-new-color) 12%,transparent),transparent);',
      '  animation:nier-frame-boot 2.6s ease-out 1 both;}',
      // Character-art-width waterfall: a 210px strip in the YoRHa emblem's own
      // top-right seat. It is mounted inside the conversation root's stacking
      // context with z-index:-1: above the base colour and grid, below the UI.
      '.nier-ascii-layer{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;}',
      '.nier-ascii{position:fixed;top:0;right:12px;bottom:0;width:210px;opacity:.55;pointer-events:none;contain:strict;transform:translateZ(0);}',
      '.nier-ascii canvas{display:block;}',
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
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]){position:relative;border-radius:0!important;letter-spacing:.02em;',
      '  background-image:linear-gradient(90deg,var(--nier-btn-a) 50%,var(--nier-btn-a) 50%,var(--nier-btn-b) 50%,var(--nier-btn-b) 100%)!important;',
      '  background-size:200% 100%!important;background-position:0 0!important;',
      '  color:var(--nier-btn-text)!important;',
      '  transition:background-position .2s linear,color .2s linear!important;}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"])::before,:is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"])::after{content:"";position:absolute;left:0;width:100%;height:0;',
      '  background:var(--nier-btn-b);transition:height .2s linear,transform .2s linear;pointer-events:none;}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"])::before{top:0;}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"])::after{bottom:0;}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]):hover:not(:disabled){background-position:-100% 0!important;color:var(--nier-btn-text-hover)!important;}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]):hover:not(:disabled) *{color:var(--nier-btn-text-hover)!important;}',
      // Keep the Ctrl+N shortcut hint on the New Session button plain (no keycap boxes) and crisp against the hover sweep.
      ':is(button[class*="_newSession"],[class*="_newSessionRow"]) :is(kbd,[class*="shortcut" i],[class*="hotkey" i],[class*="kbd" i],[class*="key" i]){background:transparent!important;border:0!important;box-shadow:none!important;}',
      ':is(button[class*="_newSession"]:hover:not(:disabled) :is(kbd,[class*="shortcut" i],[class*="hotkey" i],[class*="kbd" i],[class*="key" i],[class*="hint" i],[class*="accel" i],span:last-of-type),[class*="_newSessionRow"]:hover :is(kbd,[class*="shortcut" i],[class*="hotkey" i],[class*="kbd" i])){color:var(--dsw-alias-label-primary-inverted)!important;}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]):hover:not(:disabled)::before{height:2px;transform:translateY(-8px);}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]):hover:not(:disabled)::after{height:2px;transform:translateY(8px);}',
      ':is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]):disabled{opacity:.6!important;}',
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
      // Transcript thinking indicator: olive orbital-canvas ink and olive label.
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
      '  :is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"]),:is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"])::before,:is(button[class*="_button"]:not([aria-label]),button[class*="_newSession"],button[class*="_primary"])::after{transition:none!important}',
      '  :is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"]),:is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::before,:is([class*="_sessionRow"],[class*="_navCell"],[role="menuitem"])::after{transition:none!important}',
      '  [class*="_spinner"][data-state="ongoing"],[class*="_spinner"][data-state="ongoing"]::before,[class*="_spinner"][data-state="ongoing"]::after{animation:none!important}}',
    ].join('\n');

    const ASCII_RAIN_GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>\\/|[]{}()=+*#%$&@?!';
    const ASCII_REFRESH_INTERVAL_MS = 120000;

    /** Read the active deep-olive ink written by the theme token layer. */
    function readNierOlive() {
      const value = window.getComputedStyle(document.body).getPropertyValue('--nier-olive').trim();
      return value || '#4e4b42';
    }

    /**
     * Top-right ASCII artwork display. A waterfall of fixed random glyphs
     * rains down every column; a slot's correct glyph lands on it and stays,
     * while wrong glyphs keep falling. Once settled, a periodic waterfall wave
     * washes the previous artwork down off-screen and rains in the next artwork
     * from `ASCII_PLAYLIST`. Theme switches recolor a settled canvas without
     * replaying the rain.
     */
    function YorhaAscii() {
      const canvasRef = React.useRef(null);
      React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const cols = ASCII_PLAYLIST.reduce(
          (maxCols, art) => art.reduce((max, line) => Math.max(max, line.length), maxCols),
          60,
        );
        const maxArtRows = ASCII_PLAYLIST.reduce(
          (maxRows, art) => Math.max(maxRows, art.length),
          0,
        );
        const cellW = 3.5;
        const cellH = 7;
        const width = cols * cellW;
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        const viewW = width;
        let viewH = document.documentElement.clientHeight || window.innerHeight;
        const originY = 80;
        const anchorCenterY = originY + (ASCII_PLAYLIST[0].length * cellH) / 2;
        const artBandCssH = Math.ceil(originY + maxArtRows * cellH + 40);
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
        const uniqueSet = new Set();
        for (let a = 0; a < ASCII_PLAYLIST.length; a += 1) {
          const art = ASCII_PLAYLIST[a];
          for (let r = 0; r < art.length; r += 1) {
            const line = art[r];
            for (let c = 0; c < line.length; c += 1) {
              const ch = line[c];
              if (ch !== ' ') uniqueSet.add(ch);
            }
          }
        }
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
          const settledH = Math.max(1, Math.round(Math.min(viewH, artBandCssH) * scale));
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

        const buildCells = (art) => {
          const artOriginY = Math.max(26, Math.round(anchorCenterY - (art.length * cellH) / 2));
          const list = [];
          for (let row = 0; row < art.length; row += 1) {
            const line = art[row];
            for (let col = 0; col < line.length; col += 1) {
              const char = line[col];
              if (char === ' ') continue;
              const ox = col * cellW + cellW / 2;
              const oy = row * cellH + cellH / 2;
              const y = artOriginY + oy;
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
        let artIndex = 0;
        // Per-artwork aging weights: just-played resets to 0 (0% chance next
        // round), while every unplayed artwork gains +1 weight each round.
        const artWeights = ASCII_PLAYLIST.map((_, idx) => (idx === artIndex ? 0 : 1));
        const pickNextArtIndex = () => {
          if (ASCII_PLAYLIST.length <= 1) return 0;
          let total = 0;
          for (let i = 0; i < artWeights.length; i += 1) total += artWeights[i];
          let roll = Math.random() * total;
          let picked = artIndex;
          for (let i = 0; i < artWeights.length; i += 1) {
            if (artWeights[i] <= 0) continue;
            roll -= artWeights[i];
            if (roll < 0) {
              picked = i;
              break;
            }
          }
          if (picked === artIndex) {
            picked = artWeights.findIndex((w) => w > 0);
            if (picked < 0) picked = 0;
          }
          for (let i = 0; i < artWeights.length; i += 1) {
            artWeights[i] = i === picked ? 0 : artWeights[i] + 1;
          }
          return picked;
        };

        let ink = readNierOlive();
        buildAtlas(ink);
        let cells = buildCells(ASCII_PLAYLIST[artIndex]);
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
          if (disposed || reduced) return;
          if (refreshTimer) window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => {
            refreshTimer = 0;
            if (disposed || reduced) return;
            if (document.hidden) {
              pendingRefresh = true;
              return;
            }
            startCycle(true);
          }, ASCII_REFRESH_INTERVAL_MS);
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
            artIndex = pickNextArtIndex();
            cells = buildCells(ASCII_PLAYLIST[artIndex]);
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

        const syncMotion = () => {
          if (disposed) return;
          reduced = Boolean(motion?.matches);
          if (!reduced) return startCycle(false);
          if (raf) window.cancelAnimationFrame(raf);
          if (refreshTimer) window.clearTimeout(refreshTimer);
          refreshTimer = 0;
          pendingRefresh = false;
          finishCycle();
        };
        motion?.addEventListener('change', syncMotion);
        syncMotion();

        const onResize = () => {
          if (resizeTimer) window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            resizeTimer = 0;
            if (disposed) return;
            fitCanvas();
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
        const observer = new MutationObserver(() => {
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
        observer.observe(document.body, { attributes: true, attributeFilter: ['style', 'data-ds-dark-theme'] });
        return () => {
          disposed = true;
          if (raf) window.cancelAnimationFrame(raf);
          if (refreshTimer) window.clearTimeout(refreshTimer);
          if (resizeTimer) window.clearTimeout(resizeTimer);
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibilityChange);
          motion?.removeEventListener('change', syncMotion);
          observer.disconnect();
          atlasCanvas.width = 0;
          atlasCanvas.height = 0;
          releaseSettledCanvas();
        };
      }, []);
      return h('div', { className: 'nier-ascii', 'aria-hidden': 'true' },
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
        let cachedSp = null;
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
        const onOver = (event) => {
          const row = rowOf(event.target);
          const sp = sidebarOf(event.target);
          if (sp) cachedSp = sp;
          const inSidebar = !!sp && !!row;
          const hoverChanged = inSidebar !== hovering;
          if (inSidebar) target = row;
          hovering = inSidebar;
          if (row || hoverChanged || inSidebar) snap();
        };
        const onOut = (event) => {
          const fromSidebar = !!sidebarOf(event.target);
          const toSp = sidebarOf(event.relatedTarget);
          if (toSp) cachedSp = toSp;
          const toSidebar = !!toSp && !!rowOf(event.relatedTarget);
          if (!hovering && !fromSidebar && !toSidebar) return;
          if (!rowOf(event.relatedTarget)) target = selectedRow();
          hovering = toSidebar;
          snap();
        };
        const onScroll = (event) => {
          const t = event.target;
          if (!cachedSp || !cachedSp.isConnected) {
            cachedSp = document.querySelector(SIDEBAR);
          }
          if (cachedSp && t !== document && t !== cachedSp
            && !(t && typeof t.contains === 'function' && t.contains(cachedSp))) {
            return;
          }
          scheduleSnap();
        };
        const onClick = (event) => {
          const sp = sidebarOf(event.target);
          if (!sp) return;
          cachedSp = sp;
          target = rowOf(event.target) || null;
          scheduleSnap();
        };
        const onResize = () => scheduleSnap();
        document.addEventListener('pointerover', onOver);
        document.addEventListener('pointerout', onOut);
        document.addEventListener('scroll', onScroll, { capture: true, passive: true });
        document.addEventListener('click', onClick, { capture: true, passive: true });
        window.addEventListener('resize', onResize);
        const selectionObserver = new MutationObserver(scheduleSnap);
        const bindSelection = () => {
          selectionObserver.disconnect();
          const sidebar = document.querySelector(SIDEBAR);
          if (sidebar) selectionObserver.observe(sidebar, {
            subtree: true, childList: true, attributeFilter: ['aria-selected', 'data-row-key'],
          });
          return sidebar;
        };
        let observedSidebar = bindSelection();
        const timer = window.setInterval(() => {
          if (document.hidden) return;
          if (!observedSidebar?.isConnected) {
            observedSidebar = bindSelection();
            hovering = false;
          }
          snap();
        }, 1200);
        snap();
        return () => {
          document.removeEventListener('pointerover', onOver);
          document.removeEventListener('pointerout', onOut);
          document.removeEventListener('scroll', onScroll, { capture: true, passive: true });
          document.removeEventListener('click', onClick, { capture: true, passive: true });
          window.removeEventListener('resize', onResize);
          window.clearInterval(timer);
          selectionObserver.disconnect();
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
        let raf = 0;
        let clearInstantRaf = 0;
        let boundScrollport = null;
        let domObserver = null;
        let resizeObserver = null;

        const clearInstantSoon = () => {
          if (clearInstantRaf) window.cancelAnimationFrame(clearInstantRaf);
          clearInstantRaf = window.requestAnimationFrame(() => {
            clearInstantRaf = 0;
            rules.classList.remove('is-instant');
          });
        };

        const bindObservers = (sp) => {
          if (boundScrollport && !boundScrollport.isConnected) {
            if (domObserver) domObserver.disconnect();
            if (resizeObserver) resizeObserver.disconnect();
            boundScrollport = null;
            if (domObserver) domObserver.observe(document.body, { childList: true, subtree: true });
          }
          if (sp && sp !== boundScrollport) {
            boundScrollport = sp;
            if (domObserver) {
              domObserver.disconnect();
              domObserver.observe(sp, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['aria-expanded', 'class', 'style', 'hidden', 'data-state'],
              });
            }
            if (resizeObserver) {
              resizeObserver.disconnect();
              resizeObserver.observe(sp);
            }
          }
        };

        const snapRules = (fromScroll = false) => {
          const sp = (boundScrollport && boundScrollport.isConnected)
            ? boundScrollport
            : document.querySelector(SIDEBAR);
          bindObservers(sp);

          const nodeList = sp ? sp.querySelectorAll(SESSION_ROW) : [];
          let top = Infinity;
          let bottom = -Infinity;
          let left = 0;
          let count = 0;
          for (let i = 0; i < nodeList.length; i += 1) {
            const box = nodeList[i].getBoundingClientRect();
            if (box.width <= 0 || box.height <= 0) continue;
            if (count === 0) left = box.left;
            if (box.top < top) top = box.top;
            if (box.bottom > bottom) bottom = box.bottom;
            count += 1;
          }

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

        const onScroll = (event) => {
          const t = event.target;
          if (boundScrollport && t !== document && t !== boundScrollport
            && !(t && typeof t.contains === 'function' && t.contains(boundScrollport))) {
            return;
          }
          scheduleSnap(true);
        };
        const onResize = () => scheduleSnap(false);

        domObserver = new MutationObserver(() => scheduleSnap(false));
        const initialSp = document.querySelector(SIDEBAR);
        if (typeof ResizeObserver === 'function') {
          resizeObserver = new ResizeObserver(() => scheduleSnap(false));
        }
        if (initialSp) {
          bindObservers(initialSp);
        } else {
          domObserver.observe(document.body, { childList: true, subtree: true });
        }

        document.addEventListener('scroll', onScroll, { capture: true, passive: true });
        window.addEventListener('resize', onResize);
        const timer = window.setInterval(() => {
          if (!document.hidden) snapRules(false);
        }, 1500);
        snapRules(false);
        return () => {
          document.removeEventListener('scroll', onScroll, { capture: true, passive: true });
          window.removeEventListener('resize', onResize);
          window.clearInterval(timer);
          if (raf) window.cancelAnimationFrame(raf);
          if (clearInstantRaf) window.cancelAnimationFrame(clearInstantRaf);
          if (domObserver) domObserver.disconnect();
          if (resizeObserver) resizeObserver.disconnect();
        };
      }, []);
      return h('div', { className: 'nier-rules', 'aria-hidden': 'true', ref: rulesRef });
    }

    /**
     * Mounts the character-art canvas inside the conversation root's stacking
     * context, in a layer below its children: base colour -> grid -> ascii ->
     * everything else. A single plain-DOM host element is reused and re-attached
     * across `.an3WzG_root` remounts so switching sessions does not remount
     * `YorhaAscii` or replay its animation.
     */
    function AsciiLayer() {
      const [host, setHost] = React.useState(null);
      React.useEffect(() => {
        const hostEl = document.createElement('div');
        hostEl.className = 'nier-ascii-layer';
        let mounted = false;
        let syncRaf = 0;
        const sync = () => {
          const root = document.querySelector(CONVERSATION_ROOT);
          if (!root) return;
          if (hostEl.parentNode !== root) {
            for (const extra of root.querySelectorAll(':scope > .nier-ascii-layer')) {
              if (extra !== hostEl) extra.remove();
            }
            root.insertBefore(hostEl, root.firstChild);
          }
          if (!mounted) {
            mounted = true;
            setHost((old) => (old === hostEl ? old : hostEl));
          }
        };
        const onMutate = () => {
          const parent = hostEl.parentNode;
          if (mounted && hostEl.isConnected && parent?.matches(CONVERSATION_ROOT)) {
            return;
          }
          if (syncRaf) return;
          syncRaf = window.requestAnimationFrame(() => {
            syncRaf = 0;
            sync();
          });
        };
        sync();
        const observer = new MutationObserver(onMutate);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => {
          observer.disconnect();
          if (syncRaf) window.cancelAnimationFrame(syncRaf);
          if (hostEl.parentNode) hostEl.parentNode.removeChild(hostEl);
        };
      }, []);
      if (!host) return null;
      return ReactDOM.createPortal(h(YorhaAscii), host);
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


    // --- 27-dot 3D orbital thinking indicator ------------------------------
    // Rewritten Canvas 2D renderer. The DSH DOM adapter is documented separately.

    const TAU = Math.PI * 2;
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    const ISO_YAW = Math.PI / 4;
    const ISO_PITCH = Math.atan(Math.SQRT1_2);
    const STATIC_TIME = {
      thinking: 0.9,
      searching: 0.75,
      working: 1.05,
      connecting: 0.7,
      compacting: 0.85,
    };

    function clamp01(value) {
      return value <= 0 ? 0 : value >= 1 ? 1 : value;
    }

    function clampRange(value, min, max) {
      return value < min ? min : value > max ? max : value;
    }

    function smoothstep(value) {
      const t = clamp01(value);
      return t * t * (3 - 2 * t);
    }

    function smootherstep(value) {
      const t = clamp01(value);
      return t * t * t * (t * (t * 6 - 15) + 10);
    }

    function easeInOutCubic(value) {
      const t = clamp01(value);
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeOutBack(value, overshoot) {
      const t = clamp01(value) - 1;
      const k = overshoot === undefined ? 0.75 : overshoot;
      return 1 + t * t * ((k + 1) * t + k);
    }

    function lerpScalar(a, b, t) {
      return a + (b - a) * t;
    }

    function lerpVec3(a, b, t) {
      return [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
      ];
    }

    function normalizeVec3(v) {
      const len = Math.hypot(v[0], v[1], v[2]);
      if (len < 1e-6) return [0, 1, 0];
      return [v[0] / len, v[1] / len, v[2] / len];
    }

    function rotateXYZ(point, rx, ry, rz) {
      const [x0, y0, z0] = point;
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y1 = y0 * cx - z0 * sx;
      const z1 = y0 * sx + z0 * cx;

      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x2 = x0 * cy + z1 * sy;
      const z2 = -x0 * sy + z1 * cy;

      const cz = Math.cos(rz);
      const sz = Math.sin(rz);
      const x3 = x2 * cz - y1 * sz;
      const y3 = x2 * sz + y1 * cz;
      return [x3, y3, z2];
    }

    function hash01(seed) {
      let h = (Math.imul(seed | 0, 0x45d9f3b) ^ 0x27d4eb2d) >>> 0;
      h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0;
      h = (h ^ (h >>> 16)) >>> 0;
      return h / 4294967296;
    }

    /**
     * Build the 27-node 3x3x3 lattice, its matched Fibonacci-sphere counterpart,
     * and an ordered outer-shell tour for the searching probe.
     */
    function buildOrbitalNodes() {
      const invSqrt3 = 1 / Math.sqrt(3);
      const nodes = [];
      const outerIndices = [];
      let originIndex = -1;

      for (let ix = -1; ix <= 1; ix += 1) {
        for (let iy = -1; iy <= 1; iy += 1) {
          for (let iz = -1; iz <= 1; iz += 1) {
            const shell = ix * ix + iy * iy + iz * iz;
            const lattice = rotateXYZ(
              [ix * invSqrt3, iy * invSqrt3, iz * invSqrt3],
              ISO_PITCH,
              ISO_YAW,
              0,
            );
            const idx = nodes.length;
            nodes.push({
              grid: [ix, iy, iz],
              shell,
              lattice,
              sphere: [0, 0, 0],
            });
            if (shell === 0) originIndex = idx;
            else outerIndices.push(idx);
          }
        }
      }

      const fibCount = outerIndices.length;
      const fibPoints = [];
      for (let k = 0; k < fibCount; k += 1) {
        const y = 1 - (2 * (k + 0.5)) / fibCount;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = k * GOLDEN_ANGLE;
        fibPoints.push([r * Math.cos(theta), y, r * Math.sin(theta)]);
      }

      // Greedy dot-product pairing minimizes path crossings between lattice and sphere.
      const usedFib = new Set();
      for (let i = 0; i < outerIndices.length; i += 1) {
        const nodeIdx = outerIndices[i];
        const dir = normalizeVec3(nodes[nodeIdx].lattice);
        let bestFib = 0;
        let bestScore = -Infinity;
        for (let k = 0; k < fibPoints.length; k += 1) {
          if (usedFib.has(k)) continue;
          const p = fibPoints[k];
          const score = dir[0] * p[0] + dir[1] * p[1] + dir[2] * p[2];
          if (score > bestScore) {
            bestScore = score;
            bestFib = k;
          }
        }
        usedFib.add(bestFib);
        nodes[nodeIdx].sphere = fibPoints[bestFib];
      }
      if (originIndex >= 0) nodes[originIndex].sphere = [0, 0, 0];

      // Build a greedy nearest-neighbor tour across the 26 outer grid nodes.
      const remaining = new Set(outerIndices);
      const outerTour = [];
      let current = outerIndices[0];
      remaining.delete(current);
      outerTour.push(current);
      while (remaining.size > 0) {
        const cg = nodes[current].grid;
        let nextNode = -1;
        let bestDist = Infinity;
        for (const candidate of remaining) {
          const g = nodes[candidate].grid;
          const dist = Math.hypot(g[0] - cg[0], g[1] - cg[1], g[2] - cg[2]);
          if (dist < bestDist) {
            bestDist = dist;
            nextNode = candidate;
          }
        }
        remaining.delete(nextNode);
        outerTour.push(nextNode);
        current = nextNode;
      }

      return { nodes, outerIndices, outerTour };
    }

    const ORBITAL_MODEL = buildOrbitalNodes();

    function makeDot(pos, rBoost, aBoost, fade) {
      return {
        x: pos[0],
        y: pos[1],
        z: pos[2],
        rBoost: rBoost || 0,
        aBoost: aBoost || 0,
        fade: fade === undefined ? 1 : fade,
      };
    }

    function sampleThinking(t) {
      const { nodes } = ORBITAL_MODEL;
      const stepDur = 0.85;
      const shiftDur = 0.20;
      const step = Math.floor(t / stepDur);
      const shiftU = easeOutBack(clamp01((t - step * stepDur) / shiftDur), 0.35);
      const angleForStep = (s) => [
        (hash01(s * 11 + 1) - 0.5) * 1.24,
        (hash01(s * 17 + 3) - 0.5) * 1.44,
        (hash01(s * 23 + 5) - 0.5) * 0.76,
      ];
      const prevLook = angleForStep(step);
      const nextLook = angleForStep(step + 1);
      const lookRx = lerpScalar(prevLook[0], nextLook[0], shiftU);
      const lookRy = lerpScalar(prevLook[1], nextLook[1], shiftU);
      const lookRz = lerpScalar(prevLook[2], nextLook[2], shiftU);

      const baseRx = 0.28 + 0.08 * Math.sin(t * 0.41) + lookRx;
      const baseRy = t * 0.24 + lookRy;
      const baseRz = 0.06 * Math.cos(t * 0.31) + lookRz;
      const breath = 1 + 0.055 * Math.sin(t * 2.2);

      const primary = nodes.map((node, i) => {
        const freq = 1.2 + 0.6 * hash01(i + 10);
        const phase = hash01(i + 50) * TAU;
        const drift = 0.028;
        const sp = node.sphere;
        const local = [
          sp[0] * breath + drift * Math.sin(t * freq + phase),
          sp[1] * breath + drift * Math.sin(t * freq * 1.13 + phase * 1.4),
          sp[2] * breath + drift * Math.sin(t * freq * 0.89 + phase * 1.9),
        ];
        const rotated = rotateXYZ(local, baseRx, baseRy, baseRz);
        const wave = 0.5 + 0.5 * Math.sin(t * 2.6 - sp[1] * 2.4 + sp[0] * 1.4);
        return makeDot(rotated, 0.25 * wave, 0.22 * wave, 1);
      });
      return { primary, extras: [] };
    }

    function sampleSearching(t) {
      const { nodes, outerTour } = ORBITAL_MODEL;
      const tourLen = outerTour.length;
      const hopPeriod = 0.24;
      const hopIdx = Math.floor(t / hopPeriod);
      const frac = (t - hopIdx * hopPeriod) / hopPeriod;
      const hopU = easeInOutCubic(clamp01(frac / 0.78));

      const fromIdx = outerTour[hopIdx % tourLen];
      const toIdx = outerTour[(hopIdx + 1) % tourLen];
      const fromPos = nodes[fromIdx].sphere;
      const toPos = nodes[toIdx].sphere;

      const mid = lerpVec3(fromPos, toPos, hopU);
      const midNormal = normalizeVec3(mid);
      const arcLift = 0.18 * Math.sin(Math.PI * hopU);
      const probeLocal = [
        mid[0] + midNormal[0] * arcLift,
        mid[1] + midNormal[1] * arcLift,
        mid[2] + midNormal[2] * arcLift,
      ];

      const trail = new Array(nodes.length).fill(0);
      for (let k = 0; k < 6; k += 1) {
        const pastStep = hopIdx - k;
        if (pastStep < 0) break;
        const visitedIdx = outerTour[pastStep % tourLen];
        const age = Math.max(0, t - pastStep * hopPeriod);
        const glow = Math.exp(-age / 0.55);
        if (glow > trail[visitedIdx]) trail[visitedIdx] = glow;
      }

      const rx = 0.34 + 0.06 * Math.sin(t * 0.6);
      const ry = t * 0.425;
      const rz = 0.05 * Math.sin(t * 0.45);

      const primary = nodes.map((node, i) => {
        const rotated = rotateXYZ(node.sphere, rx, ry, rz);
        const glow = trail[i];
        return makeDot(rotated, 0.25 * glow, 0.35 * glow, 0.72 + 0.28 * glow);
      });
      const probeRotated = rotateXYZ(probeLocal, rx, ry, rz);
      return {
        primary,
        extras: [makeDot(probeRotated, 0.65, 0.85, 1)],
      };
    }

    function sampleWorking(t) {
      const { nodes } = ORBITAL_MODEL;
      const halfPeriod = 1.3;
      const holdDur = 0.45;
      const morphDur = halfPeriod - holdDur;
      const cyclePos = t % (halfPeriod * 2);
      const halfIdx = Math.floor(cyclePos / halfPeriod);
      const localT = cyclePos - halfIdx * halfPeriod;
      const rawMorph = localT < holdDur ? 0 : smootherstep((localT - holdDur) / morphDur);
      const toSphere = halfIdx === 0 ? rawMorph : 1 - rawMorph;

      const rx = 0.26 + 0.08 * Math.cos(t * 0.5);
      const ry = t * 0.42;
      const rz = 0.05 * Math.sin(t * 0.37);
      const swell = Math.sin(Math.PI * rawMorph);

      const primary = nodes.map((node) => {
        const local = lerpVec3(node.lattice, node.sphere, toSphere);
        const rotated = rotateXYZ(local, rx, ry, rz);
        return makeDot(rotated, 0.18 * swell, 0.24 * swell, 1);
      });
      return { primary, extras: [] };
    }

    function sampleConnecting(t) {
      const { nodes, outerIndices } = ORBITAL_MODEL;
      const cycle = 1.8;
      const episode = Math.floor(t / cycle);
      const phase = (t - episode * cycle) / cycle;

      const pickOuter = (seed) => outerIndices[Math.floor(hash01(seed) * outerIndices.length) % outerIndices.length];
      const idxA = pickOuter(episode * 13 + 3);
      let idxB = pickOuter((episode + 1) * 13 + 7);
      if (idxB === idxA) idxB = outerIndices[(outerIndices.indexOf(idxA) + 7) % outerIndices.length];

      const posA = nodes[idxA].sphere;
      const posB = nodes[idxB].sphere;
      const midNorm = normalizeVec3(lerpVec3(posA, posB, 0.5));
      const ctrl = [midNorm[0] * 1.18, midNorm[1] * 1.18, midNorm[2] * 1.18];

      const rx = 0.3 + 0.05 * Math.sin(t * 0.5);
      const ry = t * 0.31;
      const rz = 0.04 * Math.cos(t * 0.42);
      const waveRadius = phase * 2.3;

      const primary = nodes.map((node, i) => {
        const sp = node.sphere;
        const d = Math.hypot(sp[0] - posA[0], sp[1] - posA[1], sp[2] - posA[2]);
        const band = Math.exp(-Math.pow((d - waveRadius) / 0.34, 2));
        const anchorBonus = i === idxA ? (1 - phase) * 0.55 : i === idxB ? smoothstep((phase - 0.55) / 0.45) * 0.55 : 0;
        const highlight = Math.max(band, anchorBonus);
        const rotated = rotateXYZ(sp, rx, ry, rz);
        return makeDot(rotated, 0.32 * highlight, 0.48 * highlight, 0.68 + 0.32 * highlight);
      });

      const extras = [];
      for (let k = 0; k < 3; k += 1) {
        const sp = phase * 1.15 - k * 0.09;
        if (sp <= 0 || sp >= 1) continue;
        const oneMinus = 1 - sp;
        const sparkPos = [
          oneMinus * oneMinus * posA[0] + 2 * oneMinus * sp * ctrl[0] + sp * sp * posB[0],
          oneMinus * oneMinus * posA[1] + 2 * oneMinus * sp * ctrl[1] + sp * sp * posB[1],
          oneMinus * oneMinus * posA[2] + 2 * oneMinus * sp * ctrl[2] + sp * sp * posB[2],
        ];
        const rotated = rotateXYZ(sparkPos, rx, ry, rz);
        extras.push(makeDot(rotated, -0.25, 0.8, Math.sin(Math.PI * sp)));
      }

      return { primary, extras };
    }

    function sampleCompacting(t) {
      const { nodes } = ORBITAL_MODEL;
      const invSqrt3 = 1 / Math.sqrt(3);
      const cycle = 2.4;
      const phase = (t % cycle) / cycle;

      const axisScales = [1, 1, 1];
      let outerFade = 1;
      let centerPulse = 0;

      if (phase < 0.55) {
        const sx = smoothstep((phase - 0.05) / 0.17);
        const sy = smoothstep((phase - 0.20) / 0.17);
        const sz = smoothstep((phase - 0.35) / 0.17);
        axisScales[0] = lerpScalar(1, 0.14, sx);
        axisScales[1] = lerpScalar(1, 0.14, sy);
        axisScales[2] = lerpScalar(1, 0.14, sz);
        outerFade = lerpScalar(1, 0.28, (sx + sy + sz) / 3);
      } else if (phase < 0.72) {
        axisScales[0] = 0.14;
        axisScales[1] = 0.14;
        axisScales[2] = 0.14;
        outerFade = 0.28;
        centerPulse = Math.sin(((phase - 0.55) / 0.17) * Math.PI);
      } else {
        const reboundU = (phase - 0.72) / 0.28;
        const rebound = easeOutBack(reboundU, 0.75);
        const scale = lerpScalar(0.14, 1, rebound);
        axisScales[0] = scale;
        axisScales[1] = scale;
        axisScales[2] = scale;
        outerFade = lerpScalar(0.28, 1, smoothstep(reboundU));
      }

      const rx = 0.35;
      const ry = t * 0.525;
      const rz = 0.08 * Math.sin(t * 0.7);

      const primary = nodes.map((node) => {
        const g = node.grid;
        const scaled = [
          g[0] * invSqrt3 * axisScales[0],
          g[1] * invSqrt3 * axisScales[1],
          g[2] * invSqrt3 * axisScales[2],
        ];
        const iso = rotateXYZ(scaled, ISO_PITCH, ISO_YAW, 0);
        const rotated = rotateXYZ(iso, rx, ry, rz);
        if (node.shell === 0) {
          return makeDot(rotated, 0.85 * centerPulse, 0.8 * centerPulse, 1);
        }
        return makeDot(rotated, 0, 0, outerFade);
      });

      return { primary, extras: [] };
    }

    function sampleState(state, t) {
      switch (state) {
        case 'searching':
          return sampleSearching(t);
        case 'working':
          return sampleWorking(t);
        case 'connecting':
          return sampleConnecting(t);
        case 'compacting':
          return sampleCompacting(t);
        case 'thinking':
        default:
          return sampleThinking(t);
      }
    }

    function projectDots(sample, size, entranceRamp) {
      const center = size / 2;
      const fov = 4.6;
      const scaleRatio = size / 20;
      const entranceScale = lerpScalar(0.68, 1, entranceRamp);
      const entranceAlpha = lerpScalar(0.65, 1, entranceRamp);
      const projected = [];

      const pushDot = (dot) => {
        const denom = Math.max(0.5, fov - dot.z);
        const projScale = size * 0.41 * (fov / denom) * entranceScale;
        const px = center + dot.x * projScale;
        const py = center - dot.y * projScale;
        const depth = clamp01((dot.z + 1) / 2);
        const radius = clampRange(
          (0.46 + 0.68 * Math.pow(depth, 0.85) + dot.rBoost * 0.45) * scaleRatio,
          0.35,
          size * 0.14,
        );
        const backDim = size <= 22 ? lerpScalar(0.62, 1, smoothstep(depth / 0.45)) : 1;
        const alpha = clamp01(
          (0.15 + 0.85 * Math.pow(depth, 1.65) + dot.aBoost * 0.55) * dot.fade * entranceAlpha * backDim,
        );
        if (alpha >= 0.02) {
          projected.push({ x: px, y: py, z: dot.z, r: radius, a: alpha });
        }
      };

      for (let i = 0; i < sample.primary.length; i += 1) pushDot(sample.primary[i]);
      for (let i = 0; i < sample.extras.length; i += 1) pushDot(sample.extras[i]);

      projected.sort((a, b) => a.z - b.z);
      return projected;
    }

    function createOrbitalIndicator(opts) {
      const options = opts || {};
      const size = options.size || 20;
      let currentState = options.state || 'thinking';
      let currentColor = options.color || '';

      const canvas = document.createElement('canvas');
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', currentState);
      if (currentColor) canvas.style.color = currentColor;
      canvas.style.width = size + 'px';
      canvas.style.height = size + 'px';
      canvas.style.display = 'block';

      const reduced = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const animated = options.animated !== false && !reduced;
      const ctx2d = canvas.getContext('2d');

      let transition = null;
      let lastFrameMs = null;
      let elapsedSec = 0;
      let rafId = 0;
      let alive = true;

      function syncCanvasSize() {
        const dpr = clampRange(window.devicePixelRatio || 1, 1, 3);
        const px = Math.max(1, Math.round(size * dpr));
        if (canvas.width !== px || canvas.height !== px) {
          canvas.width = px;
          canvas.height = px;
        }
        return dpr;
      }

      function computeSample(tSec) {
        if (!transition) return sampleState(currentState, tSec);
        const rawP = (tSec - transition.startSec) / transition.duration;
        if (rawP >= 1) {
          transition = null;
          return sampleState(currentState, tSec);
        }
        const p = easeInOutCubic(rawP);
        const fromSample = sampleState(transition.from, tSec);
        const toSample = sampleState(transition.to, tSec);
        const primary = toSample.primary.map((toDot, i) => {
          const fromDot = fromSample.primary[i];
          return {
            x: lerpScalar(fromDot.x, toDot.x, p),
            y: lerpScalar(fromDot.y, toDot.y, p),
            z: lerpScalar(fromDot.z, toDot.z, p),
            rBoost: lerpScalar(fromDot.rBoost, toDot.rBoost, p),
            aBoost: lerpScalar(fromDot.aBoost, toDot.aBoost, p),
            fade: lerpScalar(fromDot.fade, toDot.fade, p),
          };
        });
        const extras = [];
        for (let i = 0; i < fromSample.extras.length; i += 1) {
          const d = fromSample.extras[i];
          extras.push({ ...d, fade: d.fade * (1 - p) });
        }
        for (let i = 0; i < toSample.extras.length; i += 1) {
          const d = toSample.extras[i];
          extras.push({ ...d, fade: d.fade * p });
        }
        return { primary, extras };
      }

      function paintFrame(tSec, entranceRamp) {
        if (!ctx2d) return;
        const dpr = syncCanvasSize();
        const sample = computeSample(tSec);
        const dots = projectDots(sample, size, entranceRamp);
        const ink = currentColor
          || (typeof window.getComputedStyle === 'function' ? window.getComputedStyle(canvas).color : '')
          || '#4e4b42';

        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx2d.clearRect(0, 0, size, size);
        ctx2d.fillStyle = ink;
        for (let i = 0; i < dots.length; i += 1) {
          const d = dots[i];
          ctx2d.globalAlpha = d.a;
          ctx2d.beginPath();
          ctx2d.arc(d.x, d.y, d.r, 0, TAU);
          ctx2d.fill();
        }
        ctx2d.globalAlpha = 1;
      }

      function tick(nowMs) {
        if (!alive) return;
        if (typeof document !== 'undefined' && document.hidden) {
          lastFrameMs = null;
          rafId = window.requestAnimationFrame(tick);
          return;
        }
        if (lastFrameMs === null) lastFrameMs = nowMs;
        const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
        lastFrameMs = nowMs;
        elapsedSec += dt;
        const ramp = smoothstep(elapsedSec / 0.4);
        paintFrame(elapsedSec, ramp);
        rafId = window.requestAnimationFrame(tick);
      }

      if (animated) {
        paintFrame(0, 0);
        rafId = window.requestAnimationFrame(tick);
      } else {
        paintFrame(STATIC_TIME[currentState] ?? 0.9, 1);
      }

      return {
        canvas,
        get state() {
          return currentState;
        },
        setState(next) {
          if (!next || next === currentState) return;
          if (animated) {
            transition = {
              from: currentState,
              to: next,
              startSec: elapsedSec,
              duration: 0.45,
            };
          } else {
            transition = null;
          }
          currentState = next;
          canvas.setAttribute('aria-label', next);
        },
        setColor(color) {
          currentColor = color || '';
          canvas.style.color = currentColor;
        },
        repaint() {
          if (animated) {
            paintFrame(elapsedSec, smoothstep(elapsedSec / 0.4));
          } else {
            paintFrame(STATIC_TIME[currentState] ?? 0.9, 1);
          }
        },
        destroy() {
          alive = false;
          if (rafId && typeof window.cancelAnimationFrame === 'function') {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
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
      width: calc(20px + var(--dsh-content-font-delta, 0px));
      height: calc(20px + var(--dsh-content-font-delta, 0px));
      overflow: visible;
    }

    [data-nier-thinking-host] > canvas {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: block;
      pointer-events: none;
    }

    [data-nier-thinking-native] {
      display: none !important;
    }
    `

    function hasClassToken(element, token) {
      return typeof element.className === 'string' && element.className.indexOf(token) !== -1
    }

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
        if (column.querySelector('[data-chat-flow-kind="compaction"] [data-state="running"], [data-chat-flow-kind="manual-compaction"] [data-state="running"]')) {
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
        const content = findContent(root)
        if (!content) return

        const existing = byRoot.get(root)
        if (existing && existing.content === content
          && existing.host.isConnected && existing.native.isConnected) return
        if (existing) destroy(existing)

        const native = findNativeIcon(content)
        if (!native) return

        const host = document.createElement('span')
        host.setAttribute('data-nier-thinking-host', '')
        host.setAttribute('aria-hidden', 'true')

        let instance
        let ink = ''
        let state = 'thinking'
        try {
          ink = window.getComputedStyle(root).color
          state = resolveState(root)
          instance = createOrbitalIndicator({
            size: CANVAS_SIZE,
            state,
            ...(ink ? { color: ink } : {}),
          })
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
        const record = { root, content, native, host, instance, color: ink, state }
        records.add(record)
        byRoot.set(root, record)
      }

      function sweep() {
        if (disposed) return
        for (const root of document.querySelectorAll(HOST_SELECTOR)) upgrade(root)
        for (const record of Array.from(records)) {
          if (!record.root.isConnected || !record.host.isConnected) destroy(record)
          else {
            if (colorDirty) {
              const ink = window.getComputedStyle(record.root).color
              if (ink && ink !== record.color) {
                record.instance.setColor(ink)
                if (typeof record.instance.repaint === 'function') record.instance.repaint()
                record.color = ink
              }
            }
            const state = resolveState(record.root)
            if (state !== record.state) {
              record.instance.setState(state)
              record.state = state
              record.host.setAttribute('data-nier-thinking-state', state)
              if (typeof record.instance.repaint === 'function') record.instance.repaint()
            }
          }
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

      function hasElementNode(list) {
        for (let i = 0; i < list.length; i += 1) {
          if (list[i].nodeType === 1) return true
        }
        return false
      }

      function onMutations(mutations) {
        if (disposed) return
        const hasRecords = records.size > 0
        for (let i = 0; i < mutations.length; i += 1) {
          const m = mutations[i]
          if (m.type === 'attributes') {
            if (hasRecords) {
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

      const observer = new MutationObserver(onMutations)
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-process-activity', 'data-state', 'data-active', 'data-streaming', 'data-shimmer'],
      })
      const themeObserver = new MutationObserver(() => {
        colorDirty = true
        schedule()
      })
      themeObserver.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme', 'style'] })
      sweep()
      schedule()

      return () => {
        disposed = true
        observer.disconnect()
        themeObserver.disconnect()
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

      // 3) 27-dot orbital thinking indicator.
      ctx.effect(() => install(), 'nier-automata-theme: thinking indicator');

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
