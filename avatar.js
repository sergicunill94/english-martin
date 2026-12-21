// Martín's character and the clothes shop. Prices in stars. draw() returns an SVG string.
(function () {
  const SLOTS = [
    { id: "base", name: "Characters" }, { id: "hat", name: "Hats" }, { id: "top", name: "Clothes" }, { id: "legs", name: "Trousers" },
    { id: "left", name: "Left hand" }, { id: "right", name: "Right hand" }, { id: "ride", name: "Rides" }
  ];
  // Hand objects: bought once, can be held in either hand (or both).
  const HAND = [
    { id: "fork", name: "Fork", price: 2, img: "1F374" },
    { id: "spoon", name: "Spoon", price: 3, img: "1F944" },
    { id: "pencil", name: "Pencil", price: 5, img: "270F" },
    { id: "banana", name: "Banana", price: 8, img: "1F34C" },
    { id: "chips", name: "Chips", price: 10, img: "1F35F" },
    { id: "icecream", name: "Ice cream", price: 12, img: "1F366" },
    { id: "pizza", name: "Pizza", price: 15, img: "1F355" },
    { id: "pingpong", name: "Ping-pong bat", price: 18, img: "1F3D3" },
    { id: "football", name: "Football", price: 22, img: "26BD" },
    { id: "phone", name: "Phone", price: 28, img: "1F4F1" },
    { id: "racket", name: "Tennis racket", price: 32, img: "1F3BE" },
    { id: "broom", name: "Magic broom", price: 40, img: "1F9F9" },
    { id: "guitar", name: "Guitar", price: 50, img: "1F3B8" },
    { id: "wand", name: "Magic wand", price: 65, img: "1FA84" },
    { id: "watergun", name: "Water gun", price: 80, img: "1F52B" },
    { id: "trophy", name: "Gold trophy", price: 95, img: "1F3C6" },
    { id: "lasersword", name: "Laser sword", price: 125 },
    { id: "bazooka", name: "BAZOOKA", price: 200 }
  ];
  const ITEMS = [
    // characters
    { id: "boy", slot: "base", name: "Martín", price: 0 },
    { id: "frog", slot: "base", name: "Frog", price: 20 },
    { id: "axolotl", slot: "base", name: "Pink axolotl", price: 60 },
    { id: "cat", slot: "base", name: "Cat", price: 25 },
    { id: "goat", slot: "base", name: "Goat", price: 35 },
    { id: "zombie", slot: "base", name: "Zombie", price: 50 },
    { id: "robot", slot: "base", name: "Robot", price: 70 },
    { id: "unicorn", slot: "base", name: "Unicorn", price: 100 },
    // rides (things to ride on)
    { id: "skateboard", slot: "ride", name: "Skateboard", price: 15 },
    { id: "bike", slot: "ride", name: "Bike", price: 30 },
    { id: "horse", slot: "ride", name: "Horse", price: 50 },
    { id: "car", slot: "ride", name: "Car", price: 90 },
    { id: "hippo", slot: "ride", name: "Hippo", price: 110 },
    { id: "unicornride", slot: "ride", name: "Unicorn", price: 150 },
    { id: "rocket", slot: "ride", name: "Rocket", price: 170 },
    { id: "ufo", slot: "ride", name: "UFO", price: 185 },
    { id: "dragonride", slot: "ride", name: "Dragon", price: 200 },
    // hats
    { id: "party", slot: "hat", name: "Party hat", price: 3 },
    { id: "cap", slot: "hat", name: "Cap", price: 8 },
    { id: "beanie", slot: "hat", name: "Beanie", price: 12 },
    { id: "cowboy", slot: "hat", name: "Cowboy hat", price: 25 },
    { id: "wizard", slot: "hat", name: "Wizard hat", price: 45 },
    { id: "crown", slot: "hat", name: "Gold crown", price: 100 },
    // clothes
    { id: "tee-red", slot: "top", name: "Red T-shirt", price: 0 },
    { id: "hoodie-blue", slot: "top", name: "Blue hoodie", price: 5 },
    { id: "stripes", slot: "top", name: "Striped shirt", price: 10 },
    { id: "football", slot: "top", name: "Football shirt", price: 15 },
    { id: "rainbow", slot: "top", name: "Rainbow hoodie", price: 40 },
    { id: "gold-jacket", slot: "top", name: "Gold jacket", price: 80 },
    { id: "space-suit", slot: "top", name: "Space suit", price: 105 },
    // trousers
    { id: "jeans", slot: "legs", name: "Jeans", price: 0 },
    { id: "shorts", slot: "legs", name: "Shorts", price: 5 },
    { id: "joggers", slot: "legs", name: "Black joggers", price: 10 },
    { id: "camo", slot: "legs", name: "Camo trousers", price: 25 },
    { id: "gold-pants", slot: "legs", name: "Gold trousers", price: 60 },
    // hands (same objects for both hands)
    ...HAND.map(h => Object.assign({ slot: "hand" }, h))
  ];
  const DEFAULT = { base: "boy", top: "tee-red", legs: "jeans", shoes: "white" };
  const SKINS = ["#f6d0b1", "#e9b48a", "#c68a5e", "#8d5a3b"];
  const IMG = "https://cdn.jsdelivr.net/npm/openmoji@15.1.0/color/svg/";

  const topFill = {
    "tee-red": "#e63946", "hoodie-blue": "#3a86ff", "stripes": "url(#stripes)", "football": "#1d4ed8",
    "rainbow": "url(#rainbow)", "gold-jacket": "url(#gold)", "space-suit": "#e5e7eb"
  };
  const legFill = { "jeans": "#2b4c7e", "shorts": "#2b4c7e", "joggers": "#222", "camo": "url(#camo)", "gold-pants": "url(#gold)" };
  const shoeFill = { "white": "#f8f8f8", "red-shoes": "#e63946", "gold-shoes": "url(#gold)", "rocket": "#9ca3af" };

  const OL = '#1d1b2e';
  // Original chunky cartoon hero: big head, thick outlines, cel shading.
  function hatSVG(h) {
    if (h === "party") return `<path d="M54 26 L70 -12 L86 26 Z" fill="#ff006e"/><path d="M60 12 L80 12 M57 20 L83 20" stroke="#ffd60a" stroke-width="3"/><circle cx="70" cy="-12" r="5" fill="#ffd60a"/>`;
    if (h === "cap") return `<path d="M44 34 C44 10 96 10 96 34 Z" fill="#e63946"/><path d="M90 31 Q116 30 116 38 L90 38 Z" fill="#b5172a"/><circle cx="70" cy="12" r="3" fill="#b5172a"/>`;
    if (h === "beanie") return `<path d="M44 36 C44 8 96 8 96 36 Z" fill="#06d6a0"/><rect x="43" y="29" width="54" height="10" rx="5" fill="#049f76"/><circle cx="70" cy="9" r="7" fill="#fff"/>`;
    if (h === "cowboy") return `<ellipse cx="70" cy="30" rx="40" ry="8" fill="#8b5a2b"/><path d="M51 30 C51 6 89 6 89 30 Z" fill="#a0522d"/><rect x="51" y="23" width="38" height="6" fill="#5c3a1a"/>`;
    if (h === "wizard") return `<ellipse cx="70" cy="28" rx="34" ry="7" fill="#4c1d95"/><path d="M49 28 L76 -22 L91 28 Z" fill="#6d28d9"/><path d="M70 4 l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0 z" fill="#ffd60a"/>`;
    if (h === "crown") return `<path d="M47 30 L47 6 L58 19 L70 2 L82 19 L93 6 L93 30 Z" fill="url(#gold)"/><circle cx="70" cy="21" r="4" fill="#e63946"/><circle cx="56" cy="24" r="3" fill="#3a86ff"/><circle cx="84" cy="24" r="3" fill="#06d6a0"/>`;
    return "";
  }
  const EYES = (px = 3, py = 2) => `<ellipse cx="66" cy="60" rx="8" ry="10" fill="#fff" stroke-width="3"/><ellipse cx="94" cy="60" rx="8" ry="10" fill="#fff" stroke-width="3"/><circle cx="${66 + px}" cy="${60 + py}" r="4.5" fill="${OL}" stroke="none"/><circle cx="${94 + px}" cy="${60 + py}" r="4.5" fill="${OL}" stroke="none"/><circle cx="${67.5 + px}" cy="${58 + py}" r="1.6" fill="#fff" stroke="none"/><circle cx="${95.5 + px}" cy="${58 + py}" r="1.6" fill="#fff" stroke="none"/>`;
  const BROWS = `<path d="M56 46 L72 50" stroke-width="5"/><path d="M104 44 L88 50" stroke-width="5"/>`;
  const GRIN = `<path d="M66 78 C74 88 92 88 98 76 C90 80 76 81 66 78 Z" fill="#fff" stroke-width="3"/>`;
  const SHINE = `<path d="M48 76 C60 98 100 98 112 76 C104 90 56 90 48 76 Z" fill="#000" opacity=".1" stroke="none"/><ellipse cx="64" cy="36" rx="10" ry="6" fill="#fff" opacity=".35" stroke="none"/>`;
  function head(base, skin, w) {
    if (base === "frog") return `<ellipse cx="80" cy="62" rx="46" ry="34" fill="${skin}"/>${SHINE}<circle cx="60" cy="32" r="15" fill="${skin}"/><circle cx="100" cy="32" r="15" fill="${skin}"/><circle cx="60" cy="32" r="9" fill="#fff"/><circle cx="100" cy="32" r="9" fill="#fff"/><circle cx="62" cy="33" r="4.5" fill="${OL}" stroke="none"/><circle cx="102" cy="33" r="4.5" fill="${OL}" stroke="none"/><path d="M50 66 C64 86 96 86 110 66" fill="none" stroke-width="4"/><path d="M60 72 C70 82 90 82 100 72 Z" fill="#ff8fa3" stroke-width="3"/><ellipse cx="54" cy="60" rx="7" ry="4" fill="#ff6b6b" opacity=".35" stroke="none"/><ellipse cx="106" cy="60" rx="7" ry="4" fill="#ff6b6b" opacity=".35" stroke="none"/><circle cx="74" cy="54" r="1.8" fill="${OL}" stroke="none"/><circle cx="86" cy="54" r="1.8" fill="${OL}" stroke="none"/>`;
    if (base === "axolotl") {
      // pink axolotl: wide flat head, three feathery gills on each side, small dark eyes, long smile
      const gill = (x0, y0, ang, len) => {
        const r = ang * Math.PI / 180, ex = x0 + Math.cos(r) * len, ey = y0 + Math.sin(r) * len, nx = -Math.sin(r), ny = Math.cos(r);
        let f = '';
        for (let i = 1; i <= 6; i++) { const t = i / 7, px = x0 + (ex - x0) * t, py = y0 + (ey - y0) * t, l = 10 - i * 0.6;
          f += `M${px.toFixed(1)} ${py.toFixed(1)} l${(nx * l + Math.cos(r) * 3).toFixed(1)} ${(ny * l + Math.sin(r) * 3).toFixed(1)} M${px.toFixed(1)} ${py.toFixed(1)} l${(-nx * l + Math.cos(r) * 3).toFixed(1)} ${(-ny * l + Math.sin(r) * 3).toFixed(1)} `; }
        return `<path d="${f}" stroke="#ff8fb8" stroke-width="2.6" fill="none"/><path d="M${x0} ${y0} L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${OL}" stroke-width="9"/><path d="M${x0} ${y0} L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="#ff6fa3" stroke-width="5"/>`;
      };
      let g = '';
      for (const [a, l, y] of [[-135, 38, 40], [-172, 40, 56], [150, 36, 72]]) { g += gill(42, y, a, l); g += gill(118, y, 180 - a, l); }
      return g + `<ellipse cx="80" cy="58" rx="46" ry="36" fill="${skin}"/>${SHINE}` +
        [[62, 36], [70, 30], [92, 32], [100, 38], [86, 42], [74, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#d98aa6" stroke="none"/>`).join('') +
        `<circle cx="58" cy="56" r="7" fill="${OL}" stroke="none"/><circle cx="102" cy="56" r="7" fill="${OL}" stroke="none"/><circle cx="60" cy="53" r="2.4" fill="#fff" stroke="none"/><circle cx="104" cy="53" r="2.4" fill="#fff" stroke="none"/><circle cx="57" cy="57" r="3.2" fill="#3a6fd8" opacity=".55" stroke="none"/><circle cx="101" cy="57" r="3.2" fill="#3a6fd8" opacity=".55" stroke="none"/>` +
        `<path d="M52 74 C66 84 94 84 108 74" fill="none" stroke-width="3.5"/><ellipse cx="46" cy="70" rx="7" ry="4" fill="#ff6fa3" opacity=".45" stroke="none"/><ellipse cx="114" cy="70" rx="7" ry="4" fill="#ff6fa3" opacity=".45" stroke="none"/>`;
    }
    if (base === "cat") return `<path d="M44 38 L46 6 L70 22 Z" fill="${skin}"/><path d="M116 38 L114 6 L90 22 Z" fill="${skin}"/><path d="M50 30 L50 14 L64 24 Z" fill="#ff8fa3" stroke="none"/><path d="M110 30 L110 14 L96 24 Z" fill="#ff8fa3" stroke="none"/><circle cx="80" cy="56" r="40" fill="${skin}"/>${SHINE}<path d="M60 22 L64 34 M72 18 L74 32 M88 18 L86 32" stroke="#c9732f" stroke-width="5"/>${BROWS}${EYES(2, 2)}<path d="M76 70 L84 70 L80 75 Z" fill="#ff6b8a" stroke-width="2.5"/><path d="M80 75 C78 82 70 82 68 78 M80 75 C82 82 90 82 92 78" fill="none" stroke-width="3"/><path d="M50 70 L32 66 M50 76 L32 78 M110 70 L128 66 M110 76 L128 78" stroke-width="2.5"/>`;
    if (base === "goat") return `<path d="M54 30 C40 10 30 18 32 34 C40 26 46 28 52 38 Z" fill="#c8b89a"/><path d="M106 30 C120 10 130 18 128 34 C120 26 114 28 108 38 Z" fill="#c8b89a"/><path d="M42 50 L18 44 L30 60 Z" fill="${skin}"/><path d="M118 50 L142 44 L130 60 Z" fill="${skin}"/><ellipse cx="80" cy="58" rx="36" ry="42" fill="${skin}"/>${SHINE}<path d="M66 28 C72 36 88 36 94 28" fill="#d9cdb8" stroke-width="3"/>${BROWS}<ellipse cx="66" cy="58" rx="8" ry="10" fill="#ffd166" stroke-width="3"/><ellipse cx="94" cy="58" rx="8" ry="10" fill="#ffd166" stroke-width="3"/><rect x="61" y="56" width="11" height="4" rx="2" fill="${OL}" stroke="none"/><rect x="89" y="56" width="11" height="4" rx="2" fill="${OL}" stroke="none"/><ellipse cx="80" cy="84" rx="16" ry="11" fill="#f6c6c6" stroke-width="3"/><circle cx="74" cy="82" r="2" fill="${OL}" stroke="none"/><circle cx="86" cy="82" r="2" fill="${OL}" stroke="none"/><path d="M72 98 L80 116 L88 98 Z" fill="#d9cdb8" stroke-width="3"/>`;
    if (base === "zombie") return `<circle cx="80" cy="56" r="40" fill="${skin}"/>${SHINE}<path d="M44 44 C46 22 62 14 80 14 C100 14 116 24 118 44 L108 36 L100 46 L92 32 L82 44 L72 30 L64 44 L56 34 Z" fill="#3d3a4b"/><path d="M98 66 L110 70 M100 62 L102 72 M106 64 L108 74" stroke-width="2.5"/>${EYES(1, 1).replace('cx="94" cy="60" rx="8" ry="10" fill="#fff"', 'cx="94" cy="60" rx="9" ry="9" fill="#e9f5a1"')}<path d="M56 48 L72 46" stroke-width="5"/><path d="M104 46 L88 50" stroke-width="5"/><path d="M64 80 L70 76 L76 82 L82 76 L88 82 L94 76 L98 80" fill="none" stroke-width="3.5"/><path d="M84 80 C84 92 92 92 92 82" fill="#ff8fa3" stroke-width="2.5"/>`;
    if (base === "robot") return `<path d="M80 16 L80 2" stroke-width="4"/><circle cx="80" cy="0" r="6" fill="#ff006e"/><rect x="40" y="16" width="80" height="78" rx="18" fill="${skin}"/><rect x="40" y="16" width="80" height="78" rx="18" fill="url(#shade)" stroke="none"/><rect x="30" y="44" width="10" height="24" rx="4" fill="#8a94a6"/><rect x="120" y="44" width="10" height="24" rx="4" fill="#8a94a6"/><rect x="50" y="40" width="60" height="30" rx="10" fill="#1d1b2e"/><rect x="58" y="48" width="14" height="14" rx="4" fill="#00f5d4" stroke="none" style="filter:drop-shadow(0 0 4px #00f5d4)"/><rect x="88" y="48" width="14" height="14" rx="4" fill="#00f5d4" stroke="none" style="filter:drop-shadow(0 0 4px #00f5d4)"/><rect x="60" y="78" width="40" height="8" rx="3" fill="#fff"/><path d="M68 78 L68 86 M76 78 L76 86 M84 78 L84 86 M92 78 L92 86" stroke-width="2"/><circle cx="50" cy="26" r="2.5" fill="${OL}" stroke="none"/><circle cx="110" cy="26" r="2.5" fill="${OL}" stroke="none"/>`;
    if (base === "unicorn") return `<path d="M72 22 L80 -22 L88 22 Z" fill="url(#gold)"/><path d="M75 8 L85 4 M74 14 L86 10" stroke-width="2"/><path d="M48 30 L44 6 L62 22 Z" fill="${skin}"/><path d="M112 30 L116 6 L98 22 Z" fill="${skin}"/><circle cx="80" cy="56" r="40" fill="${skin}"/>${SHINE}<path d="M96 18 C120 20 128 44 122 68 C116 56 112 48 104 44 C112 60 110 74 104 82 C100 64 96 54 88 48 Z" fill="url(#rainbow)"/><path d="M60 20 C68 14 84 12 96 18 C88 24 76 26 60 20 Z" fill="#ff8fa3"/>${EYES(2, 2)}<path d="M58 50 l-6 -4 M60 48 l-3 -6 M100 48 l3 -6 M102 50 l6 -4" stroke-width="2.5"/><path d="M68 78 C74 86 88 86 94 78" fill="none" stroke-width="3.5"/><ellipse cx="54" cy="72" rx="7" ry="4" fill="#ff8fa3" opacity=".6" stroke="none"/><ellipse cx="106" cy="72" rx="7" ry="4" fill="#ff8fa3" opacity=".6" stroke="none"/>`;
    let h = '';
    const hc = w.hc || "#3b2416";
    if (!w.hat && w.hair === "long") h += `<path d="M38 56 C36 18 124 18 122 56 L124 108 C108 118 52 118 36 108 Z" fill="${hc}"/>`;
    if (!w.hat && w.hair === "pony") h += `<path d="M108 30 C138 22 148 60 128 92 C126 72 120 58 106 50 Z" fill="${hc}"/>`;
    if (!w.hat && w.hair === "bun") h += `<circle cx="80" cy="10" r="17" fill="${hc}"/>`;
    h += `<circle cx="80" cy="56" r="40" fill="${skin}"/><path d="M48 76 C60 98 100 98 112 76 C104 90 56 90 48 76 Z" fill="#000" opacity=".1" stroke="none"/><ellipse cx="64" cy="36" rx="10" ry="6" fill="#fff" opacity=".35" stroke="none"/>`;
    // hair: comic styles, or spiky hair unless a hat covers it
    if (!w.hat && (w.hair === "long" || w.hair === "pony")) h += `<path d="M40 54 C36 28 56 12 80 12 C104 12 124 28 120 54 C110 40 98 32 84 34 C72 36 56 42 40 54 Z" fill="${hc}"/>`;
    else if (!w.hat && w.hair === "bun") h += `<path d="M40 50 C40 26 58 16 80 16 C102 16 120 26 120 50 C106 34 92 30 80 30 C68 30 54 34 40 50 Z" fill="${hc}"/>`;
    else if (!w.hat && w.hair === "short") h += `<path d="M40 48 C40 24 58 13 80 13 C102 13 120 24 120 48 C114 38 104 31 80 31 C56 31 46 38 40 48 Z" fill="${hc}"/>`;
    else if (!w.hat && w.hair === "curly") h += [[44,40,12],[52,26,13],[66,17,13],[80,14,13],[94,17,13],[108,26,13],[116,40,12]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hc}"/>`).join('');
    else if (!w.hat) h += `<path d="M40 52 C36 30 48 14 62 12 L60 2 L74 10 L80 -2 L88 10 L102 4 L98 16 C114 22 122 38 120 54 C112 40 102 34 90 32 L84 40 L78 30 L68 38 L64 30 C54 34 46 42 40 52 Z" fill="#3b2416"/>`;
    else h += `<path d="M41 50 C42 38 50 30 58 28 L102 28 C112 32 118 40 119 50 C110 42 96 38 80 38 C64 38 50 42 41 50 Z" fill="#3b2416"/>`;
    // face: confident eyebrows, big eyes, grin
    h += w.soft ? `<path d="M57 46 Q66 41 74 46" fill="none" stroke-width="4"/><path d="M86 46 Q94 41 103 46" fill="none" stroke-width="4"/>` : `<path d="M56 46 L72 50" stroke-width="5"/><path d="M104 44 L88 50" stroke-width="5"/>`;
    h += `<ellipse cx="66" cy="60" rx="8" ry="10" fill="#fff" stroke-width="3"/><ellipse cx="94" cy="60" rx="8" ry="10" fill="#fff" stroke-width="3"/>`;
    h += `<circle cx="69" cy="62" r="4.5" fill="${OL}" stroke="none"/><circle cx="97" cy="62" r="4.5" fill="${OL}" stroke="none"/><circle cx="70.5" cy="60" r="1.6" fill="#fff" stroke="none"/><circle cx="98.5" cy="60" r="1.6" fill="#fff" stroke="none"/>`;
    h += `<path d="M66 78 C74 88 92 88 98 76 C90 80 76 81 66 78 Z" fill="#fff" stroke-width="3"/><ellipse cx="54" cy="74" rx="6" ry="3.5" fill="#ff6b6b" opacity=".35" stroke="none"/><ellipse cx="106" cy="74" rx="6" ry="3.5" fill="#ff6b6b" opacity=".35" stroke="none"/>`;
    if (w.beard) h += `<path d="M64 73 C70 66 90 66 96 73 C90 70 70 70 64 73 Z" fill="${hc}" stroke-width="2.5"/>`;
    return h;
  }
  // side view of the boy's head, facing left (used when riding something seen from the side)
  function headSide(skin, w) {
    let h = `<circle cx="80" cy="56" r="40" fill="${skin}"/><path d="M42 58 C36 62 34 68 42 70" fill="${skin}"/><ellipse cx="62" cy="36" rx="9" ry="5" fill="#fff" opacity=".35" stroke="none"/>`;
    if (!w.hat) h += `<path d="M46 40 C50 20 64 10 80 10 L80 0 L92 10 L104 6 L100 18 C116 26 124 44 120 64 C118 78 110 88 102 92 C106 78 104 66 98 58 C96 44 88 34 74 34 L68 26 L60 34 C54 34 50 38 46 40 Z" fill="#3b2416"/>`;
    else h += `<path d="M60 30 L104 28 C116 34 122 48 120 64 C118 78 110 88 102 92 C106 78 104 66 98 58 C94 44 84 38 70 36 Z" fill="#3b2416"/>`;
    h += `<ellipse cx="96" cy="62" rx="7" ry="10" fill="${skin}"/><path d="M94 58 C98 60 98 66 94 68" fill="none" stroke-width="2.5"/>`;
    h += `<path d="M46 44 L64 48" stroke-width="5"/><ellipse cx="56" cy="60" rx="7" ry="10" fill="#fff" stroke-width="3"/><circle cx="52" cy="62" r="4.5" fill="${OL}" stroke="none"/><circle cx="53.5" cy="60" r="1.6" fill="#fff" stroke="none"/>`;
    h += `<path d="M42 78 C48 88 62 88 68 78 C60 81 50 81 42 78 Z" fill="#fff" stroke-width="3"/><ellipse cx="72" cy="72" rx="7" ry="4" fill="#ff6b6b" opacity=".35" stroke="none"/>`;
    return h;
  }
  function draw(wear, skinIdx) {
    const w = Object.assign({}, DEFAULT, wear || {});
    const base = w.base || 'boy';
    const rd = w.ride && window.RIDES && window.RIDES[w.ride] ? window.RIDES[w.ride]() : null;
    const side = !!(rd && rd.side), straddle = rd && rd.legs && !rd.stand && !side, standing = !rd || rd.stand;
    const skin = { frog: '#7ed957', axolotl: '#ffd3e1', cat: '#f4a259', goat: '#efe9e1', zombie: '#9cc59a', robot: '#b8c0cc', unicorn: '#ffffff' }[base] || SKINS[skinIdx || 0] || SKINS[0];
    const top = w.topc || topFill[w.top] || topFill["tee-red"];
    const legs = w.legc || legFill[w.legs] || legFill.jeans;
    const shoe = shoeFill[w.shoes] || shoeFill.white;
    let s = `<svg${side ? ' class="prof"' : ''} viewBox="${w.ride ? "-62 -60 310 310" : "-6 -52 172 258"}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a3"/><stop offset=".5" stop-color="#f5b700"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
<linearGradient id="rainbow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff595e"/><stop offset=".25" stop-color="#ffca3a"/><stop offset=".5" stop-color="#8ac926"/><stop offset=".75" stop-color="#1982c4"/><stop offset="1" stop-color="#6a4c93"/></linearGradient>
<pattern id="stripes" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="12" height="6" fill="#0e6e73"/></pattern>
<pattern id="camo" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#6b7f3a"/><circle cx="6" cy="6" r="6" fill="#4a5a28"/><circle cx="18" cy="16" r="7" fill="#8a9a52"/><circle cx="4" cy="20" r="4" fill="#3d3020"/></pattern>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".56" stop-color="#000" stop-opacity=".14"/></linearGradient>
</defs>${rd ? `<ellipse cx="90" cy="244" rx="90" ry="8" fill="#000" opacity=".15"/>${rd.back}<g transform="translate(0 ${rd.dy || 0})">` : `<ellipse cx="80" cy="192" rx="46" ry="7" fill="#000" opacity=".15"/><g>`}
<g stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">`;
    s += '%%FARARM%%';
    if (side) {
      // seen from the side: one leg over the ride's flank, knee forward, foot down
      const lf = w.legs === "shorts" ? skin : legs, d = "M86 136 L62 154 L66 190";
      s += `<path d="${d}" stroke="${OL}" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${lf}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (w.legs === "shorts") s += `<path d="M78 128 L94 140 L70 160 L58 150 Z" fill="${legs}"/>`;
      s += `<path d="M50 202 C50 190 58 186 68 188 C76 189 80 194 80 202 Z" fill="${shoe}"/>`;
    }
    if (straddle) {
      // sitting astride: legs spread over the ride, knees bent, feet hanging down its sides
      const lf = w.legs === "shorts" ? skin : legs;
      const leg = (d) => `<path d="${d}" stroke="${OL}" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${lf}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += leg("M66 132 L36 156 L30 190") + leg("M94 132 L124 156 L130 190");
      if (w.legs === "shorts") s += `<path d="M60 126 L70 142 L44 156 L36 146 Z" fill="${legs}"/><path d="M100 126 L90 142 L116 156 L124 146 Z" fill="${legs}"/>`;
      s += `<path d="M16 202 C16 190 24 186 32 188 C40 189 44 194 44 202 Z" fill="${shoe}"/><path d="M116 202 C116 194 120 189 128 188 C136 186 144 190 144 202 Z" fill="${shoe}"/>`;
    }
    if (standing) {
    // legs (short, wide stance)
    const shortLeg = w.legs === "shorts" || !!w.skirt;
    s += `<path d="M60 138 L58 176 L76 176 L78 140 Z" fill="${shortLeg ? skin : legs}"/><path d="M82 140 L84 176 L102 176 L100 138 Z" fill="${shortLeg ? skin : legs}"/>`;
    if (shortLeg) s += `<path d="M58 136 L57 156 L79 156 L79 138 Z" fill="${legs}"/><path d="M81 138 L81 156 L103 156 L102 136 Z" fill="${legs}"/>`;
    if (w.skirt) s += `<path d="M56 132 L104 132 L114 164 C96 170 64 170 46 164 Z" fill="${w.skirt}"/>`;
    // chunky shoes
    s += `<path d="M52 186 C52 172 62 170 70 172 C78 173 82 178 82 186 Z" fill="${shoe}"/><path d="M78 186 C78 178 82 173 90 172 C98 170 108 172 108 186 Z" fill="${shoe}"/>`;
    s += `<path d="M53 184 L81 184 M79 184 L107 184" stroke-width="2.5"/>`;
    }
    // torso
    if (side) {
      const tp = "M66 104 C66 96 70 94 82 94 C96 94 102 98 102 106 L100 142 C94 146 74 146 70 142 Z";
      s += `<path d="${tp}" fill="${top}"/><path d="${tp}" fill="url(#shade)" stroke="none"/>`;
    } else {
    s += `<path d="M52 104 C52 96 58 94 80 94 C102 94 108 96 108 104 L106 142 C100 146 60 146 54 142 Z" fill="${top}"/>`;
    s += `<path d="M52 104 C52 96 58 94 80 94 C102 94 108 96 108 104 L106 142 C100 146 60 146 54 142 Z" fill="url(#shade)" stroke="none"/>`;
    }
    if (w.top === "football") s += `<text x="80" y="131" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="24" fill="#fff" stroke-width="2">10</text><path d="M58 97 L102 97" stroke="#e63946" stroke-width="5"/>`;
    if (w.top === "hoodie-blue" || w.top === "rainbow") s += `<path d="M66 96 Q80 110 94 96" fill="none"/><rect x="66" y="122" width="28" height="12" rx="4" fill="rgba(0,0,0,.15)"/>`;
    if (w.top === "gold-jacket") s += `<path d="M80 96 L80 144" stroke-width="2.5"/><path d="M68 96 L80 112 L92 96" fill="none"/>`;
    if (w.top === "space-suit") s += `<rect x="68" y="112" width="24" height="16" rx="3" fill="#3a86ff"/><circle cx="73" cy="120" r="2.5" fill="#e63946" stroke="none"/><circle cx="80" cy="120" r="2.5" fill="#ffd60a" stroke="none"/><circle cx="87" cy="120" r="2.5" fill="#8ac926" stroke="none"/>`;
    s += head(base, skin, w);
    // hat (drawn in the old 70/40 frame, scaled onto the big head)
    if (w.hat) s += `<g transform="translate(80 54) scale(1.55) translate(-70 -40)" stroke-width="2.3">${hatSVG(w.hat)}</g>`;
    if (w.top === "space-suit") s += `<circle cx="80" cy="56" r="47" fill="rgba(180,220,255,.22)" stroke="#e5e7eb" stroke-width="5"/>`;
    s += `</g>`;
    // arms as groups (arm + fist + held object) so they can be animated: .arm-l / .arm-r, shoulders at (54,104) and (106,104)
    const sleeve = { "stripes": "#0e6e73", "rainbow": "#ffca3a", "gold-jacket": "#f5b700" }[w.top] || (top.startsWith("url") ? "#ccc" : top);
    const hand = (id, x, flip) => {
      const h = HAND.find(i => i.id === id); if (!h) return "";
      if (id === "bazooka") return `<g transform="translate(${x} 128) scale(${flip ? -1 : 1} 1) rotate(-14)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"><rect x="-30" y="-12" width="72" height="16" rx="5" fill="#4b5320"/><rect x="38" y="-15" width="10" height="22" rx="3" fill="#2f3514"/><rect x="-36" y="-15" width="10" height="22" rx="3" fill="#2f3514"/><rect x="0" y="-20" width="12" height="8" rx="2" fill="#2f3514"/><rect x="-6" y="4" width="8" height="14" rx="2" fill="#2f3514"/><text x="8" y="0" font-family="Anton,Impact,sans-serif" font-size="9" fill="#ffd60a" stroke="none">BOOM</text></g>`;
      if (id === "lasersword") return `<g transform="translate(${x} 136) rotate(${flip ? 22 : -22})"><rect x="-4" y="-4" width="8" height="18" rx="2" fill="#555" stroke="${OL}" stroke-width="2.5"/><rect x="-4" y="-70" width="8" height="66" rx="4" fill="#7df9ff" style="filter:drop-shadow(0 0 5px #00e5ff)"/></g>`;
      return `<image href="${IMG}${h.img}.svg" x="${x - 22}" y="108" width="44" height="44"${flip ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ""}/>`;
    };
    const arm = (side) => {
      const L = side === "l", d = L ? "M54 104 C40 108 36 122 40 132" : "M106 104 C120 108 124 122 120 132", fx = L ? 40 : 120;
      return `<g class="arm-${side}"><path d="${d}" stroke-width="16" stroke="${OL}" fill="none" stroke-linecap="round"/><path d="${d}" stroke-width="9.5" stroke="${sleeve}" fill="none" stroke-linecap="round"/><circle cx="${fx}" cy="134" r="9" fill="${skin}" stroke="${OL}" stroke-width="3.5"/>${hand(L ? w.left : w.right, fx, !L)}</g>`;
    };
    if (side) {
      // arms reaching forward to the reins / handlebar; groups keep the pivots the animation uses
      const parm = (side2, dx, dy, d, fx, fy) => `<g transform="translate(${dx} ${dy})"><g class="arm-${side2}"><path d="${d}" stroke-width="16" stroke="${OL}" fill="none" stroke-linecap="round"/><path d="${d}" stroke-width="9.5" stroke="${sleeve}" fill="none" stroke-linecap="round"/><circle cx="${fx}" cy="${fy}" r="9" fill="${skin}" stroke="${OL}" stroke-width="3.5"/>${hand(side2 === "l" ? w.left : w.right, fx, side2 === "r")}</g></g>`;
      s = s.replace('%%FARARM%%', `</g><g style="filter:brightness(.82)">${parm("l", 24, -2, "M54 104 C46 116 36 126 22 132", 20, 134)}</g><g stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">`);
      s += parm("r", -22, 0, "M106 104 C100 118 88 130 74 136", 72, 138);
    } else { s = s.replace('%%FARARM%%', ''); s += arm("l") + arm("r"); }
    return s + `</g>${rd ? rd.front : ''}</svg>`;
  }
  // Page backgrounds Martín can buy (shown around the lesson, which keeps its plain reading panel)
  const BACKGROUNDS = [
    { id: "sky", name: "Blue sky", price: 5, css: "linear-gradient(180deg,#8ecae6,#e0f4ff)" },
    { id: "dots", name: "Party dots", price: 8, css: "radial-gradient(#ff006e 3px,transparent 4px) 0 0/28px 28px,radial-gradient(#ffbe0b 3px,transparent 4px) 14px 14px/28px 28px,#fff5fb" },
    { id: "sunset", name: "Sunset", price: 12, css: "linear-gradient(180deg,#ff9e00,#ff477e 55%,#7209b7)" },
    { id: "pitch", name: "Football pitch", price: 18, css: "repeating-linear-gradient(90deg,#2d9d4a 0 60px,#36b257 60px 120px)" },
    { id: "ocean", name: "Ocean", price: 25, css: "radial-gradient(circle at 20% 80%,#90e0ef 0 6px,transparent 7px) 0 0/90px 90px,linear-gradient(180deg,#0077b6,#03045e)" },
    { id: "jungle", name: "Jungle", price: 35, css: "radial-gradient(ellipse at 10% 20%,#52b788 0 30px,transparent 31px) 0 0/120px 120px,radial-gradient(ellipse at 70% 60%,#2d6a4f 0 40px,transparent 41px) 0 0/140px 140px,#1b4332" },
    { id: "candy", name: "Candy", price: 45, css: "repeating-linear-gradient(45deg,#ffafcc 0 22px,#fff 22px 44px,#a2d2ff 44px 66px,#fff 66px 88px)" },
    { id: "lava", name: "Lava", price: 70, css: "radial-gradient(circle at 30% 70%,#ffba08 0 18px,transparent 40px) 0 0/160px 160px,radial-gradient(circle at 80% 20%,#f48c06 0 14px,transparent 34px) 0 0/130px 130px,linear-gradient(180deg,#370617,#9d0208)" },
    { id: "space", name: "Space", price: 90, css: "radial-gradient(#fff 1px,transparent 2px) 0 0/50px 50px,radial-gradient(#fff 1.5px,transparent 2.5px) 25px 30px/90px 90px,radial-gradient(circle at 80% 20%,#7b2cbf 0 120px,transparent 300px),#10002b" },
    { id: "gold", name: "Gold palace", price: 125, css: "radial-gradient(circle,#fff3a3 0 4px,transparent 5px) 0 0/40px 40px,linear-gradient(135deg,#b8860b,#f5b700,#fff3a3,#f5b700,#b8860b)" }
  ];
  window.AVATAR = { SLOTS, ITEMS, HAND, DEFAULT, SKINS, BACKGROUNDS, draw };
})();
