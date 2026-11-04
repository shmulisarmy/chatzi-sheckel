// Run with: node scripts/check-scroll-effects.cjs
// Exercise the real effect with a small DOM substitute; no browser or test dependency.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const source = ts.transpileModule(fs.readFileSync('src/components/page-components/scroll-effects.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function mount(reduced = false) {
  const listeners = new Map();
  const values = new Map();
  const style = { setProperty: (key, value) => values.set(key, value), removeProperty: key => values.delete(key) };
  let preferenceChanged, dispose, observer, animated = 0, cancelled = 0, disconnected = false, unobserved = 0;
  const preference = { matches: reduced, addEventListener: (_, fn) => { preferenceChanged = fn; }, removeEventListener: () => { preferenceChanged = undefined; } };
  const target = { dataset: { delay: '100', parallax: '.16' }, style, closest: () => null, parentElement: { getBoundingClientRect: () => ({ top: -600, bottom: 100 }) }, animate: () => { animated++; return { cancel: () => cancelled++ }; } };
  const page = { scrollHeight: 2200, style };
  const window = { matchMedia: () => preference, innerHeight: 1000, scrollY: 600, addEventListener: (event, fn) => listeners.set(event, fn), removeEventListener: event => listeners.delete(event) };
  const module = { exports: {} };
  vm.runInNewContext(source, {
    exports: module.exports,
    require: () => ({ useEffect: fn => { dispose = fn(); } }),
    window,
    document: { documentElement: page, querySelectorAll: () => [target] },
    IntersectionObserver: class {
      constructor(callback) { observer = callback; }
      observe() {}
      unobserve() { unobserved++; }
      disconnect() { disconnected = true; }
    },
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
  });
  module.exports.ScrollEffects();
  return { listeners, values, page, dispose, target, preference,
    intersect: visible => observer([{ target, isIntersecting: visible }]),
    changePreference: value => { preference.matches = value; preferenceChanged(); },
    counts: () => ({ animated, cancelled, disconnected, unobserved }),
  };
}
const active = mount();
assert.equal(active.values.get('--travel'), '40px', 'parallax is clamped');
assert.equal(active.values.get('--reading-progress'), '0.5');
active.intersect(false);
assert.equal(active.counts().animated, 0, 'offscreen content does not animate');
active.intersect(true);
assert.equal(active.counts().animated, 1);
assert.equal(active.counts().unobserved, 1, 'reveal is observed only once');
active.changePreference(true);
assert.equal(active.listeners.size, 0, 'live reduced-motion preference stops listeners');
assert.equal(active.values.size, 0, 'motion transforms and reading progress reset');
assert.equal(active.counts().cancelled, 1);
assert.equal(active.counts().disconnected, true);
active.changePreference(false);
assert.equal(active.listeners.size, 2, 'motion can resume');
active.dispose();
assert.equal(active.listeners.size, 0, 'unmount cleans up');
const reduced = mount(true);
assert.equal(reduced.listeners.size, 0);
assert.equal(reduced.values.size, 0);
reduced.dispose();
const shortPage = mount();
shortPage.page.scrollHeight = 500;
shortPage.changePreference(false);
assert.equal(shortPage.values.get('--reading-progress'), '0', 'short pages never divide by zero');
shortPage.dispose();
console.log('Scroll effects: reveal, parallax limits, reduced motion, progress, and cleanup passed.');
