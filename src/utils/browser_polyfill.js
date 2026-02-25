/**
 * Cross-browser compatibility layer
 * Detects Firefox, Safari, and Chrome/Edge and provides unified API access.
 *
 * IMPORTANT: This file must be loaded BEFORE any other extension scripts.
 *
 * Detection logic (runs before aliasing):
 *   Firefox: defines 'browser' with browser.runtime.getBrowserInfo
 *   Safari:  defines both 'browser' and 'chrome', no getBrowserInfo
 *   Chrome/Edge: only defines 'chrome' (no native 'browser')
 */

// Detect browser environment before creating aliases
const X4_BROWSER = {
    isFirefox: typeof browser !== 'undefined' &&
               typeof browser.runtime?.getBrowserInfo === 'function',
    isSafari: false,
    isChromium: false
};

// Safari: has native 'browser' namespace but is not Firefox
if (!X4_BROWSER.isFirefox &&
    typeof browser !== 'undefined' &&
    typeof browser.runtime !== 'undefined') {
    X4_BROWSER.isSafari = true;
}

// Chromium (Chrome, Edge, etc.): no native 'browser' namespace
X4_BROWSER.isChromium = !X4_BROWSER.isFirefox && !X4_BROWSER.isSafari;

// Alias: ensure 'browser' is always available
if (typeof browser === 'undefined') {
    globalThis.browser = chrome;
}

// Make detection flags available globally
globalThis.X4_BROWSER = X4_BROWSER;
