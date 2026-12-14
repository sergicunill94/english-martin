// Original animated rides for Martín's character, drawn in the same chunky style (thick outline).
// Each ride returns { back, front, dy, legs } in the character's coordinates (rider's hips ≈ (80,135)).
// back = drawn behind the rider, front = drawn over the rider, legs:false hides the rider's legs.
// Animations use SVG SMIL so they run inside the drawing with no script.
(function () {
  const OL = '#1d1b2e';
  const st = `stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const spin = (cx, cy, dur) => `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="-360 ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
  const wheel = (cx, cy, r, fill = '#2b2b3a', hub = '#d9d9e3') => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${st}/><circle cx="${cx}" cy="${cy}" r="${r * .45}" fill="${hub}" ${st}/><g>${spin(cx, cy, 1.2)}<path d="M${cx - r * .8} ${cy} H${cx + r * .8} M${cx} ${cy - r * .8} V${cy + r * .8}" stroke="${hub}" stroke-width="3"/></g></g>`;

  function horse(o) {
    const body = o.body, mane = o.mane, dark = o.dark;
    const rear = `<animateTransform attributeName="transform" type="rotate" values="0 132 238;0 132 238;20 132 238;20 132 238;0 132 238;0 132 238" keyTimes="0;.62;.7;.8;.88;1" dur="7s" repeatCount="indefinite"/>`;
    const fold = (cx, cy) => `<animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};0 ${cx} ${cy};38 ${cx} ${cy};50 ${cx} ${cy};0 ${cx} ${cy};0 ${cx} ${cy}" keyTimes="0;.62;.7;.8;.88;1" dur="7s" repeatCount="indefinite"/>`;
    const leg = (x, y, h, c) => `<path d="M${x} ${y} L${x + 2} ${y + h} L${x + 16} ${y + h} L${x + 16} ${y}" fill="${c}" ${st}/><rect x="${x - 1}" y="${y + h - 4}" width="19" height="10" rx="3" fill="${OL}"/>`;
    const back = `<g>${rear}
      <path d="M146 158 C176 160 186 196 174 226 C166 206 160 192 150 184 Z" fill="${mane}" ${st}/>
      ${leg(112, 196, 44, dark)}${leg(126, 192, 46, body)}
      <ellipse cx="82" cy="176" rx="70" ry="34" fill="${body}" ${st}/>
      <path d="M22 186 C40 206 120 210 146 190" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="10"/>
      <g>${fold(42, 198)}${leg(30, 196, 44, dark)}</g><g>${fold(58, 200)}${leg(48, 200, 42, body)}</g>
      <path d="M30 178 C18 150 8 124 4 100 L32 90 C38 118 52 148 66 166 Z" fill="${body}" ${st}/>
      <path d="M32 90 C40 104 44 118 52 132 C56 142 62 152 68 160 L58 166 C50 150 42 130 34 112 Z" fill="${mane}" ${st}/>
      <ellipse cx="6" cy="94" rx="24" ry="17" fill="${body}" transform="rotate(-18 6 94)" ${st}/>
      <ellipse cx="-12" cy="102" rx="12" ry="10" fill="${dark}" ${st}/><circle cx="-16" cy="100" r="2.5" fill="${OL}"/>
      <path d="M8 80 L4 62 L18 74 Z" fill="${body}" ${st}/><path d="M22 82 L22 64 L32 78 Z" fill="${body}" ${st}/>
      ${o.horn ? `<path d="M2 78 L-4 46 L12 74 Z" fill="url(#gold)" ${st}/>` : ''}
      <ellipse cx="10" cy="88" rx="4" ry="5" fill="#fff" ${st}/><circle cx="9" cy="89" r="2.2" fill="${OL}"/>
      <path d="M40 152 C56 140 110 140 122 152 L118 164 C100 156 62 156 44 164 Z" fill="${o.saddle}" ${st}/>`;
    return { back, front: `</g>`, legs: true, dy: 2, side: true };
  }
  const R = {
    skateboard() {
      const ollie = `<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -22;0 0;0 0" keyTimes="0;.7;.8;.9;1" dur="5s" repeatCount="indefinite"/>`;
      return { back: `<g>${ollie}`, front: `<path d="M4 206 C10 214 150 214 156 206 L152 198 L8 198 Z" fill="#ff006e" ${st}/><path d="M24 205 H136" stroke="#ffd60a" stroke-width="4"/>${wheel(34, 222, 10, '#ffd60a', '#fff')}${wheel(126, 222, 10, '#ffd60a', '#fff')}</g>`, legs: true, dy: 10, stand: true };
    },
    bike() {
      const back = `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur=".6s" repeatCount="indefinite"/>
        ${wheel(18, 210, 30, '#2b2b3a', '#cfd6e4')}${wheel(142, 210, 30, '#2b2b3a', '#cfd6e4')}
        <path d="M18 210 L56 156 L112 156 L142 210 M56 156 L80 210 L112 156 M80 210 L18 210" fill="none" stroke="#e63946" stroke-width="7" stroke-linejoin="round"/>
        <path d="M44 128 L56 156 M36 126 H54" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
        <rect x="62" y="144" width="40" height="12" rx="6" fill="${OL}"/>`;
      return { back, front: `</g>`, legs: true, dy: 0, side: true };
    },
    horse() { return horse({ body: '#b5651d', mane: '#3b2416', dark: '#8a4b16', saddle: '#e63946' }); },
    unicornride() { return horse({ body: '#ffffff', mane: 'url(#rainbow)', dark: '#e9dff5', saddle: '#8338ec', horn: true }); },
    car() {
      // red open-top sports car seen from the side, nose to the left; the rider sits in it holding the wheel
      const bounce = `<animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0;0 -1;0 0" dur=".7s" repeatCount="indefinite"/>`;
      const puff = (d) => `<circle cx="206" cy="196" r="5" fill="#cfcfd6" opacity="0"><animate attributeName="opacity" values="0;.85;0" dur="1.4s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="r" values="4;11;15" dur="1.4s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="cx" values="206;224;236" dur="1.4s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="cy" values="196;190;186" dur="1.4s" begin="${d}s" repeatCount="indefinite"/></circle>`;
      const speed = (y, d) => `<path d="M214 ${y} H246" stroke="#9aa3b5" stroke-width="4" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.7;0" dur="1s" begin="${d}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;14 0" dur="1s" begin="${d}s" repeatCount="indefinite"/></path>`;
      const rim = (cx) => `<circle cx="${cx}" cy="208" r="25" fill="#22222e" ${st}/><circle cx="${cx}" cy="208" r="15" fill="#d9dde6" ${st}/><g>${spin(cx, 208, .5)}<path d="M${cx} 195 V221 M${cx - 13} 208 H${cx + 13} M${cx - 9} 199 L${cx + 9} 217 M${cx + 9} 199 L${cx - 9} 217" stroke="#8a93a6" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="${cx}" cy="208" r="4.5" fill="#e63946" ${st}/>`;
      const back = `<g>${bounce}${puff(0)}${puff(.7)}${speed(150, 0)}${speed(170, .5)}
        <path d="M100 150 L104 104 C106 96 122 96 124 104 L120 150 Z" fill="#2b2b3a" ${st}/>
        <path d="M60 150 L46 122" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><ellipse cx="46" cy="122" rx="5" ry="16" fill="none" stroke="${OL}" stroke-width="6" transform="rotate(-28 46 122)"/>`;
      const front = `<path d="M-44 196 C-46 176 -40 162 -20 158 L30 150 L42 146 L126 146 L134 142 C160 140 196 146 204 162 C210 176 208 196 204 202 L-38 204 Z" fill="#e63946" ${st}/>
        <path d="M-30 168 C20 164 150 162 200 170" fill="none" stroke="#fff" stroke-width="9" opacity=".85"/>
        <path d="M-36 192 C40 196 160 196 202 192" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="10"/>
        <path d="M-24 158 C-6 152 14 150 30 150" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>
        <path d="M24 150 L44 100 L54 102 L40 148" fill="rgba(170,220,255,.55)" ${st}/>
        <path d="M58 148 L60 196 M120 146 L122 196" stroke="${OL}" stroke-width="2.5" opacity=".7"/>
        <rect x="96" y="176" width="16" height="5" rx="2.5" fill="#2b2b3a"/>
        <path d="M134 180 H156 M136 186 H156" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
        <path d="M-46 182 C-40 180 -36 186 -38 194 L-46 194 Z" fill="#fff3a3" ${st}/><path d="M-50 184 L-70 178 M-50 190 L-72 190" stroke="#ffe066" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <path d="M200 160 C206 162 208 170 206 176 L198 174 Z" fill="#ff006e" ${st}/>
        <rect x="-48" y="198" width="30" height="9" rx="4" fill="#cfd6e4" ${st}/><rect x="180" y="196" width="28" height="9" rx="4" fill="#cfd6e4" ${st}/>
        <path d="M-22 206 C-22 176 38 176 38 206 Z M120 206 C120 176 180 176 180 206 Z" fill="#2b2b3a" ${st}/>
        ${rim(8)}${rim(150)}</g>`;
      return { back, front, legs: false, dy: 8, side: true };
    },
    hippo() {
      const mouth = `<animateTransform attributeName="transform" type="rotate" values="0 -2 128;0 -2 128;22 -2 128;22 -2 128;0 -2 128;0 -2 128" keyTimes="0;.6;.66;.78;.84;1" dur="6s" repeatCount="indefinite"/>`;
      const ear = (x) => `<ellipse cx="${x}" cy="96" rx="7" ry="10" fill="#9a8bb5" ${st}><animateTransform attributeName="transform" type="rotate" values="0 ${x} 104;-14 ${x} 104;0 ${x} 104" dur="1.4s" repeatCount="indefinite"/></ellipse>`;
      return { back: `<g>
        <rect x="16" y="196" width="22" height="40" rx="8" fill="#8a7aa6" ${st}/><rect x="122" y="196" width="22" height="40" rx="8" fill="#8a7aa6" ${st}/>
        <ellipse cx="84" cy="180" rx="78" ry="44" fill="#a99bc4" ${st}/>
        <rect x="44" y="204" width="22" height="34" rx="8" fill="#a99bc4" ${st}/><rect x="100" y="204" width="22" height="34" rx="8" fill="#a99bc4" ${st}/>
        ${ear(4)}${ear(30)}
        <ellipse cx="16" cy="126" rx="34" ry="28" fill="#a99bc4" ${st}/>
        <g>${mouth}<ellipse cx="-4" cy="142" rx="30" ry="16" fill="#c4b8da" ${st}/><rect x="-20" y="150" width="6" height="8" fill="#fff" ${st}/><rect x="4" y="150" width="6" height="8" fill="#fff" ${st}/></g>
        <ellipse cx="-14" cy="130" rx="4" ry="3" fill="${OL}"/><ellipse cx="2" cy="130" rx="4" ry="3" fill="${OL}"/>
        <circle cx="10" cy="114" r="5" fill="#fff" ${st}/><circle cx="11" cy="115" r="2.4" fill="${OL}"/><circle cx="30" cy="114" r="5" fill="#fff" ${st}/><circle cx="31" cy="115" r="2.4" fill="${OL}"/>`, front: `</g>`, legs: true, dy: 4, side: true };
    },
    rocket() {
      const hover = `<animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="1.6s" repeatCount="indefinite"/>`;
      const flame = `<path d="M188 168 L236 180 L188 192 Z" fill="#ffd60a"><animateTransform attributeName="transform" type="scale" values="1 1;1.15 1;.9 1;1 1" dur=".3s" repeatCount="indefinite" additive="sum"/></path><path d="M188 172 L214 180 L188 188 Z" fill="#ff4800"/>`;
      return { back: `<g>${hover}${flame}
        <path d="M164 154 L196 136 L188 170 Z" fill="#3a86ff" ${st}/><path d="M164 206 L196 224 L188 190 Z" fill="#3a86ff" ${st}/>
        <path d="M-30 180 C-10 150 30 150 60 150 L180 150 C192 150 192 210 180 210 L60 210 C30 210 -10 210 -30 180 Z" fill="#e5e7eb" ${st}/>
        <path d="M-30 180 C-18 162 0 154 14 152 L14 208 C0 206 -18 198 -30 180 Z" fill="#e63946" ${st}/>
        <circle cx="128" cy="180" r="11" fill="#90e0ef" ${st}/>`, front: `</g>`, legs: true, dy: 8, side: true };
    },
    ufo() {
      const hover = `<animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="2s" repeatCount="indefinite"/>`;
      const light = (x, d) => `<circle cx="${x}" cy="196" r="5" fill="#ffd60a" ${st}><animate attributeName="fill" values="#ffd60a;#ff006e;#06d6a0;#ffd60a" dur="1.2s" begin="${d}s" repeatCount="indefinite"/></circle>`;
      return { back: `<g>${hover}<path d="M10 240 L40 206 L120 206 L150 240 Z" fill="#a0ffb8" opacity=".25"><animate attributeName="opacity" values=".1;.35;.1" dur="1.5s" repeatCount="indefinite"/></path><circle cx="80" cy="120" r="58" fill="rgba(180,230,255,.35)" ${st}/>`,
        front: `<ellipse cx="80" cy="190" rx="98" ry="24" fill="#9aa5b8" ${st}/><ellipse cx="80" cy="182" rx="60" ry="12" fill="#c7d0de" ${st}/>${light(10, 0)}${light(45, .2)}${light(80, .4)}${light(115, .6)}${light(150, .8)}</g>`, legs: false, dy: 22 };
    },
    dragonride() {
      const flap = (cx, cy, dir) => `<animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};${dir * 26} ${cx} ${cy};0 ${cx} ${cy}" dur="1s" repeatCount="indefinite"/>`;
      return { back: `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="1s" repeatCount="indefinite"/>
        <g>${flap(70, 160, -1)}<path d="M70 160 C40 100 0 80 -30 90 C-10 110 -20 130 -6 140 C10 136 20 150 30 160 Z" fill="#06a77d" ${st}/></g>
        <g>${flap(100, 160, 1)}<path d="M100 160 C130 96 170 74 200 82 C182 104 194 126 178 136 C162 134 150 150 140 160 Z" fill="#06a77d" ${st}/></g>
        <path d="M146 176 C190 176 206 214 230 200 C214 226 176 222 150 202 Z" fill="#2a9d8f" ${st}/><path d="M222 196 L238 190 L230 206 Z" fill="#ffd60a" ${st}/>
        <rect x="112" y="196" width="22" height="40" rx="8" fill="#1f7a6d" ${st}/><rect x="30" y="198" width="22" height="38" rx="8" fill="#1f7a6d" ${st}/>
        <ellipse cx="82" cy="180" rx="70" ry="34" fill="#2a9d8f" ${st}/><path d="M40 200 C70 214 110 214 130 200" stroke="#ffd60a" stroke-width="8" fill="none" opacity=".6"/>
        <path d="M30 178 C18 150 8 124 4 100 L32 90 C38 118 52 148 66 166 Z" fill="#2a9d8f" ${st}/>
        <path d="M34 98 L44 92 L42 108 L54 104 L50 120 L62 118 L58 134" fill="none" stroke="#ffd60a" stroke-width="4"/>
        <ellipse cx="2" cy="92" rx="28" ry="18" fill="#2a9d8f" transform="rotate(-12 2 92)" ${st}/>
        <path d="M6 78 L0 54 L16 72 Z" fill="#ffd60a" ${st}/><path d="M22 80 L26 58 L32 78 Z" fill="#ffd60a" ${st}/>
        <circle cx="10" cy="88" r="5" fill="#fff" ${st}/><circle cx="9" cy="89" r="2.4" fill="${OL}"/><circle cx="-20" cy="96" r="2.4" fill="${OL}"/>
        <path d="M-22 104 L-40 100 L-30 108 Z" fill="#ff4800"><animate attributeName="opacity" values="0;0;1;0" keyTimes="0;.7;.8;1" dur="4s" repeatCount="indefinite"/></path>`, front: `</g>`, legs: true, dy: 2, side: true };
    }
  };
  window.RIDES = R;
})();
