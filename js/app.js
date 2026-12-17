{
  const S = window.STORE, art = window.plantArt;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const kr = n => `${Math.round(n).toLocaleString('nb-NO')} ${S.currency}`;
  const P = id => S.products.find(p => p.id === id);
  const pot = id => S.pots.find(p => p.id === id) || S.pots[0];
  const size = id => S.sizes.find(s => s.id === id) || S.sizes[0];
  const ls = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem('gronn-' + k)) ?? d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem('gronn-' + k, JSON.stringify(v)); } catch (e) {} }
  };

  let cart = ls.get('cart', []);   // {id, pot, size, qty}
  let favs = ls.get('favs', []);
  let promo = ls.get('promo', '');
  const f = { cat: 'all', q: '', easy: false, pet: false, light: '', max: 700, sort: 'pop', favs: false };

  const unit = l => P(l.id).price + size(l.size).add;
  const sub = () => cart.reduce((s, l) => s + unit(l) * l.qty, 0);
  const saveCart = () => { ls.set('cart', cart); drawCounts(); };
  const drawCounts = () => {
    $('cart-count').textContent = cart.reduce((s, l) => s + l.qty, 0) || '';
    $('fav-count').textContent = favs.length || '';
  };
  const toast = t => { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };

  const add = (id, potId = 'clay', sizeId = 'S', qty = 1) => {
    const same = cart.find(l => l.id === id && l.pot === potId && l.size === sizeId);
    if (same) same.qty += qty; else cart.push({ id, pot: potId, size: sizeId, qty });
    saveCart(); drawDrawer();
    toast(`${P(id).name} added to cart`);
    const b = $('cart-btn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  };

  const heart = id => `<button type="button" class="fav${favs.includes(id) ? ' on' : ''}" data-fav="${id}" aria-pressed="${favs.includes(id)}" aria-label="Save ${esc(P(id).name)}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg></button>`;

  const card = p => `
    <article class="card">
      <a class="pic" href="#p-${p.id}" aria-label="${esc(p.name)}">${art(p.kind, '#d9764a')}${p.best ? '<span class="tag">Bestseller</span>' : ''}</a>
      ${heart(p.id)}
      <div class="info">
        <h3><a href="#p-${p.id}">${esc(p.name)}</a></h3>
        <p class="latin">${esc(p.latin)}</p>
        <div class="badges">${p.easy ? '<span>Easy care</span>' : ''}${p.pet ? '<span>Pet safe</span>' : ''}</div>
        <div class="row"><b>from ${kr(p.price)}</b><button type="button" class="quick" data-add="${p.id}">Add</button></div>
      </div>
    </article>`;

  // ---------- Views ----------
  const home = () => `
    <section class="hero">
      <div class="hero-text">
        <h1>Plants that make a house a home.</h1>
        <p>Healthy house plants, potted in the colour you pick and delivered to your door. Every one comes with a care card.</p>
        <div class="cta"><a class="btn" href="#shop">Shop all plants</a><a class="btn ghost" href="#shop" data-go="easy">Easy care picks</a></div>
      </div>
      <div class="hero-art">
        <div class="h1a">${art('fiddle', '#f1efe9')}</div>
        <div class="h2a">${art('monstera', '#d9764a')}</div>
        <div class="h3a">${art('snake', '#2a2a2a')}</div>
      </div>
    </section>
    <section class="band">
      <div class="wrap">
        <div class="head"><h2>Bestsellers</h2><a href="#shop" class="more">See all plants</a></div>
        <div class="grid">${S.products.filter(p => p.best).concat(S.products.filter(p => !p.best)).slice(0, 4).map(card).join('')}</div>
      </div>
    </section>
    <section class="band tint">
      <div class="wrap">
        <div class="head"><h2>Shop by room and routine</h2></div>
        <div class="cats">${S.categories.filter(c => c.id !== 'all').map(c => {
          const p = S.products.find(x => x.cat.includes(c.id));
          return `<a class="cat" href="#shop" data-go="${c.id}">${art(p.kind, '#9bb59a')}<b>${esc(c.name)}</b><span>${S.products.filter(x => x.cat.includes(c.id)).length} plants</span></a>`;
        }).join('')}</div>
      </div>
    </section>`;

  const shop = () => `
    <section class="band shop">
      <div class="wrap">
        <div class="head"><h1>Shop plants</h1><p class="muted" id="found"></p></div>
        <div class="shop-grid">
          <aside class="filters" aria-label="Filters">
            <label class="search"><span class="sr">Search</span><input id="q" type="search" placeholder="Search plants" value="${esc(f.q)}"></label>
            <div class="chips">${S.categories.map(c => `<button type="button" data-cat="${c.id}" class="${f.cat === c.id ? 'on' : ''}">${esc(c.name)}</button>`).join('')}</div>
            <label class="check"><input type="checkbox" id="f-easy" ${f.easy ? 'checked' : ''}> Easy care only</label>
            <label class="check"><input type="checkbox" id="f-pet" ${f.pet ? 'checked' : ''}> Safe for cats and dogs</label>
            <label class="check"><input type="checkbox" id="f-favs" ${f.favs ? 'checked' : ''}> My saved plants</label>
            <label>Light in your room
              <select id="f-light">
                <option value="">Any light</option>
                <option value="low" ${f.light === 'low' ? 'selected' : ''}>Low light is fine</option>
                <option value="sun" ${f.light === 'sun' ? 'selected' : ''}>Sunny window</option>
              </select></label>
            <label>Max price <output id="max-out">${kr(f.max)}</output>
              <input type="range" id="f-max" min="150" max="700" step="10" value="${f.max}"></label>
            <button type="button" class="link" id="reset">Reset filters</button>
          </aside>
          <div>
            <div class="sortbar"><label>Sort
              <select id="f-sort">
                <option value="pop">Most popular</option>
                <option value="low" ${f.sort === 'low' ? 'selected' : ''}>Price, low to high</option>
                <option value="high" ${f.sort === 'high' ? 'selected' : ''}>Price, high to low</option>
                <option value="az" ${f.sort === 'az' ? 'selected' : ''}>Name A to Z</option>
              </select></label></div>
            <div class="grid" id="results"></div>
          </div>
        </div>
      </div>
    </section>`;

  const results = () => {
    let list = S.products.filter(p =>
      (f.cat === 'all' || p.cat.includes(f.cat)) &&
      (!f.easy || p.easy) && (!f.pet || p.pet) && (!f.favs || favs.includes(p.id)) &&
      p.price <= f.max &&
      (!f.light || (f.light === 'low' ? /low/i.test(p.light) : /sun|bright/i.test(p.light))) &&
      (!f.q || (p.name + ' ' + p.latin + ' ' + p.text).toLowerCase().includes(f.q.toLowerCase())));
    const by = { pop: (a, b) => (b.best | 0) - (a.best | 0), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, az: (a, b) => a.name.localeCompare(b.name) };
    list = list.sort(by[f.sort]);
    $('found').textContent = `${list.length} plant${list.length === 1 ? '' : 's'}`;
    $('results').innerHTML = list.length ? list.map(card).join('') : '<p class="none">No plants match these filters. <button type="button" class="link" id="reset2">Clear filters</button></p>';
  };

  const pick = { pot: 'clay', size: 'S', qty: 1 };
  const product = id => {
    const p = P(id);
    if (!p) return home();
    return `
    <section class="band pdp">
      <div class="wrap">
        <p class="crumbs"><a href="#shop">Shop</a> / ${esc(p.name)}</p>
        <div class="pdp-grid">
          <div class="pdp-art" id="pdp-art">${art(p.kind, pot(pick.pot).color)}</div>
          <div class="pdp-info">
            <h1>${esc(p.name)}</h1>
            <p class="latin">${esc(p.latin)}</p>
            <p class="price" id="pdp-price"></p>
            <p>${esc(p.text)}</p>
            <p class="label">Pot colour: <b id="pot-name">${esc(pot(pick.pot).name)}</b></p>
            <div class="swatches">${S.pots.map(x => `<button type="button" class="sw${x.id === pick.pot ? ' on' : ''}" data-pot="${x.id}" style="--c:${x.color}" aria-label="${esc(x.name)}" aria-pressed="${x.id === pick.pot}"></button>`).join('')}</div>
            <p class="label">Size</p>
            <div class="sizes">${S.sizes.map(x => `<button type="button" data-size="${x.id}" class="${x.id === pick.size ? 'on' : ''}" aria-pressed="${x.id === pick.size}"><b>${esc(x.name)}</b><span>${esc(x.note)}</span></button>`).join('')}</div>
            <div class="buyrow">
              <div class="qty"><button type="button" data-q="-1" aria-label="One less">−</button><span id="pq">${pick.qty}</span><button type="button" data-q="1" aria-label="One more">+</button></div>
              <button type="button" class="btn grow" id="pdp-add" data-id="${p.id}">Add to cart</button>
              ${heart(p.id)}
            </div>
            <ul class="care-list">
              <li><b>Light</b>${esc(p.light)}</li>
              <li><b>Water</b>${esc(p.water)}</li>
              <li><b>Pets</b>${p.pet ? 'Safe for cats and dogs' : 'Keep away from pets'}</li>
              <li><b>Care</b>${p.easy ? 'Easy, good first plant' : 'Needs some attention'}</li>
            </ul>
          </div>
        </div>
        <div class="head more-head"><h2>You may also like</h2></div>
        <div class="grid">${S.products.filter(x => x.id !== p.id && x.cat.some(c => p.cat.includes(c))).concat(S.products.filter(x => x.id !== p.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4).map(card).join('')}</div>
      </div>
    </section>`;
  };
  const pdpPrice = id => { $('pdp-price').textContent = kr((P(id).price + size(pick.size).add) * pick.qty); };

  const totals = (ship = 0) => {
    const s = sub(), rate = S.promo[promo] || 0, off = s * rate;
    return { s, off, ship, total: s - off + ship, rate };
  };

  const checkout = () => {
    if (!cart.length) return `<section class="band"><div class="wrap empty-page"><h1>Your cart is empty</h1><p>Find a plant you like first.</p><a class="btn" href="#shop">Go to shop</a></div></section>`;
    const me = ls.get('me', {});
    return `
    <section class="band checkout">
      <div class="wrap co-grid">
        <form id="co" novalidate>
          <h1>Checkout</h1>
          <fieldset><legend>1. Contact</legend>
            <div class="two"><label>Full name<input id="c-name" autocomplete="name" required value="${esc(me.name || '')}"></label>
            <label>Phone<input id="c-phone" type="tel" autocomplete="tel" required value="${esc(me.phone || '')}"></label></div>
            <label>Email<input id="c-email" type="email" autocomplete="email" required value="${esc(me.email || '')}"></label>
          </fieldset>
          <fieldset><legend>2. Delivery</legend>
            <div class="radios">${S.delivery.map((d, i) => `<label class="radio"><input type="radio" name="ship" value="${d.id}" ${i === 1 ? 'checked' : ''}><span><b>${esc(d.name)}</b><small>${esc(d.time)}</small></span><em data-ship-price="${d.id}"></em></label>`).join('')}</div>
            <div id="addr"><label>Street address<input id="c-street" autocomplete="street-address" value="${esc(me.street || '')}"></label>
            <div class="two"><label>Postcode<input id="c-zip" inputmode="numeric" autocomplete="postal-code" value="${esc(me.zip || '')}"></label>
            <label>City<input id="c-city" autocomplete="address-level2" value="${esc(me.city || '')}"></label></div></div>
          </fieldset>
          <fieldset><legend>3. Payment</legend>
            <div class="radios">
              <label class="radio"><input type="radio" name="pay" value="Mobile payment" checked><span><b>Mobile payment</b><small>Confirm in your banking app</small></span></label>
              <label class="radio"><input type="radio" name="pay" value="Card"><span><b>Card</b><small>Visa or Mastercard on a secure page</small></span></label>
              <label class="radio"><input type="radio" name="pay" value="Invoice"><span><b>Invoice</b><small>Pay within 14 days</small></span></label>
            </div>
            <p class="note">This is a demo store: no payment is taken and nothing is shipped.</p>
          </fieldset>
          <p class="err" id="err" role="alert"></p>
          <button class="btn wide" type="submit" id="place">Place order</button>
        </form>
        <aside class="summary">
          <h2>Order summary</h2>
          <ul class="lines small">${cart.map(l => `<li>${art(P(l.id).kind, pot(l.pot).color)}<div><b>${esc(P(l.id).name)}</b><small>${esc(pot(l.pot).name)} pot · ${esc(size(l.size).name)} · × ${l.qty}</small></div><em>${kr(unit(l) * l.qty)}</em></li>`).join('')}</ul>
          <div class="promo"><label for="code" class="sr">Promo code</label><input id="code" placeholder="Promo code" value="${esc(promo)}"><button type="button" class="btn ghost-dark" id="apply">Apply</button></div>
          <p class="promo-msg" id="promo-msg"></p>
          <dl class="sums" id="sums"></dl>
        </aside>
      </div>
    </section>`;
  };
  const shipChoice = () => S.delivery.find(d => d.id === (document.querySelector('input[name=ship]:checked') || {}).value) || S.delivery[1];
  const shipPrice = d => (d.id === 'post' && sub() >= S.freeShippingFrom) ? 0 : d.price;
  const drawSums = () => {
    const d = shipChoice(), t = totals(shipPrice(d));
    S.delivery.forEach(x => { const el = document.querySelector(`[data-ship-price="${x.id}"]`); if (el) el.textContent = shipPrice(x) ? kr(shipPrice(x)) : 'Free'; });
    $('addr').hidden = d.id === 'pickup';
    $('sums').innerHTML = `<dt>Subtotal</dt><dd>${kr(t.s)}</dd>${t.off ? `<dt>Discount ${Math.round(t.rate * 100)}%</dt><dd class="off">−${kr(t.off)}</dd>` : ''}<dt>Delivery</dt><dd>${t.ship ? kr(t.ship) : 'Free'}</dd><dt class="tot">Total</dt><dd class="tot">${kr(t.total)}</dd>`;
  };

  const thanks = () => {
    const o = ls.get('last', null);
    if (!o) return home();
    return `<section class="band"><div class="wrap thanks">
      <div class="thanks-art">${art('monstera', '#d9764a')}</div>
      <div><h1>Thank you, ${esc(o.name.split(' ')[0])}!</h1>
      <p class="big">Order <b>${esc(o.no)}</b> is confirmed.</p>
      <p>${o.ship === 'pickup' ? 'We\u2019ll text you when it\u2019s ready to pick up.' : `It ships to ${esc(o.street)}, ${esc(o.city)}. We sent the details to ${esc(o.email)}.`}</p>
      <ul class="lines small">${o.lines.map(l => `<li><div><b>${esc(l.name)}</b><small>${esc(l.opts)}</small></div><em>${kr(l.sum)}</em></li>`).join('')}</ul>
      <p class="big">Total, ${esc(o.pay.toLowerCase())}: <b>${kr(o.total)}</b></p>
      <a class="btn" href="#shop">Keep shopping</a></div></div></section>`;
  };

  // ---------- Cart drawer ----------
  const drawDrawer = () => {
    const s = sub(), left = Math.max(0, S.freeShippingFrom - s), pct = Math.min(100, s / S.freeShippingFrom * 100);
    $('drawer-body').innerHTML = !cart.length
      ? `<div class="empty">${art('cactus', '#9bb59a')}<p>Your cart is empty.</p><a class="btn" href="#shop" data-close>Find a plant</a></div>`
      : `<div class="ship"><p>${left ? `Add <b>${kr(left)}</b> more for free delivery` : '<b>You get free delivery!</b>'}</p><div class="bar"><i style="width:${pct}%"></i></div></div>
        <ul class="lines">${cart.map((l, k) => `<li>${art(P(l.id).kind, pot(l.pot).color)}<div><b>${esc(P(l.id).name)}</b><small>${esc(pot(l.pot).name)} pot · ${esc(size(l.size).name)}</small>
          <div class="qty sm"><button type="button" data-dec="${k}" aria-label="One less">−</button><span>${l.qty}</span><button type="button" data-inc="${k}" aria-label="One more">+</button></div></div>
          <div class="end"><em>${kr(unit(l) * l.qty)}</em><button type="button" class="link" data-del="${k}">Remove</button></div></li>`).join('')}</ul>
        <div class="drawer-foot"><div class="tot"><span>Subtotal</span><b>${kr(s)}</b></div><a class="btn wide" href="#checkout" data-close>Go to checkout</a></div>`;
  };
  const openDrawer = () => { drawDrawer(); $('drawer').hidden = false; requestAnimationFrame(() => $('drawer').classList.add('open')); $('drawer-close').focus(); };
  const closeDrawer = () => { $('drawer').classList.remove('open'); setTimeout(() => { $('drawer').hidden = true; }, 250); };

  // ---------- Router ----------
  const route = () => {
    if (!$('drawer').hidden) closeDrawer();
    const h = location.hash.slice(1) || 'home';
    let html;
    if (h === 'shop') html = shop();
    else if (h.startsWith('p-')) { Object.assign(pick, { pot: 'clay', size: 'S', qty: 1 }); html = product(h.slice(2)); }
    else if (h === 'checkout') html = checkout();
    else if (h === 'thanks') html = thanks();
    else if (h === 'care') { if (!$('view').innerHTML) $('view').innerHTML = home(); return; }
    else html = home();
    $('view').innerHTML = html;
    document.querySelectorAll('.nav nav a').forEach(a => a.classList.toggle('on', h === 'shop' && a.getAttribute('href') === '#shop' && (a.dataset.go || 'all') === f.cat));
    if (h === 'shop') results();
    if (h.startsWith('p-') && P(h.slice(2))) pdpPrice(h.slice(2));
    if (h === 'checkout' && cart.length) drawSums();
    window.scrollTo(0, 0);
  };
  addEventListener('hashchange', route);

  // ---------- Events ----------
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-go]');
    if (a) { Object.assign(f, { cat: a.dataset.go, q: '', easy: false, pet: false, light: '', favs: false }); if (location.hash === '#shop') { e.preventDefault(); route(); } }
    if (e.target.closest('[data-close]')) closeDrawer();
    if (e.target === $('drawer')) closeDrawer();
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.add) add(d.add);
    else if (d.fav) {
      favs = favs.includes(d.fav) ? favs.filter(x => x !== d.fav) : [...favs, d.fav];
      ls.set('favs', favs); drawCounts();
      document.querySelectorAll(`[data-fav="${d.fav}"]`).forEach(b => { b.classList.toggle('on', favs.includes(d.fav)); b.setAttribute('aria-pressed', favs.includes(d.fav)); });
      toast(favs.includes(d.fav) ? 'Saved to your list' : 'Removed from your list');
    }
    else if (d.cat) { f.cat = d.cat; document.querySelectorAll('.chips button').forEach(b => b.classList.toggle('on', b.dataset.cat === f.cat)); results(); }
    else if (t.id === 'reset' || t.id === 'reset2') { Object.assign(f, { cat: 'all', q: '', easy: false, pet: false, light: '', max: 700, sort: 'pop', favs: false }); route(); }
    else if (d.pot) {
      pick.pot = d.pot; const id = $('pdp-add').dataset.id;
      $('pdp-art').innerHTML = art(P(id).kind, pot(d.pot).color); $('pot-name').textContent = pot(d.pot).name;
      document.querySelectorAll('.sw').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
    }
    else if (d.size) { pick.size = d.size; document.querySelectorAll('.sizes button').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); }); pdpPrice($('pdp-add').dataset.id); }
    else if (d.q) { pick.qty = Math.max(1, pick.qty + +d.q); $('pq').textContent = pick.qty; pdpPrice($('pdp-add').dataset.id); }
    else if (t.id === 'pdp-add') { add(d.id, pick.pot, pick.size, pick.qty); openDrawer(); }
    else if (d.inc) { cart[d.inc].qty++; saveCart(); drawDrawer(); }
    else if (d.dec) { if (--cart[d.dec].qty < 1) cart.splice(d.dec, 1); saveCart(); drawDrawer(); }
    else if (d.del) { cart.splice(d.del, 1); saveCart(); drawDrawer(); }
    else if (t.id === 'cart-btn') openDrawer();
    else if (t.id === 'drawer-close') closeDrawer();
    else if (t.id === 'fav-btn') { Object.assign(f, { cat: 'all', favs: true }); if (location.hash === '#shop') route(); else location.hash = 'shop'; }
    else if (t.id === 'apply') {
      const c = $('code').value.trim().toUpperCase();
      if (S.promo[c]) { promo = c; $('promo-msg').textContent = `Code ${c} applied: ${Math.round(S.promo[c] * 100)}% off.`; $('promo-msg').className = 'promo-msg ok'; }
      else { promo = ''; $('promo-msg').textContent = c ? 'That code doesn\u2019t work. Try GREEN10.' : ''; $('promo-msg').className = 'promo-msg'; }
      ls.set('promo', promo); drawSums();
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('drawer').hidden) closeDrawer(); });

  document.addEventListener('input', e => {
    const id = e.target.id;
    if (id === 'q') { f.q = e.target.value; results(); }
    else if (id === 'f-max') { f.max = +e.target.value; $('max-out').textContent = kr(f.max); results(); }
  });
  document.addEventListener('change', e => {
    const id = e.target.id;
    if (id === 'f-easy') f.easy = e.target.checked;
    else if (id === 'f-pet') f.pet = e.target.checked;
    else if (id === 'f-favs') f.favs = e.target.checked;
    else if (id === 'f-light') f.light = e.target.value;
    else if (id === 'f-sort') f.sort = e.target.value;
    else if (e.target.name === 'ship') { drawSums(); return; }
    else return;
    results();
  });

  document.addEventListener('submit', e => {
    if (e.target.id !== 'co') return;
    e.preventDefault();
    const v = id => $(id).value.trim();
    const d = shipChoice();
    const need = ['c-name', 'c-phone', 'c-email'].concat(d.id === 'pickup' ? [] : ['c-street', 'c-zip', 'c-city']);
    const bad = need.filter(id => !v(id) || (id === 'c-email' && !/^\S+@\S+\.\S+$/.test(v(id))));
    document.querySelectorAll('#co input').forEach(i => i.classList.toggle('bad', bad.includes(i.id)));
    if (bad.length) { $('err').textContent = 'Please fill in the highlighted fields.'; $(bad[0]).focus(); return; }
    const me = { name: v('c-name'), phone: v('c-phone'), email: v('c-email'), street: v('c-street'), zip: v('c-zip'), city: v('c-city') };
    ls.set('me', me);
    const t = totals(shipPrice(d));
    ls.set('last', {
      ...me, no: 'GR-' + (10000 + Math.floor(Math.random() * 90000)), ship: d.id, total: t.total,
      pay: document.querySelector('input[name=pay]:checked').value,
      lines: cart.map(l => ({ name: `${l.qty} × ${P(l.id).name}`, opts: `${pot(l.pot).name} pot, ${size(l.size).name}`, sum: unit(l) * l.qty }))
    });
    cart = []; promo = ''; ls.set('promo', ''); saveCart();
    location.hash = 'thanks';
  });

  drawCounts(); route();
}
