// Draws every product as an SVG illustration, so the store needs no photos to look complete.
// plantArt(kind, potColor) returns an <svg> string. Swap for real photos later if you like.
window.plantArt = (() => {
  const G = ['#1f6b45', '#2e8b57', '#3f9e64', '#155c3a'];
  // Leaf shape pointing up from (0,0), length l, width w
  const leaf = (x, y, l, w, a, fill, extra = '') =>
    `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C${w} ${-l * .25} ${w * .8} ${-l * .8} 0 ${-l}C${-w * .8} ${-l * .8} ${-w} ${-l * .25} 0 0Z" fill="${fill}"/>${extra}</g>`;
  const vein = l => `<path d="M0 0V${-l * .92}" stroke="#ffffff55" stroke-width="2" fill="none"/>`;
  const stem = (x1, y1, x2, y2, c = '#2b5d3a', w = 4) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2} ${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;

  const plants = {
    monstera: () => {
      let s = '';
      [[-50, 62, 0], [-20, 78, 1], [20, 74, 2], [48, 60, 3], [0, 88, 0]].forEach(([a, l, g]) => {
        const r = a * Math.PI / 180, ex = 100 + Math.sin(r) * l * .9, ey = 160 - Math.cos(r) * l * .9;
        s += stem(100, 165, ex, ey);
        const slits = [.3, .5, .7].map(t => `<path d="M${-24} ${-l * .5 * t * 1.6}L${-8} ${-l * .5 * t * 1.6 - 4}M24 ${-l * .5 * t * 1.6}L8 ${-l * .5 * t * 1.6 - 4}" stroke="#fff" stroke-width="4"/>`).join('');
        s += leaf(ex, ey + 30, 70, 46, a, G[g], vein(70) + slits);
      });
      return s;
    },
    snake: () => [[-14, 120, 0], [6, 140, 1], [22, 110, 3], [-30, 95, 2], [34, 88, 0]].map(([dx, l, g], i) =>
      `<path d="M${100 + dx - 9} 170C${100 + dx - 12} ${170 - l * .6} ${100 + dx - 4} ${170 - l * .9} ${100 + dx + (i % 2 ? 4 : -4)} ${170 - l}C${100 + dx + 6} ${170 - l * .8} ${100 + dx + 12} ${170 - l * .5} ${100 + dx + 9} 170Z" fill="${G[g]}" stroke="#c9d36a" stroke-width="3"/>
       <path d="M${100 + dx - 4} ${150 - l * .2}h8M${100 + dx - 5} ${160 - l * .5}h9" stroke="#9fd4a8" stroke-width="3" opacity=".6"/>`).join(''),
    pothos: () => {
      let s = '', f = '';
      [[-1, 0], [1, 1], [-1, 2]].forEach(([d, k]) => {
        const x0 = 100 + d * 40;
        f += `<path d="M100 160C${x0 + d * 30} 150 ${x0 + d * 50} 190 ${x0 + d * 46} ${220 + k * 6}" stroke="#2b5d3a" stroke-width="3" fill="none"/>`;
        for (let i = 0; i < 4; i++) f += leaf(100 + d * (18 + i * 14), 158 + i * 18, 26, 18, d * (60 + i * 25), i % 2 ? '#3f9e64' : '#7ab648');
      });
      for (let i = 0; i < 6; i++) s += leaf(100 + (i - 2.5) * 12, 165, 34, 22, (i - 2.5) * 18, i % 2 ? '#3f9e64' : '#7ab648', vein(34));
      return [s, f];
    },
    cactus: () => {
      const pad = (x, y, rx, ry, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="${rx}" ry="${ry}" fill="#5a9c4f"/>${[...Array(9)].map((_, i) => `<circle cx="${Math.cos(i * 2.4) * rx * .6}" cy="${Math.sin(i * 2.4) * ry * .6}" r="2.2" fill="#f4e6a1"/>`).join('')}</g>`;
      return pad(100, 135, 30, 36, 0) + pad(70, 100, 18, 22, -30) + pad(130, 95, 20, 24, 25) + pad(100, 82, 14, 18, 5);
    },
    fiddle: () => {
      let s = `<path d="M100 170V40" stroke="#6b4a2b" stroke-width="6"/>`;
      [[150, -50, 0], [130, 45, 1], [110, -40, 3], [90, 50, 0], [70, -30, 1], [52, 25, 2]].forEach(([y, a, g]) => { s += leaf(100, y, 52, 32, a, G[g], vein(52)); });
      return s + leaf(100, 46, 40, 26, 0, G[1], vein(40));
    },
    zz: () => {
      let s = '';
      [-36, -16, 4, 22, 40].forEach((a, i) => {
        const r = a * Math.PI / 180, l = 110 - Math.abs(a);
        const ex = 100 + Math.sin(r) * l, ey = 168 - Math.cos(r) * l;
        s += stem(100, 168, ex, ey, '#2f5d34', 4);
        for (let k = 1; k <= 5; k++) {
          const t = k / 5.6, x = 100 + (ex - 100) * t, y = 168 + (ey - 168) * t;
          s += leaf(x, y, 22, 10, a - 50, '#1d5a35') + leaf(x, y, 22, 10, a + 50, '#22683d');
        }
        s += leaf(ex, ey, 22, 10, a, '#22683d');
      });
      return s;
    },
    olive: () => {
      let s = `<path d="M100 172C96 140 108 120 100 80M100 120C88 110 80 100 74 86M102 105C116 96 124 86 128 72" stroke="#7a5c3e" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      for (let i = 0; i < 70; i++) {
        const a = i * 2.39996, r = 46 * Math.sqrt(i / 70);
        s += leaf(100 + Math.cos(a) * r * 1.3, 72 + Math.sin(a) * r * .8, 16, 5, (i * 47) % 360, i % 3 ? '#8aa67c' : '#6e8c63');
      }
      return s;
    },
    calathea: () => {
      let s = '';
      [[-55, 56], [-28, 72], [0, 84], [28, 70], [55, 54], [-12, 50], [16, 46]].forEach(([a, l], i) => {
        const r = a * Math.PI / 180, ex = 100 + Math.sin(r) * l * .55, ey = 165 - Math.cos(r) * l * .55;
        s += stem(100, 168, ex, ey, '#4b7a45', 3);
        const stripes = [-.25, -.45, -.65].map(t => `<path d="M${-l * .26} ${l * t * .9}Q0 ${l * t - 6} ${l * .26} ${l * t * .9}" stroke="#c4dcb0" stroke-width="3" fill="none"/>`).join('');
        s += leaf(ex, ey + 8, l * .8, l * .5, a, i % 2 ? '#4f8f55' : '#5c9c5d', stripes);
      });
      return s;
    },
    fern: () => {
      let s = '';
      for (let i = 0; i < 11; i++) {
        const a = -80 + i * 16, r = a * Math.PI / 180, l = 70 + (i % 3) * 10;
        const ex = 100 + Math.sin(r) * l, ey = 160 - Math.cos(r) * l * .8 + Math.abs(a) * .5;
        s += `<path d="M100 165Q${100 + Math.sin(r) * l * .5} ${130 - Math.abs(a) * .1} ${ex} ${ey}" stroke="#3f8a4a" stroke-width="2" fill="none"/>`;
        for (let k = 1; k < 8; k++) {
          const t = k / 8, x = 100 + (ex - 100) * t, y = 165 + (ey - 165) * t - Math.sin(t * Math.PI) * 18;
          s += leaf(x, y, 12 * (1 - t * .5), 4, a + 70, '#4fa35a') + leaf(x, y, 12 * (1 - t * .5), 4, a - 70, '#3f9150');
        }
      }
      return s;
    },
    palm: () => {
      let s = '';
      [-60, -30, -8, 14, 36, 62].forEach((a, i) => {
        const r = a * Math.PI / 180, l = 120 - Math.abs(a) * .5;
        const ex = 100 + Math.sin(r) * l, ey = 168 - Math.cos(r) * l + Math.abs(a) * .6;
        s += `<path d="M100 168Q${100 + Math.sin(r) * l * .4} ${168 - l * .8} ${ex} ${ey}" stroke="#3c6e3e" stroke-width="3" fill="none"/>`;
        for (let k = 2; k < 10; k++) {
          const t = k / 10, x = 100 + Math.sin(r) * l * .4 * 2 * t * (1 - t) + (ex - 100) * t * t, y = 168 + 2 * t * (1 - t) * (-l * .8) + (ey - 168) * t * t;
          s += leaf(x, y, 24, 4, a + 60, G[i % 4]) + leaf(x, y, 24, 4, a - 60, G[(i + 1) % 4]);
        }
      });
      return s;
    }
  };

  return (kind, pot = '#d9764a', bg = 'transparent') => {
    let art = (plants[kind] || plants.monstera)();
    const [back, front] = Array.isArray(art) ? art : [art, ''];
    return `
    <svg viewBox="0 0 200 240" role="img" aria-hidden="true" class="plant">
      <rect width="200" height="240" fill="${bg}"/>
      <ellipse cx="100" cy="230" rx="62" ry="7" fill="#00000018"/>
      ${back}
      <path d="M58 166h84l-10 62H68z" fill="${pot}"/>
      <rect x="52" y="160" width="96" height="14" rx="3" fill="${pot}"/>
      <rect x="52" y="160" width="96" height="14" rx="3" fill="#0000000f"/>
      <path d="M58 174h84" stroke="#00000022" stroke-width="2"/>
      ${front}
    </svg>`;
  };
})();
