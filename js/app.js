/* Fakhri Sweets: rendering, WhatsApp links and motion. Content lives in data.js. */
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
  const head = F.branches.find(b => b.head) || F.branches[0];

  /* ---------------- State ---------------- */
  let branch = initialBranch();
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
  const place = b => (b.head ? 'head office' : 'branch');
  const longName = b => (b.area ? `${b.area}, ${b.city}` : b.city);
  // Google-hosted Stitch images accept a size suffix; ask for the size each slot needs.
  const sz = (u, w) => (u && /googleusercontent\.com/.test(u) && !/=[ws]\d+$/.test(u) ? `${u}=w${w}` : u);
  const waLink = (text, b = contact()) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(text)}`;
  const waText = {
    general: b => `Hello Fakhri Sweets (${longName(b)}), `,
    gift: b => `Hello Fakhri Sweets (${longName(b)}), I'd like to ask about gift boxes. Could you share the box sizes and prices?\n\n${SIGN}`,
    product: (b, item) => `Hello Fakhri Sweets (${longName(b)}), I'd like to order ${item}. Is it available today?\n\n${SIGN}`,
  };

  function fmtPhone(d) {
    if (!d) return '';
    if (/^91\d{10}$/.test(d)) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
    if (/^9714\d{7}$/.test(d)) return `+971 4 ${d.slice(4, 7)} ${d.slice(7)}`;
    if (/^9716\d{7}$/.test(d)) return `+971 6 ${d.slice(4, 7)} ${d.slice(7)}`;
    if (/^971\d{9}$/.test(d)) return `+971 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8)}`;
    if (/^965\d{8}$/.test(d)) return `+965 ${d.slice(3, 7)} ${d.slice(7)}`;
    return '+' + d;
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

  /* ---------------- Product cards: full-bleed photo, light glass, WhatsApp order button ---------------- */
  const photoFirst = list => list.filter(p => p.img).concat(list.filter(p => !p.img));
  const catLabel = id => F.categories.find(c => c.id === id).label;
  function bestHTML(p, cls) {
    const media = p.img
      ? `<img src="${esc(sz(p.img, 900))}" alt="${esc(p.name)}, Fakhri Sweets" width="900" height="1200" loading="lazy" decoding="async">`
      : `<span class="best-soon">${ico('star8', 'ico ico-fill')}Photo coming soon</span>`;
    const flag = p.tag ? `<span class="flag">${esc(p.tag)}</span>` : '';
    const top = F.bestSellers.includes(p.id) ? '<span class="red">Best seller</span>' : '';
    const wa = esc(waLink(waText.product(branch, p.name)));
    return `<article class="best ${cls}${p.img ? '' : ' no-ph'}" data-id="${p.id}">${media}${flag}<i class="frost"></i>` +
      `<h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>` +
      `<div class="best-tags">${top}<span>${esc(catLabel(p.cat))}</span></div>` +
      `<a class="cta" href="${wa}" target="_blank" rel="noopener" data-wa="product" data-item="${esc(p.name)}">${ico('wa')}<span>Order<span class="cta-x"> on WhatsApp</span></span></a></article>`;
  }
  function renderRail() {
    $('#sigRail').innerHTML = photoFirst(F.bestSellers.map(id => F.menu.find(p => p.id === id))).map(p => bestHTML(p, 'rv')).join('');
  }

  /* Menu grid: items with photos lead, so the first screen is all real photos */
  const ordered = () => photoFirst(cat === 'all' ? F.menu : F.menu.filter(p => p.cat === cat));
  function renderGrid(animate) {
    const grid = $('#grid');
    const list = ordered();
    const shown = cat === 'all' && !expanded ? list.slice(0, LIMIT) : list;
    grid.innerHTML = shown.map(p => bestHTML(p, 'mini item ' + (animate ? 'is-in' : 'rv'))).join('');
    if (animate) $$('.item', grid).forEach((el, i) => el.style.setProperty('--d', (Math.min(i, 10) * 0.045).toFixed(3) + 's'));
    else $$('.rv', grid).forEach(observe);
    const btn = $('#showMore');
    btn.hidden = !(cat === 'all' && !expanded && list.length > LIMIT);
    btn.firstChild.textContent = `Show the full menu (${list.length}) `;
  }
  function expandGrid() {
    expanded = true;
    const rest = ordered().slice(LIMIT);
    $('#grid').insertAdjacentHTML('beforeend', rest.map(p => bestHTML(p, 'mini item is-in')).join(''));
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
  const sinceText = b => (b.since ? `Since ${b.since}` : '[Year opened]');
  function appsHTML(b) {
    const live = (b.delivery || []).filter(d => d.url);
    if (!live.length) return '';
    return `<div class="apps"><span>Delivery via</span>${live.map(d =>
      `<a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.app)}</a>`).join('')}</div>`;
  }
  // Map thumbnail: Google's keyless embed, loaded only when its tab is open and the section is near
  const embedSrc = b => `https://maps.google.com/maps?q=${encodeURIComponent(new URL(b.map).searchParams.get('q'))}&z=16&hl=en&output=embed`;
  const bcardHTML = b => `<article class="bcard" data-b="${b.id}">
      <div class="bc-top">
        <div class="bc-info">
          <h4>${esc(longName(b))}</h4>
          <p class="btags">${b.head ? '<span class="btag">Head office</span>' : ''}<span class="btag">${esc(sinceText(b))}</span></p>
          <address>${esc(b.address)}</address>
          ${b.hours ? `<p class="bc-line">${ico('clock')}<span>${esc(b.hours)}</span></p>` : ''}
          <p class="bc-line">${ico('phone')}<span class="bc-tels">${[phoneOf(b), b.phone2].filter(Boolean).map(n => `<a href="tel:+${n}">${esc(fmtPhone(n))}</a>`).join('')}</span></p>
        </div>
        <a class="bmap" href="${esc(b.map)}" target="_blank" rel="noopener" aria-label="Open ${esc(longName(b))} ${place(b)} in Google Maps">
          <iframe data-src="${esc(embedSrc(b))}" title="Map of ${esc(longName(b))} ${place(b)}" tabindex="-1" aria-hidden="true" referrerpolicy="no-referrer-when-downgrade"></iframe>
          ${ico('pinf', 'ico ico-fill')}
        </a>
      </div>
      <div class="bacts">
        <a class="bbtn bbtn-call" href="tel:+${phoneOf(b)}">${ico('phone')}Call</a>
        <a class="bbtn bbtn-wa" href="${waLink(waText.general(b), contact(b))}" target="_blank" rel="noopener">${ico('wa')}WhatsApp</a>
        <a class="bbtn bbtn-dir" href="${esc(b.map)}" target="_blank" rel="noopener">${ico('pin')}<span class="xs-hide">Get </span>Directions</a>
      </div>
      ${appsHTML(b)}
    </article>`;
  const outlets = F.branches.filter(b => !b.head); // the head office has its own card
  const countries = [...new Set(outlets.map(b => b.country))];
  const cid = c => c.toLowerCase().replace(/[^a-z]/g, '');
  let mapsNear = false;
  function loadMaps() {
    if (!mapsNear) return;
    $$('#hqCard iframe[data-src], .bpanel:not([hidden]) iframe[data-src]').forEach(f => {
      f.addEventListener('load', () => f.parentElement.classList.add('on'), { once: true });
      f.src = f.dataset.src;
      f.removeAttribute('data-src');
    });
  }
  function showTab(country, focus) {
    $$('.btab').forEach(t => {
      const on = t.dataset.c === country;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    $$('.bpanel').forEach(p => { p.hidden = p.dataset.c !== country; });
    const i = countries.indexOf(country);
    $('#branchGroups').style.setProperty('--ti', i);
    loadMaps();
  }
  function renderBranches() {
    $('#hqCard').innerHTML = bcardHTML(head);
    $('#branchGroups').style.setProperty('--tn', countries.length);
    $('#branchGroups').innerHTML = `<div class="btabs rv" role="tablist" aria-label="Branches by country">${countries.map(c => {
      const n = outlets.filter(b => b.country === c).length;
      return `<button type="button" class="btab" role="tab" id="bt-${cid(c)}" aria-controls="bp-${cid(c)}" data-c="${esc(c)}">${esc(c)}<span>(${n})</span></button>`;
    }).join('')}<i class="btab-ind" aria-hidden="true"></i></div>
    <div class="bpanels rv">${countries.map(c =>
      `<div class="bpanel" role="tabpanel" id="bp-${cid(c)}" aria-labelledby="bt-${cid(c)}" data-c="${esc(c)}" hidden>${outlets.filter(b => b.country === c).map(bcardHTML).join('')}</div>`).join('')}</div>`;
    $('#branchGroups').addEventListener('click', e => {
      const t = e.target.closest('.btab');
      if (t) showTab(t.dataset.c);
    });
    $('#branchGroups').addEventListener('keydown', e => {
      if (!e.target.matches('.btab') || !/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)) return;
      e.preventDefault();
      const i = countries.indexOf(e.target.dataset.c);
      const n = countries.length;
      const j = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n;
      showTab(countries[j], true);
    });
    new IntersectionObserver((es, o) => {
      if (!es.some(e => e.isIntersecting)) return;
      mapsNear = true;
      loadMaps();
      o.disconnect();
    }, { rootMargin: '600px 0px' }).observe($('#branches'));

    $('#branchPick').innerHTML = F.branches.map(b => `<button type="button" data-pick="${b.id}" aria-pressed="false">
      <span class="flag">${flag[b.country] || ''}</span>
      <span><b>${esc(longName(b))}</b><span>${b.head ? 'Head office · ' : ''}${esc(b.country)}</span></span>
      <span class="tick">${ico('check')}</span>
    </button>`).join('');

    $('#cBranch').innerHTML = F.branches.map(b => `<option value="${b.id}">${esc(longName(b))}${b.head ? ' (head office)' : ''}</option>`).join('');
    const footLi = b => `<li><a href="${esc(b.map)}" target="_blank" rel="noopener">${esc(longName(b))}</a></li>`;
    $('#footHq').innerHTML = footLi(head);
    $('#footBranches').innerHTML = outlets.map(footLi).join('');
  }

  function setBranch(id) {
    branch = F.branches.find(b => b.id === id) || head;
    store.set('fs-branch', branch.id);
    applyBranch();
    toast(`${branch.head ? 'Head office' : 'Nearest branch'}: ${longName(branch)}`);
  }
  function applyBranch() {
    $$('[data-branch-short]').forEach(e => { e.textContent = shortName(branch); });
    $$('[data-wa]').forEach(a => {
      a.href = waLink(waText[a.dataset.wa](branch, a.dataset.item));
      a.target = '_blank';
      a.rel = 'noopener';
    });
    $('#dockCall').href = 'tel:+' + phoneOf();
    $('#dockMap').href = branch.map;
    $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === branch.id));
    $$('.bcard').forEach(r => r.classList.toggle('current', r.dataset.b === branch.id));
    showTab(branch.country);
    $('#cBranch').value = branch.id;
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
    if (d.pick) { setBranch(d.pick); setTimeout(() => closePanel(), 260); return; }
    if (d.cat) { setCat(d.cat); return; }
    if (t.id === 'showMore') { expandGrid(); return; }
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

  /* Shimmer on each photo until it arrives, for slow connections. If it never arrives,
     the error handler below swaps in a plain jaali panel. */
  function shimmer(root = document) {
    $$('.ph > img, .gph > img, .arch > img', root).forEach(img => {
      if (img.complete && img.naturalWidth) return;
      const box = img.parentElement;
      box.classList.add('is-loading');
      img.addEventListener('load', () => { box.classList.remove('is-loading'); img.classList.add('ld'); }, { once: true });
      img.addEventListener('error', () => box.classList.remove('is-loading'), { once: true });
    });
  }

  /* ---------------- Init ---------------- */
  // Images from the Stitch design (hosted by Google). Swap for the client's own photos in stitch-images.js.
  $$('[data-stitch]').forEach(img => { if (S[img.dataset.stitch]) img.src = sz(S[img.dataset.stitch], 1200); });
  // Any photo that fails to load falls back to a jaali panel instead of a broken image.
  document.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.closest('.hero-art') && !img.dataset.fb) { img.dataset.fb = '1'; img.src = 'assets/img/h-counter.jpg'; return; }
    const box = img.closest('.ph, .arch, .gph');
    if (box) box.classList.remove('is-loading'), box.classList.add('noimg');
  }, true);

  const today = new Date();
  $('#cDate').min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  renderRail();
  renderChips();
  renderGrid(false);
  renderReviews();
  renderBranches();
  applyBranch();
  $$('.sheet').forEach(swipeToClose);

  $('#fIg').href = $('#fLogoIg').href = F.brand.instagram;
  $$('[data-ig]').forEach(a => { a.href = F.brand.instagram; });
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

  shimmer();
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
