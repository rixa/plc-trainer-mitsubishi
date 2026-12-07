// Tabs test for PLC Trainer v4.8 — Introductions / Contoh Simulasi / Mode Bebas.
// Run: NODE_PATH=/tmp/plc-test/node_modules node test-tabs.js
// (jsdom lives in /tmp/plc-test/node_modules; not part of the repo push)
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log('  PASS: ' + name); }
  else { fail++; console.log('  FAIL: ' + name + (extra ? ' — ' + extra : '')); }
}

const errors = [];
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  url: 'https://rixa.github.io/plc-trainer-mitsubishi/',
  beforeParse(window) {
    window.onerror = (msg) => errors.push(String(msg));
    // 3D is lazy-loaded only on demand; stub WebGL-ish bits just in case
    window.requestAnimationFrame = (cb) => setTimeout(cb, 16);
  }
});
const { document } = dom.window;

// 1. No "Latihan" anywhere in visible text or markup
const bodyText = document.body.textContent;
check('no "Latihan" text in page', !/Latihan/i.test(bodyText));
check('no "latihan" in HTML source', !/latihan/i.test(html));
check('no #tab-latihan section', !document.getElementById('tab-latihan'));
check('no #exerciseList element', !document.getElementById('exerciseList'));
check('no checkExercise/EXERCISES in source', !/EXERCISES|checkExercise|loadSolution|renderExercises/.test(html));

// 2. Tabs are exactly the three, in order
const navBtns = [...document.querySelectorAll('nav button')].map(b => b.textContent.trim());
check('exactly 3 nav tabs', navBtns.length === 3, JSON.stringify(navBtns));
check('tab 1 is Introductions', navBtns[0] === '📖 Introductions', navBtns[0]);
check('tab 2 is Contoh Simulasi', navBtns[1] === '🏭 Contoh Simulasi', navBtns[1]);
check('tab 3 is Mode Bebas', navBtns[2] === '🛠️ Mode Bebas', navBtns[2]);

// 3. Sections exist and match
check('#tab-introductions exists', !!document.getElementById('tab-introductions'));
check('#tab-contoh exists', !!document.getElementById('tab-contoh'));
check('#tab-bebas exists', !!document.getElementById('tab-bebas'));

// 4. Default tab is Introductions
check('default active nav button is Introductions',
  document.querySelector('nav button.active').dataset.tab === 'introductions');
check('default active section is tab-introductions',
  document.querySelector('section.tab.active').id === 'tab-introductions');

// 5. Introductions content is intro-only and concise
const intro = document.getElementById('tab-introductions').textContent;
check('Introductions mentions PLC + GX Works', /Apa itu PLC/.test(intro) && /GX Works/.test(intro));
check('Introductions mentions devices X/Y/M/T/C', /Device Mitsubishi/.test(intro));
check('Introductions has no symbol-cards section', !/Simbol-Simbol Ladder/.test(intro));
check('Introductions is concise (< 600 words)', intro.trim().split(/\s+/).length < 600,
  intro.trim().split(/\s+/).length + ' words');

// 6. Tab switching still works (click through all three)
const win = dom.window;
win.switchTab('contoh');
check('switch to Contoh Simulasi works',
  document.querySelector('section.tab.active').id === 'tab-contoh');
win.switchTab('bebas');
check('switch to Mode Bebas works',
  document.querySelector('section.tab.active').id === 'tab-bebas');
check('Mode Bebas ladder renders', document.getElementById('ladder').children.length > 0);
win.switchTab('introductions');
check('switch back to Introductions works',
  document.querySelector('section.tab.active').id === 'tab-introductions');

// 7. Engine still alive: starter program loaded, examples picker populated
check('examples picker has 8 buttons',
  document.querySelectorAll('#exPicker button').length === 8,
  document.querySelectorAll('#exPicker button').length + ' buttons');
// `program` is a top-level `let` in the page script, so read it via eval, not window.program
const progLen = win.eval('Array.isArray(program) ? program.length : 0');
check('starter program (seal-in) loaded', progLen > 0, progLen + ' rungs');
check('no window errors on load', errors.length === 0, errors.join(' | '));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
