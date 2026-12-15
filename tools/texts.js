// Prints the list of texts that have a speaker button, cleaned exactly like index.html does.
global.window = {};
require('../data.js');
require('../review-theory.js');
require('../units.js');
const speechText = t => String(t).replace(/\[\[.*?\]\]/g, '').replace(/\*\*/g, '').replace(/_{3,}/g, '...').replace(/→/g, ',').replace(/\s+/g, ' ').trim();
const H = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(16) };
const out = new Map();
const add = t => { if (!t || /_{3,}/.test(t)) return; /* sentences with a gap ___ have no speaker button */ const c = speechText(t); if (c && !out.has(H(c))) out.set(H(c), c) };
for (const p of [...window.SESSIONS, ...window.REVIEW, ...(window.UNITS || [])]) {
  for (const b of [...(p.theory || []), ...((window.REVIEW_THEORY || {})[p.id] || [])]) {
    add(b.say);
    for (const c of [...(b.cards || []), ...(b.cards2 || []), ...(b.clocks || [])]) add(c.en);
    for (const e of b.examples || []) add(e);
    /* readings: one audio for the whole text, none per paragraph */
    if (b.text && !b.listen && !b.voice) add(b.text.map(t => t.p).join(' '));
    // a reading told by a teenager: read by that voice (Qwen, see tools/tts_qwen.py), one part per paragraph
    if (b.text && !b.listen && b.voice) { const full = speechText(b.text.map(t => t.p).join(' ')); out.set(H(full), { t: full, parts: b.text.map(t => ({ v: b.voice, t: speechText(t.p) })), gap: 0.4 }) }
    if (b.listen) {
      // listening: one file with a different voice for each speaker; "Name:" is not read aloud
      const cast = b.cast || {}, full = speechText(b.text.map(t => t.p).join(' '));
      const parts = b.text.map(t => { const m = !t.v && /^([A-Z][A-Za-z ]{0,20}): (.*)$/.exec(t.p);
        return m ? { v: cast[m[1]] || 'bf_emma', t: speechText(m[2]) } : { v: t.v || cast[''] || 'bf_emma', t: speechText(t.p) } });
      out.set(H(full), { t: full, parts });
    }
  }
  for (const e of p.ex) if (e.items) for (const it of e.items) if ((e.type === 'choice' || e.type === 'write') && it.say !== false) add(it.q);
}
console.log(JSON.stringify([...out].map(([h, t]) => typeof t === 'string' ? { h, t } : { h, ...t })));
