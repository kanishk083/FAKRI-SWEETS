/* Fakhri Sweets: rendering, WhatsApp ordering and motion. Content lives in data.js. */
(function () {
  'use strict';
  const F = window.FAKHRI;
  const S = window.STITCH || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ico = (id, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = matchMedia('(min-width: 1024px)');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const SIGN = '(Sent from fakhrisweets.com)';

  const ALL = F.menu.concat(F.more);
  const byId = Object.fromEntries(ALL.map(p => [p.id, p]));
  const giftById = Object.fromEntries(F.gifts.map(g => [g.id, g]));
  const head = F.branches.find(b => b.head) || F.branches[0];

  /* ---------------- State ---------------- */
  let branch = initialBranch();
  let cart = (store.get('fs-cart', []) || []).filter(l => l && byId[l.id] && l.qty > 0);
  let mode = 'Pickup';
  let occasion = '';
  let cat = 'all';
  let expanded = false;
  const LIMIT = 8;

  function initialBranch() {
    const saved = F.branches.find(b => b.id === store.get('fs-branch', null));
    if (saved) return saved;
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* ignore */ }
    const guess = /Dubai/.test(tz) ? 'deira' : /Kuwait/.test(tz) ? 'kuwait' : 'mumbai';
    return F.branches.find(b => b.id === guess) || head;
  }

  /* ---------------- Helpers ---------------- */
  const contact = (b = branch) => (b.whatsapp ? b : head);
  const phoneOf = (b = branch) => b.phone || head.phone;
  const shortName = b => (b.city === 'Dubai' && b.area ? b.area : b.city);
  const longName = b => (b.area ? `${b.area}, ${b.city}` : b.city);
  const cur = () => branch.currency;
  const units = p => F.units[p.unit] || F.units.kg;
  const line = id => cart.find(l => l.id === id);
  // Google-hosted Stitch images accept a size suffix; ask for the size each slot needs.
  const sz = (u, w) => (u && /googleusercontent\.com/.test(u) && !/=[ws]\d+$/.test(u) ? `${u}=w${w}` : u);
  const waLink = (text, b = contact()) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(text)}`;

  function fmtPhone(d) {
    if (!d) return '';
    if (/^91\d{10}$/.test(d)) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
    if (/^971\d{9}$/.test(d)) return `+971 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8)}`;
    if (/^965\d{8}$/.test(d)) return `+965 ${d.slice(3, 7)} ${d.slice(7)}`;
    return '+' + d;
  }
  function fmtNum(v) {
    return cur() === 'INR' ? Math.round(v).toLocaleString('en-IN') : v.toLocaleString('en', { maximumFractionDigits: cur() === 'KWD' ? 3 : 2 });
  }
  const perUnit = { kg: '/ kg', cake: '/ kg', pc: '/ pc' };
  function priceHTML(p, per = perUnit[p.unit] || '') {
    const v = p.price && p.price[cur()];
    if (v == null) return '<span class="price ask">Price on request</span>';
    return `<span class="price">${esc(F.currency[cur()])}${fmtNum(v)}${per ? ` <small>${per}</small>` : ''}</span>`;
  }
  function factor(label) {
    const m = /([\d.]+)\s*(kg|g|pcs?)/.exec(label || '');
    if (!m) return 1;
    const n = parseFloat(m[1]);
    return m[2] === 'g' ? n / 1000 : n;
  }
  function estimate() {
    if (!cart.length) return '';
    let t = 0;
    for (const l of cart) {
      const p = byId[l.id];
      const v = p.price && p.price[cur()];
      if (v == null) return '';
      t += v * factor(units(p)[l.w]) * l.qty;
    }
    return F.currency[cur()] + fmtNum(t);
  }
  function openWa(url) {
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }
  let toastT;
  function toast(msg) {
    $('#toastTxt').textContent = msg;
    const t = $('#toast');
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function invalid(el, msg) {
    el.setAttribute('aria-invalid', 'true');
    el.focus();
    toast(msg);
    el.addEventListener('input', () => el.removeAttribute('aria-invalid'), { once: true });
  }
  function niceDate(v) {
    if (!v) return '';
    const d = new Date(v + 'T00:00');
    return isNaN(d) ? v : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const io = 'IntersectionObserver' in window && !reduce
    ? new IntersectionObserver(onReveal, { rootMargin: '0px 0px -8% 0px', threshold: 0 })
    : null;
  function observe(el) { if (io) io.observe(el); else el.classList.add('in'); }
  function show(el, d) {
    if (d) el.style.setProperty('--d', Math.min(d, 0.6).toFixed(2) + 's');
    el.classList.add('in');
    // Once revealed, drop the reveal class so hover transitions run at their own speed.
    if (el.matches('.rv, .rv-x')) setTimeout(() => { el.classList.remove('rv', 'rv-x'); el.style.removeProperty('--d'); }, 1150 + d * 1000);
  }
  function onReveal(entries) {
    let k = 0;
    entries.filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach(e => {
        const el = e.target;
        io.unobserve(el);
        if (el.matches('.rail, .gallery')) { // horizontal groups reveal together
          $$(':scope > .rv, :scope > .rv-x', el).forEach((c, i) => show(c, i * 0.09));
          return;
        }
        show(el, k++ * 0.08);
      });
  }
  function observeAll(root = document) {
    $$('.rv, .rv-x, .orn', root).forEach(el => {
      if (el.parentElement && el.parentElement.matches('.rail, .gallery')) return;
      observe(el);
    });
    $$('.rail, .gallery', root).forEach(observe);
  }

  /* ---------------- Product cards ---------------- */
  function ctlHTML(id) {
    const p = byId[id];
    const l = line(id);
    if (!l) return `<button class="add" type="button" data-add="${id}" aria-label="Add ${esc(p.name)} to your order">${ico('plus')}Add</button>`;
    return `<span class="stepper" role="group" aria-label="${esc(p.name)} quantity"><button type="button" data-dec="${id}" aria-label="One less">${ico('minus')}</button><output>${l.qty}</output><button type="button" data-inc="${id}" aria-label="One more">${ico('plus')}</button></span>`;
  }
  function syncCtl(id) {
    const l = line(id);
    $$(`[data-ctl="${id}"]`).forEach(el => {
      const st = el.querySelector('.stepper');
      if (l && st) st.querySelector('output').textContent = l.qty;
      else el.innerHTML = ctlHTML(id);
    });
  }
  function cardHTML(p, cls) {
    const badge = p.tag ? `<span class="badge${p.cat === 'malai' && p.tag !== 'Signature' ? ' alt' : ''}">${esc(p.tag)}</span>` : '';
    return `<article class="pcard ${cls}" data-id="${p.id}">
      <div class="ph"><img src="${esc(sz(p.img, 720))}" alt="${esc(p.name)}, Fakhri Sweets" width="600" height="500" loading="lazy" decoding="async">${badge}</div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="buy"><span data-price="${p.id}">${priceHTML(p)}</span><div class="ctl" data-ctl="${p.id}">${ctlHTML(p.id)}</div></div>
    </article>`;
  }

  /* Signature rail */
  function renderRail() {
    $('#sigRail').innerHTML = F.menu.filter(p => p.sig).map(p => cardHTML(p, 'rv-x')).join('');
  }

  /* Menu grid: "All" interleaves categories so the first screen shows variety */
  function ordered() {
    if (cat !== 'all') return F.menu.filter(p => p.cat === cat);
    const groups = F.categories.filter(c => c.id !== 'all').map(c => F.menu.filter(p => p.cat === c.id));
    const out = [];
    const max = Math.max(...groups.map(g => g.length));
    for (let i = 0; i < max; i++) groups.forEach(g => { if (g[i]) out.push(g[i]); });
    return out;
  }
  function renderGrid(animate) {
    const grid = $('#grid');
    const list = ordered();
    const shown = cat === 'all' && !expanded ? list.slice(0, LIMIT) : list;
    grid.innerHTML = shown.map(p => cardHTML(p, 'item ' + (animate ? 'is-in' : 'rv'))).join('');
    if (animate) $$('.item', grid).forEach((el, i) => el.style.setProperty('--d', (Math.min(i, 10) * 0.045).toFixed(3) + 's'));
    else $$('.rv', grid).forEach(observe);
    const btn = $('#showMore');
    btn.hidden = !(cat === 'all' && !expanded && list.length > LIMIT);
    btn.firstChild.textContent = `Show the full menu (${list.length}) `;
  }
  function expandGrid() {
    expanded = true;
    const rest = ordered().slice(LIMIT);
    $('#grid').insertAdjacentHTML('beforeend', rest.map(p => cardHTML(p, 'item is-in')).join(''));
    $$('#grid .item.is-in').slice(-rest.length).forEach((el, i) => el.style.setProperty('--d', (Math.min(i, 10) * 0.045).toFixed(3) + 's'));
    $('#showMore').hidden = true;
  }
  function renderChips() {
    $('#chips').insertAdjacentHTML('beforeend', F.categories.map(c =>
      `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === cat}">${esc(c.label)}</button>`).join(''));
  }
  function moveInd(instant) {
    const ind = $('#chipInd');
    const a = $('.chip[aria-pressed="true"]');
    if (!a) return;
    if (instant) ind.style.transition = 'none';
    ind.style.width = a.offsetWidth + 'px';
    ind.style.transform = `translateX(${a.offsetLeft}px)`;
    if (instant) { void ind.offsetWidth; ind.style.transition = ''; }
  }
  function setCat(id) {
    if (id === cat) return;
    cat = id;
    expanded = false;
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.cat === id));
    moveInd();
    const chips = $('#chips');
    const a = $(`.chip[data-cat="${id}"]`);
    chips.scrollTo({ left: a.offsetLeft - (chips.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    $$('#grid .item').forEach(el => el.classList.add('is-out'));
    setTimeout(() => renderGrid(true), reduce ? 0 : 200);
  }
  function renderMore() {
    $('#moreList').innerHTML = F.more.map(p =>
      `<li><span>${esc(p.name)}</span><div class="ctl" data-ctl="${p.id}">${ctlHTML(p.id)}</div></li>`).join('');
  }

  /* ---------------- Gifts ---------------- */
  function giftPrice(g) { return priceHTML(g, ''); }
  function renderGifts() {
    $('#occasions').innerHTML = F.occasions.map(o =>
      `<button class="occ" type="button" data-occ="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join('');
    $('#giftGrid').innerHTML = F.gifts.map(g => `<article class="gift rv">
      <div class="ph"><img src="${esc(sz(g.img, 960))}" alt="${esc(g.name)}" width="800" height="475" loading="lazy" decoding="async"><span class="badge">${esc(g.tag)}</span></div>
      <div class="gift-body">
        <div class="top"><h3>${esc(g.name)}</h3><span data-gprice="${g.id}">${giftPrice(g)}</span></div>
        <p>${esc(g.desc)}</p>
        <div class="contents">${g.contents.map(c => `<span>${esc(c)}</span>`).join('')}</div>
        <button class="btn btn-primary btn-block" type="button" data-gift="${g.id}">${ico('wa')}Enquire on WhatsApp</button>
      </div>
    </article>`).join('');
  }

  /* ---------------- Reviews ---------------- */
  function renderReviews() {
    const b = F.brand;
    $('#rating').innerHTML = b.googleRating
      ? `<span class="stars">${Array.from({ length: 5 }, (_, i) => (i < Math.round(b.googleRating) ? ico('starf') : '')).join('')}</span>${b.googleRating} on Google${b.googleReviewCount ? ` · ${Number(b.googleReviewCount).toLocaleString('en')} reviews` : ''}`
      : `${ico('starf')}From Google reviews`;
    $('#reviewRail').innerHTML = F.reviews.map(r => `<figure class="review rv" style="margin:0">
      <span class="q" aria-hidden="true">“</span>
      <blockquote>${esc(r.text)}</blockquote>
      <footer><span>${esc(r.who)}</span><span aria-hidden="true">Fakhri Sweets</span></footer>
    </figure>`).join('');
  }

  /* ---------------- Branches ---------------- */
  const flag = { India: 'IN', UAE: 'AE', Kuwait: 'KW' };
  function renderBranches() {
    $('#hbAddr').textContent = head.address;
    $('#hbHours').textContent = head.hours;
    $('#hbPhone').textContent = fmtPhone(head.phone);
    $('#hbCall').href = 'tel:+' + head.phone;
    $('#hbWa').href = waLink(`Hello Fakhri Sweets (${longName(head)}), `, head);
    $('#hbMap').href = head.map;
    let q = '';
    try { q = new URL(head.map).searchParams.get('q') || ''; } catch (e) { /* keep empty */ }
    $('#hbFrame').src = `https://maps.google.com/maps?q=${encodeURIComponent(q || 'Fakhri Sweets ' + head.address)}&z=16&output=embed`;

    $('#branchList').innerHTML = F.branches.filter(b => !b.head).map(b => `<div class="brow rv" data-b="${b.id}">
      <div><h4>${esc(longName(b))}<small>${esc(b.country)}</small></h4><p>${esc(b.address)}</p></div>
      <div class="acts">
        ${b.phone ? `<a class="round" href="tel:+${b.phone}" aria-label="Call ${esc(longName(b))}">${ico('phone')}</a>` : ''}
        ${b.whatsapp ? `<a class="round" href="${waLink(`Hello Fakhri Sweets (${longName(b)}), `, b)}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(longName(b))}">${ico('wa')}</a>` : ''}
        <a class="round" href="${esc(b.map)}" target="_blank" rel="noopener" aria-label="Directions to ${esc(longName(b))}">${ico('pin')}</a>
      </div>
    </div>`).join('');

    $('#branchPick').innerHTML = F.branches.map(b => `<button type="button" data-pick="${b.id}" aria-pressed="false">
      <span class="flag">${flag[b.country] || ''}</span>
      <span><b>${esc(longName(b))}</b><span>${b.head ? 'Head branch · ' : ''}${esc(b.country)} · prices in ${b.currency}</span></span>
      <span class="tick">${ico('check')}</span>
    </button>`).join('');

    $('#cBranch').innerHTML = F.branches.map(b => `<option value="${b.id}">${esc(longName(b))}</option>`).join('');
    $('#footBranches').innerHTML = F.branches.map(b =>
      `<li><a href="${esc(b.map)}" target="_blank" rel="noopener">${esc(longName(b))}${b.head ? ' (head)' : ''}</a></li>`).join('');
  }

  function setBranch(id) {
    branch = F.branches.find(b => b.id === id) || head;
    store.set('fs-branch', branch.id);
    applyBranch();
    toast(`Ordering from ${longName(branch)}`);
  }
  function applyBranch() {
    $$('[data-branch-short]').forEach(e => { e.textContent = shortName(branch); });
    $$('[data-branch-long]').forEach(e => { e.textContent = longName(branch); });
    $$('[data-wa="general"]').forEach(a => {
      a.href = waLink(`Hello Fakhri Sweets (${longName(branch)}), I'd like to place an order.`);
      a.target = '_blank';
      a.rel = 'noopener';
    });
    $('#dockCall').href = 'tel:+' + phoneOf();
    $('#dockMap').href = branch.map;
    $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === branch.id));
    $$('.brow').forEach(r => r.classList.toggle('current', r.dataset.b === branch.id));
    $('#cBranch').value = branch.id;
    $$('[data-price]').forEach(el => { el.innerHTML = priceHTML(byId[el.dataset.price]); });
    $$('[data-gprice]').forEach(el => { el.innerHTML = giftPrice(giftById[el.dataset.gprice]); });
    renderCart(false);
  }

  /* ---------------- Cart ---------------- */
  function save() { store.set('fs-cart', cart); }
  function add(id) {
    const p = byId[id];
    let l = line(id);
    if (l) l.qty++;
    else {
      l = { id, w: p.unit === 'pc' ? 0 : 1, qty: 1 };
      cart.push(l);
      toast(`Added ${p.name}`);
    }
    save(); syncCtl(id); renderCart(true);
  }
  function dec(id) {
    const l = line(id);
    if (!l) return;
    l.qty--;
    if (l.qty <= 0) cart = cart.filter(x => x !== l);
    save(); syncCtl(id); renderCart(true);
  }
  function lineHTML(l) {
    const p = byId[l.id];
    return `<div class="line" data-line="${p.id}">
      <div class="thumb">${p.img ? `<img src="${esc(sz(p.img, 160))}" alt="" loading="lazy" decoding="async">` : ico('star8', 'ico ico-fill')}</div>
      <div><h4>${esc(p.name)}</h4><div class="wsel" role="group" aria-label="${esc(p.name)} weight">${units(p).map((u, i) =>
        `<button type="button" data-w="${i}" aria-pressed="${i === l.w}">${esc(u)}</button>`).join('')}</div></div>
      <span class="stepper" role="group" aria-label="${esc(p.name)} quantity"><button type="button" data-dec="${p.id}" aria-label="One less">${ico('minus')}</button><output>${l.qty}</output><button type="button" data-inc="${p.id}" aria-label="One more">${ico('plus')}</button></span>
    </div>`;
  }
  function renderCart(bump) {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    const est = estimate();
    $('#cartbar').classList.toggle('show', n > 0);
    document.body.classList.toggle('has-cart', n > 0);
    const count = $('#cartCount');
    count.textContent = n;
    if (bump && !reduce) { count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump'); }
    $('#cartTitle').textContent = n === 1 ? '1 item in your order' : `${n} items in your order`;
    $('#cartSub').textContent = (est ? `About ${est} · ` : '') + cart.map(l => byId[l.id].name).join(', ');

    const box = $('#cartLines');
    const ids = cart.map(l => l.id).join('|');
    if (!cart.length) {
      box.dataset.ids = '';
      box.innerHTML = `<div class="empty">${ico('bag')}<p>Your order is empty.</p><button class="btn btn-ghost" type="button" data-go="#menu">Browse the menu</button></div>`;
    } else if (box.dataset.ids === ids) { // update in place so focus and scroll stay put
      cart.forEach(l => {
        const row = box.querySelector(`[data-line="${l.id}"]`);
        row.querySelector('output').textContent = l.qty;
        $$('.wsel button', row).forEach((b, i) => b.setAttribute('aria-pressed', i === l.w));
      });
    } else {
      box.dataset.ids = ids;
      box.innerHTML = cart.map(lineHTML).join('');
    }
    const estEl = $('#cartEst');
    estEl.hidden = !est;
    if (est) estEl.innerHTML = `Estimated total <b>${esc(est)}</b><span>The branch confirms the final price.</span>`;
    $('#cartForm').hidden = !cart.length;
    $('#sendOrder').disabled = !cart.length;
    $('#sendOrder').style.opacity = cart.length ? '' : '.5';
  }
  function sendOrder() {
    if (!cart.length) return;
    const name = $('#oName').value.trim();
    const addr = $('#oAddr').value.trim();
    const when = $('#oWhen').value.trim();
    const note = $('#oNote').value.trim();
    if (!name) return invalid($('#oName'), 'Add your name for the order');
    if (mode === 'Delivery' && !addr) return invalid($('#oAddr'), 'Add your delivery area');
    store.set('fs-name', name);
    const est = estimate();
    const msg = [
      `Hello Fakhri Sweets (${longName(branch)}), I'd like to order:`,
      '',
      ...cart.map(l => { const p = byId[l.id]; return `• ${p.name}: ${units(p)[l.w]} × ${l.qty}`; }),
      '',
      ...(est ? [`Estimated total: ${est}`, ''] : []),
      `Name: ${name}`,
      `${mode === 'Delivery' ? 'Delivery to' : 'Pickup from the branch'}${mode === 'Delivery' ? `: ${addr}` : ''}`,
      ...(when ? [`When: ${when}`] : []),
      ...(note ? [`Note: ${note}`] : []),
      '',
      SIGN,
    ].join('\n');
    openWa(waLink(msg));
    toast('Opening WhatsApp…');
  }

  /* ---------------- Panels (sheets + drawer) ---------------- */
  const stack = [];
  let lastFocus = null;
  function openPanel(id) {
    const el = document.getElementById(id);
    if (!el || stack.includes(el)) return;
    if (!stack.length) lastFocus = document.activeElement;
    stack.forEach(p => p.classList.remove('show'));
    stack.push(el);
    el.classList.add('show');
    $('#backdrop').classList.add('show');
    document.body.classList.add('lock');
    $('#hdr').classList.remove('hide');
    setTimeout(() => el.focus({ preventScroll: true }), 80);
  }
  function closePanel(all) {
    const el = stack.pop();
    if (!el) return;
    el.classList.remove('show');
    el.style.transform = '';
    if (all) stack.splice(0).forEach(p => p.classList.remove('show'));
    if (stack.length) {
      const prev = stack[stack.length - 1];
      prev.classList.add('show');
      setTimeout(() => prev.focus({ preventScroll: true }), 80);
      return;
    }
    $('#backdrop').classList.remove('show');
    document.body.classList.remove('lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }
  function trapFocus(e) {
    const top = stack[stack.length - 1];
    if (!top || e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea', top).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === top)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  /* Drag a sheet down by its handle to close it (mobile) */
  function swipeToClose(sheet) {
    let y0 = null, dy = 0;
    const grip = $$('.sheet-grab, .sheet-head', sheet);
    grip.forEach(g => g.addEventListener('touchstart', e => { if (desk.matches) return; y0 = e.touches[0].clientY; dy = 0; sheet.classList.add('drag'); }, { passive: true }));
    sheet.addEventListener('touchmove', e => {
      if (y0 == null) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      sheet.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    sheet.addEventListener('touchend', () => {
      if (y0 == null) return;
      y0 = null;
      sheet.classList.remove('drag');
      if (dy > 90) closePanel(); else sheet.style.transform = '';
    });
  }

  /* ---------------- Events ---------------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a');
    if (!t) return;
    const d = t.dataset;
    if (d.open) { e.preventDefault(); openPanel(d.open); return; }
    if ('close' in d) { closePanel(); return; }
    if (d.go) { closePanel(true); const target = $(d.go); if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    if (d.add) { add(d.add); return; }
    if (d.inc) { add(d.inc); return; }
    if (d.dec) { dec(d.dec); return; }
    if (d.w != null && t.closest('[data-line]')) {
      const l = line(t.closest('[data-line]').dataset.line);
      if (l) { l.w = +d.w; save(); renderCart(false); }
      return;
    }
    if (d.pick) { setBranch(d.pick); setTimeout(() => closePanel(), 260); return; }
    if (d.cat) { setCat(d.cat); return; }
    if (d.occ) {
      occasion = occasion === d.occ ? '' : d.occ;
      $$('.occ').forEach(o => o.setAttribute('aria-pressed', o.dataset.occ === occasion));
      return;
    }
    if (d.gift) {
      const g = giftById[d.gift];
      openWa(waLink(`Hello Fakhri Sweets (${longName(branch)}), I'd like to ask about the ${g.name.replace(/^the /i, '')}${occasion ? ` for ${occasion}` : ''}. Could you share the box sizes and prices?\n\n${SIGN}`));
      return;
    }
    if (d.mode) {
      mode = d.mode;
      $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
      $('#addrField').hidden = mode !== 'Delivery';
      return;
    }
    if (t.id === 'showMore') { expandGrid(); return; }
    if (t.id === 'sendOrder') { sendOrder(); return; }
    if (t.closest('.drawer nav')) closePanel(true); // let the anchor scroll after the drawer closes
  });

  $('#backdrop').addEventListener('click', () => closePanel(true));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && stack.length) closePanel();
    trapFocus(e);
  });

  $('#corpForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#cName').value.trim();
    if (!name) return invalid($('#cName'), 'Add your name for the quote');
    const b = F.branches.find(x => x.id === $('#cBranch').value) || branch;
    const company = $('#cCo').value.trim();
    const date = niceDate($('#cDate').value);
    const note = $('#cNote').value.trim();
    const msg = [
      `Hello Fakhri Sweets (${longName(b)}), I'd like a quote for corporate gifting.`,
      '',
      `Name: ${name}`,
      ...(company ? [`Company: ${company}`] : []),
      `Boxes: ${$('#cQty').value}`,
      ...(date ? [`Needed by: ${date}`] : []),
      ...(note ? [`Notes: ${note}`] : []),
      '',
      SIGN,
    ].join('\n');
    openWa(waLink(msg, contact(b)));
    toast('Opening WhatsApp…');
  });

  /* ---------------- Scroll-driven motion ---------------- */
  const hdr = $('#hdr');
  const tl = $('#timeline');
  const tlItems = $$('li', tl);
  const px = reduce ? [] : $$('[data-parallax]');
  let lastY = scrollY;
  let ticking = false;

  function timeline() {
    const r = tl.getBoundingClientRect();
    const vh = innerHeight;
    if (r.top > vh || r.bottom < -vh) return;
    let p = desk.matches ? (vh * 0.9 - r.top) / (vh * 0.35) : (vh * 0.72 - r.top) / r.height;
    p = Math.max(0, Math.min(1, p));
    tl.style.setProperty('--p', p.toFixed(3));
    tlItems.forEach((li, i) => li.classList.toggle('lit', desk.matches
      ? p >= i / (tlItems.length - 1) - 0.001
      : li.getBoundingClientRect().top < vh * 0.72));
  }
  function parallax() {
    const vh = innerHeight;
    px.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      const max = r.height * 0.045;
      const v = Math.max(-max, Math.min(max, (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax)));
      el.style.transform = `translate3d(0, calc(-4.5% + ${v.toFixed(1)}px), 0)`;
    });
  }
  function onScroll() {
    const y = scrollY;
    hdr.classList.toggle('scrolled', y > 8);
    const dy = y - lastY;
    if (!stack.length && Math.abs(dy) > 6) {
      hdr.classList.toggle('hide', dy > 0 && y > 360);
      lastY = y;
    }
    timeline();
    parallax();
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  function railProgress(rail, bar) {
    const f = () => {
      const frac = Math.min(1, rail.clientWidth / rail.scrollWidth);
      const max = rail.scrollWidth - rail.clientWidth;
      const k = max > 0 ? rail.scrollLeft / max : 0;
      bar.style.width = (frac * 100).toFixed(2) + '%';
      bar.style.transform = `translateX(${(k * (1 / frac - 1) * 100).toFixed(2)}%)`;
    };
    rail.addEventListener('scroll', f, { passive: true });
    addEventListener('resize', f);
    f();
  }

  function countUp(el) {
    const to = +el.dataset.count;
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1700;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------------- Init ---------------- */
  // Images from the Stitch design (hosted by Google). Swap for the client's own photos in stitch-images.js.
  $$('[data-stitch]').forEach(img => { if (S[img.dataset.stitch]) img.src = sz(S[img.dataset.stitch], 1200); });
  $$('[data-stitch-bg]').forEach(el => { if (S[el.dataset.stitchBg]) el.style.backgroundImage = `url("${sz(S[el.dataset.stitchBg], 1000)}")`; });
  // Any photo that fails to load falls back to a jaali panel instead of a broken image.
  document.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.closest('.hero-art') && !img.dataset.fb) { img.dataset.fb = '1'; img.src = 'assets/img/h-counter.jpg'; return; }
    const box = img.closest('.ph, .thumb, .arch');
    if (box) box.classList.add('noimg');
  }, true);

  $('#cartLines').insertAdjacentHTML('afterend', '<p class="est" id="cartEst" hidden></p>');
  const savedName = store.get('fs-name', '');
  if (savedName) $('#oName').value = savedName;
  const today = new Date();
  $('#cDate').min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  renderRail();
  renderChips();
  renderGrid(false);
  renderMore();
  renderGifts();
  renderReviews();
  renderBranches();
  applyBranch();
  $$('.sheet').forEach(swipeToClose);

  $('#fIg').href = F.brand.instagram;
  $('#fFb').href = F.brand.facebook;
  $('#yr').textContent = today.getFullYear();

  // Marquee: repeat the strip so the loop is seamless on wide screens
  const mq = $('#marquee');
  mq.innerHTML = mq.innerHTML.repeat(4);

  // Announcement rotator
  const ann = $$('#announce span');
  let ai = 0;
  if (ann.length > 1 && !reduce) setInterval(() => {
    ann[ai].classList.remove('on');
    ai = (ai + 1) % ann.length;
    ann[ai].classList.add('on');
  }, 3800);

  railProgress($('#sigRail'), $('#sigProg'));
  observeAll();
  onScroll();

  const counters = $$('[data-count]');
  if (!reduce) counters.forEach(c => { c.textContent = '0'; });

  // Hero intro: wait briefly for web fonts so the headline animates in its final shape
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(r => setTimeout(r, 900))]).then(() => requestAnimationFrame(() => {
    document.body.classList.add('loaded');
    moveInd(true);
    setTimeout(() => counters.forEach(countUp), 750);
  }));
  addEventListener('resize', () => { moveInd(true); timeline(); });
  desk.addEventListener && desk.addEventListener('change', () => { moveInd(true); timeline(); });
})();
