// Jao website.

// The button at the end of the page. Fill both in and it appears:
//   text: 'Order on WhatsApp', link: 'https://wa.me/8801XXXXXXXXX'
//   text: 'Write to us',       link: 'mailto:hello@jao.bd'
const CONTACT = { text: '', link: '' };

// ---------------------------------------------------------------------------------------------
// The display on the page is the real one: assets/display.js is the firmware's user interface,
// compiled for the browser (simulator/web in the project). This file gives it a canvas, fingers,
// buttons and a speaker, and tells it which part of the ride the reader has reached.
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const canvas = $('#screen'), still = $('#still'), hint = $('#hint');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SIZE = 466;
let jao = null;                       // the running display, once loaded
let scene = -1, leg = null, visible = true, running = false;

if (CONTACT.link && CONTACT.text) {
  const a = $('#contact');
  a.textContent = CONTACT.text; a.href = CONTACT.link; a.hidden = false;
}

// ---- the speaker: tones are made by the display itself, phrases are recordings
const PHRASES = ['in_100_m', 'in_150_m', 'in_200_m', 'in_250_m', 'in_300_m', 'in_1_km', 'in_300_ft', 'in_500_ft', 'in_600_ft',
  'in_800_ft', 'in_1000_ft', 'in_half_mile', 'turn_left', 'turn_right', 'slight_left', 'slight_right', 'sharp_left', 'sharp_right',
  'uturn', 'keep_left', 'keep_right', 'straight', 'merge', 'ferry', 'roundabout', 'exit_1', 'exit_2', 'exit_3', 'exit_4', 'exit_5',
  'exit_6', 'enter_roundabout', 'dest_left', 'dest_right', 'dest_ahead', 'arrived', 'then'];
const VOICE_FIRST = 32, RATE = 16000;
const speaker = { on: false, ctx: null, queue: [], now: null };

function setSound(on) {
  speaker.on = on;
  const b = $('#sound');
  b.setAttribute('aria-pressed', on); b.lastElementChild.textContent = on ? 'Sound on' : 'Sound off';
  if (on) {
    speaker.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    speaker.ctx.resume();
    if (navigator.audioSession) navigator.audioSession.type = 'playback';   // iPhone: also with the ring switch on silent
  } else hush();
}
function hush() {
  speaker.queue = [];
  const n = speaker.now; speaker.now = null;
  if (n) { n.onended = null; n.pause ? n.pause() : n.stop(); }
}
// On the web a phrase goes through the same audio context as the tones, because an iPhone lets nothing
// else play later than the tap that switched the sound on. (A page opened from a folder cannot fetch.)
const clips = {};
const clip = name => clips[name] ??= fetch(`assets/voice/${name}.wav`).then(r => r.arrayBuffer()).then(b => speaker.ctx.decodeAudioData(b));
function start(buf, done) {
  const s = speaker.ctx.createBufferSource();
  s.buffer = buf; s.connect(speaker.ctx.destination); s.onended = done;
  speaker.now = s; s.start();
}
function playNext() {
  if (speaker.now || !speaker.queue.length) return;
  const cue = speaker.queue.shift();
  const done = () => { speaker.now = null; playNext(); };
  if (cue >= VOICE_FIRST && location.protocol !== 'file:') {
    const name = PHRASES[cue - VOICE_FIRST], wait = speaker.now = { stop() {} };
    clip(name).then(b => { if (speaker.now === wait) start(b, done); }, () => { delete clips[name]; if (speaker.now === wait) done(); });
  } else if (cue >= VOICE_FIRST) {
    const a = new Audio(`assets/voice/${PHRASES[cue - VOICE_FIRST]}.wav`);
    speaker.now = a; a.onended = a.onerror = done;
    a.play().catch(done);
  } else {
    const n = jao._web_tone(cue);
    if (!n) return done();
    const buf = speaker.ctx.createBuffer(1, n, RATE), out = buf.getChannelData(0), at = jao._web_pcm() >> 1;
    for (let i = 0; i < n; i++) out[i] = jao.HEAP16[at + i] / 32768;
    start(buf, done);
  }
}
$('#sound').addEventListener('click', () => setSound(!speaker.on));

// ---- one frame
const pen = canvas.getContext('2d', { alpha: false });
const slider = $('#tilt');
let sliderHeld = false;

function frame(ms) {
  if (!visible || document.hidden) { running = false; return; }
  requestAnimationFrame(frame);
  if (jao._web_frame(ms)) {
    const at = jao._web_pixels();
    pen.putImageData(new ImageData(new Uint8ClampedArray(jao.HEAPU8.buffer, at, SIZE * SIZE * 4), SIZE, SIZE), 0, 0);
  }
  for (let cue; (cue = jao._web_cue()); ) if (speaker.on && speaker.queue.length < 4) speaker.queue.push(cue);
  if (speaker.on) playNext();
  if (scene === 4 && !sliderHeld) slider.value = jao._web_lean_now();      // the slider sways with the bike
}
function run() { if (jao && !running && visible && !document.hidden) { running = true; requestAnimationFrame(frame); } }
document.addEventListener('visibilitychange', () => { document.hidden ? hush() : run(); });
new IntersectionObserver(e => { visible = e[0].isIntersecting; visible ? run() : hush(); }).observe(canvas);

// ---- fingers on the glass
function touch(e, down) {
  const r = canvas.getBoundingClientRect();
  const on = v => Math.max(0, Math.min(SIZE - 1, Math.round(v * SIZE)));
  jao?._web_touch(on((e.clientX - r.left) / r.width), on((e.clientY - r.top) / r.height), down);
}
canvas.addEventListener('pointerdown', e => { if (e.button) return; canvas.setPointerCapture(e.pointerId); touch(e, 1); });
canvas.addEventListener('pointermove', e => { if (canvas.hasPointerCapture(e.pointerId)) touch(e, 1); });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => {
  touch(e, 0);
  if (scene === 4) setTimeout(() => {                         // swiped to another page: the choice in the text follows
    const b = jao && scene === 4 && $(`[data-do="page${jao._web_page_now()}"]`);
    if (b) choose(b);
  }, 450);
});

// ---- the two buttons on the side: a press, two presses, held
for (const key of $$('.key')) {
  const id = +key.dataset.key;
  let t0 = 0, waiting = 0;
  const down = () => { t0 = performance.now(); key.classList.add('down'); };
  const up = () => {
    if (!t0) return;
    const held = performance.now() - t0;
    t0 = 0; key.classList.remove('down');
    if (!jao) return;
    if (held >= 5000) jao._web_button(id, 3);
    else if (held >= 700) jao._web_button(id, 1);
    else if (waiting) { clearTimeout(waiting); waiting = 0; jao._web_button(id, 2); }
    else waiting = setTimeout(() => { waiting = 0; jao._web_button(id, 0); }, 260);
  };
  key.addEventListener('pointerdown', e => { key.setPointerCapture(e.pointerId); down(); });
  key.addEventListener('pointerup', up);
  key.addEventListener('pointercancel', () => { t0 = 0; key.classList.remove('down'); });
  key.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); down(); } });
  key.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') up(); });
}

// ---- the buttons in the text
let later = 0, knocks = 0;
function after(ms, f) { clearTimeout(later); later = setTimeout(f, ms); }
function choose(button) {
  const group = button.closest('.pick, .tiles');
  if (group) for (const b of group.querySelectorAll('button')) b.setAttribute('aria-pressed', b === button);
}
const ACT = {
  hear() { setSound(true); jao._web_turn_in(312); },
  call() { jao._web_notify(0); }, message() { jao._web_notify(1); }, bangla() { jao._web_notify(2); },
  map0() { jao._web_map(0); }, map1() { jao._web_map(1); },
  page2() { jao._web_page(2); }, page3() { jao._web_page(3); }, page4() { jao._web_page(4); },
  sprint() { jao._web_show(3); },
  music() { jao._web_music(); jao._web_page(6); },
  knock() { if (jao._web_alarm_on()) { jao._web_knock(); hint.textContent = ++knocks === 1 ? 'A warning chirp. Now knock again.' : 'Hold a button for 5 seconds to stop it.'; } else { jao._web_alarm(1); after(4200, () => jao._web_knock()); } },
  alarm() { hush(); knocks = 0; jao._web_alarm(jao._web_alarm_on() ? 0 : 1); setTimeout(alarmLabel, 100); },
  crash() { jao._web_alarm(0); jao._web_crash(1); },
};
function alarmLabel() { $('[data-do="alarm"]').textContent = jao?._web_alarm_on() === 0 ? 'Switch the alarm on' : 'Switch the alarm off'; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]');
  if (!b || !jao) return;
  const what = b.dataset.do;
  clearTimeout(later);
  if (what.startsWith('page') || what === 'map0' || what === 'map1' || what === 'sprint' || b.closest('.tiles')) choose(b);
  if (what.startsWith('open')) jao._web_show(+what.slice(4)); else ACT[what]();
  if (what !== 'alarm') setTimeout(alarmLabel, 100);
  const about = b.querySelector('span');                      // on a phone the tiles have no room for it
  if (about && b.closest('.tiles') && !about.offsetWidth) hint.textContent = about.textContent;
});
slider.addEventListener('pointerdown', () => { sliderHeld = true; });
slider.addEventListener('input', () => {
  sliderHeld = true;
  const v = +slider.value;
  slider.setAttribute('aria-valuetext', v ? `${Math.abs(v)} degrees to the ${v < 0 ? 'left' : 'right'}` : 'upright');
  if (!jao) return;
  if (jao._web_page_now() !== 3) { jao._web_page(3); choose($('[data-do="page3"]')); }
  jao._web_lean(v);
});

// ---- where the reader is: each part of the text has its scene on the display and its light
const legs = $$('.leg');
const HINTS = { 0: 'This is Jao’s real software. Swipe it.', 3: 'PWR answers, BOOT declines.', 5: 'Turn the sound on for this one.', 6: 'Swipe up to close the menu.' };

if (matchMedia('(pointer: coarse)').matches) {               // a finger going up or down scrolls the page, not the display
  HINTS[0] = 'Real Jao software. Swipe it sideways.';
  HINTS[6] = 'Tap an icon to open it.';
  hint.textContent = HINTS[0];
}
document.addEventListener('touchstart', () => {}, { passive: true });   // (an iPhone shows presses only with this)
const SKY = [, '#e6e7ea', '#d8dade', '#c6c9cf', '#b2b6bd', '#22242a', '#17181c', '#0b0b0d'], bar = $('meta[name="theme-color"]');

function enter(l) {
  leg = l;
  document.body.dataset.sky = l.dataset.sky;
  scene = +l.dataset.scene;
  clearTimeout(later); hush(); sliderHeld = false; knocks = 0;
  hint.textContent = HINTS[scene] || HINTS[0];
  for (const g of l.querySelectorAll('.pick')) choose(g.querySelector('button'));
  for (const b of l.querySelectorAll('.tiles button')) b.setAttribute('aria-pressed', false);
  if (!jao) { still.src = `assets/img/screen-${l.dataset.still}.webp`; return; }
  jao._web_scene(scene);
  if (scene === 2) jao._web_map(0);
  if (scene === 3) after(1100, () => jao._web_notify(0));
  if (scene === 5) { after(700, () => { jao._web_alarm(1); alarmLabel(); }); }
}
function look() {
  const narrow = getComputedStyle($('.ride')).display === 'block';
  const top = narrow ? Math.max(0, $('.stage').getBoundingClientRect().bottom) : 0;       // the text starts under the display
  const line = top + (innerHeight - top) * (narrow ? .45 : .55);
  let l = legs[0];
  for (const x of legs) if (x.getBoundingClientRect().top < line) l = x;
  if (l !== leg) enter(l);
  const end = $('#end').getBoundingClientRect().top;
  $('.top').classList.toggle('away', end < 76);
  const tint = end < 20 ? '#ffc400' : $('#app').getBoundingClientRect().top < 20 ? SKY[7] : SKY[leg.dataset.sky];
  if (bar.content !== tint) bar.content = tint;               // the browser's own bar takes the colour of the page
}
let due = false;
addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; look(); }); } }, { passive: true });
addEventListener('resize', look);
look();

// ---- start the display, after the page itself is there
const lib = document.createElement('script');
lib.src = 'assets/display.js';
lib.onload = async () => {
  try {
    const m = await JaoDisplay();
    m._web_init(calm ? 1 : 0);
    jao = m;
    if (scene === 0 && !calm) jao._web_splash();
    enter(leg);
    run();
    $('#device').classList.add('live');
    canvas.removeAttribute('aria-hidden');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'The Jao display, running a demo ride');
    still.alt = '';
  } catch (err) { console.warn('The live display could not start; still pictures are shown.', err); }
};
document.body.append(lib);
