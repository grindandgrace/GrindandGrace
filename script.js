/* ============ EDIT YOUR LIVE NUMBERS HERE ============ */
const FORM_URL       = "https://forms.gle/D1D2GbZzfEJMLRJU9"; // paste your Google Form link here
const BARS_SOLD      = 22;   // update as you sell bars
const GOAL_BARS      = 100;  // community goal in bars
const PADS_PER_BAR   = 10;   // pads funded per bar sold
const PRICE          = 5;    // $ per bar
const DONATE_PER_BAR = 1.83; // $ donated per bar (50% of net profits)
const LBS_PER_BAR    = 0.1;  // lbs of coffee grounds saved per bar
const CONTACT_EMAIL  = "grindandgracevm@gmail.com"; // reviews are sent here
// Reviews to show on the site. Only add real reviews, with permission. Example:
// { name: "Priya", stars: 5, text: "Smells amazing and leaves my skin soft." }
const REVIEWS = [];
/* ======================================================= */
(function(){
  const $ = id => document.getElementById(id);

  // Google Form links
  if (!FORM_URL.startsWith('[')) document.querySelectorAll('[data-form]').forEach(a => a.href = FORM_URL);

  // placeholder images: any <img data-ph="label"> without a src gets a drawn placeholder
  const ph = t => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#8ecae6"/><rect x="95" y="150" width="210" height="130" rx="34" fill="#4a2e1d" transform="rotate(-8 200 215)"/><text x="200" y="345" font-family="sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#023047">' + t + '</text></svg>');
  document.querySelectorAll('img[data-ph]:not([src])').forEach(i => i.src = ph(i.dataset.ph));

  // community goal bar
  const pct = Math.min(100, Math.round(BARS_SOLD / GOAL_BARS * 100));
  $('goalTitle').textContent = 'Goal: ' + GOAL_BARS + ' bars sold = ' + (GOAL_BARS * PADS_PER_BAR) + ' pads funded';
  $('goalPct').textContent = BARS_SOLD + ' of ' + GOAL_BARS + ' bars sold (' + pct + '%)';
  $('goalNote').textContent = (BARS_SOLD * PADS_PER_BAR) + '+ pads funded so far ($' + (BARS_SOLD * DONATE_PER_BAR).toFixed(2) + ' donated at $1.83/bar).';
  $('goalTrack').setAttribute('aria-valuenow', pct);
  setTimeout(() => { $('goalFill').style.width = pct + '%'; }, 400);

  // calculator
  const slider = $('bars');
  function formatLbs(q){
    const val = +(q * LBS_PER_BAR).toFixed(1);
    return '~' + val.toFixed(1) + ' ' + (val === 1 ? 'lb' : 'lbs');
  }
  function calc(){
    const q = +slider.value, total = q * PRICE;
    $('qty').textContent = q;
    $('qtyLabel').textContent = q === 1 ? 'bar' : 'bars';
    $('sTotal').textContent = '$' + total;
    $('sLbs').textContent = formatLbs(q);
    $('sDon').textContent = '$' + (q * DONATE_PER_BAR).toFixed(2);
    $('sPads').textContent = q * PADS_PER_BAR;
    $('calcBtn').textContent = 'Order ' + q + (q === 1 ? ' Bar ($' : ' Bars ($') + total + ') via Google Form';
    $('shipNote').textContent = (q >= 4 ? 'Your order qualifies for free UPS shipping anywhere in the U.S. ' : 'UPS shipping anywhere in the U.S. is a $4 flat rate (free on 4+ bars or $20+). ') + 'You can also choose Coppell porch drop-off or pick up at a pop-up.';
    slider.style.setProperty('--f', ((q - 1) / 19 * 100) + '%');
  }
  slider.addEventListener('input', calc); calc();

  // how it's made stepper
  const STEPS = [
    ['☕','Collect','We pick up used coffee grounds from partner cafés in the Coppell area before they reach the trash. Every pound we collect is a pound that stays out of a landfill.','var(--sky)'],
    ['☀️','Dry','We spread the grounds out and dry them completely so they stay fresh and mold-free. It is the slow, unglamorous step that makes the soap last.','var(--pink)'],
    ['🧴','Mix','The dried grounds are stirred into a melted shea butter soap base that is free of SLS and SLES, along with a little organic lavender essential oil. The grounds give each bar its gentle exfoliating texture.','var(--sage)'],
    ['🫙','Pour and set','We pour the mix into molds and let each bar set until it is firm. Everything is handmade in Texas, one small batch at a time.','var(--sky)'],
    ['📦','Wrap','Each bar is packaged by hand and labeled. For now we use plastic packaging to keep every bar clean and protected, and we are looking for better options as we grow.','var(--pink)'],
    ['💗','Give back','50% of net profits ($1.83/bar) — funding 10 pads per bar sold for local shelters and school pantries.','var(--sage)']
  ];
  const tabs = $('tabs'); let cur = 0;
  STEPS.forEach((st, i) => { const b = document.createElement('button'); b.className = 'tab'; b.setAttribute('role', 'tab'); b.innerHTML = '<b>' + (i + 1) + '</b>' + st[1]; b.addEventListener('click', () => step(i)); tabs.appendChild(b); });
  function step(i, focus){
    cur = (i + STEPS.length) % STEPS.length; const st = STEPS[cur];
    [...tabs.children].forEach((b, k) => { b.setAttribute('aria-selected', k === cur); b.tabIndex = k === cur ? 0 : -1; });
    if (focus) tabs.children[cur].focus();
    $('panel').style.background = st[3];
    const pa = $('pa'); pa.textContent = st[0]; pa.classList.remove('pop'); void pa.offsetWidth; pa.classList.add('pop');
    $('pt').textContent = st[1]; $('pd').textContent = st[2]; $('pc').textContent = 'Step ' + (cur + 1) + ' of ' + STEPS.length;
  }
  $('pNext').addEventListener('click', () => step(cur + 1));
  $('pPrev').addEventListener('click', () => step(cur - 1));
  tabs.addEventListener('keydown', e => {
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); step(cur + 1, true); }
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); step(cur - 1, true); }
  });
  step(0);

  // copy buttons
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const el = $(b.dataset.copy);
    try { await navigator.clipboard.writeText(el.textContent.trim()); b.textContent = 'Copied'; }
    catch (err) { const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent = 'Press Ctrl+C'; }
    setTimeout(() => b.textContent = 'Copy', 1600);
  }));

  // header shadow, scroll-speed marquee, cursor ring, magnetic buttons, tilt
  const hdr = document.querySelector('header');
  addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 10), { passive: true });
  const mq = $('mq'); mq.innerHTML = mq.innerHTML.repeat(4);
  let mpos = 0, mdir = -1, mvel = 0, lastY = scrollY;
  function marquee(){
    const dy = scrollY - lastY; lastY = scrollY; mvel += (Math.abs(dy) - mvel) * .1; if (dy) mdir = dy > 0 ? -1 : 1;
    const set = mq.scrollWidth / 4; mpos += mdir * (.8 + mvel * .4);
    if (mpos <= -set) mpos += set; if (mpos > 0) mpos -= set;
    mq.style.transform = 'translate3d(' + mpos + 'px,0,0)';
  }
  const useRing = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cu = $('cursor'); let tx = 0, ty = 0, rx = 0, ry = 0;
  function ring(){ if (!useRing) return; rx += (tx - rx) * .2; ry += (ty - ry) * .2; cu.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; }
  if (useRing){
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cu.classList.add('on'); });
    document.addEventListener('pointerover', e => cu.classList.toggle('big', !!e.target.closest('a,button,input,.showcase')));
    document.addEventListener('pointerleave', () => cu.classList.remove('on'));
    document.querySelectorAll('.btn').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .22 + 'px,' + (e.clientY - r.top - r.height / 2) * .3 + 'px)'; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    document.querySelectorAll('.showcase').forEach(c => {
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; c.style.transform = 'perspective(900px) rotateY(' + px * 10 + 'deg) rotateX(' + (-py * 10) + 'deg)'; });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  // hero background: floating bubbles and coffee specks (move the mouse, click a bubble to pop it)
  const hero = $('home'), cv = $('bubbles'), cx = cv.getContext('2d');
  const COLS = ['142,202,230','255,204,213','135,195,143','33,158,188'];
  let W, H, mx = -999, my = -999, bub = [], bursts = [], heroVis = true;
  const mkBub = init => { const r = 14 + Math.random() * 46; return { x: Math.random() * W, y: init ? Math.random() * H : H + r, r, ox: 0, oy: 0, vy: -(.25 + Math.random() * .5) * (1 + (60 - r) / 60), ph: Math.random() * 6.28, c: COLS[Math.random() * 4 | 0] }; };
  function size(){
    const d = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    bub = []; for (let k = 0; k < Math.round(W / 45); k++) bub.push(mkBub(true));
    for (let k = 0; k < 45; k++) bub.push({ x: Math.random() * W, y: Math.random() * H, r: 1.5 + Math.random() * 2.5, ox: 0, oy: 0, vy: -(.1 + Math.random() * .25), ph: Math.random() * 6.28, speck: true });
  }
  function draw(){
    cx.clearRect(0, 0, W, H);
    for (const b of bub){
      b.ph += .015;
      const dx = b.x - mx, dy = b.y - my, d = Math.hypot(dx, dy), R = b.r + 120;
      if (d < R && d > 0){ const f = (1 - d / R) * .9; b.ox += dx / d * f; b.oy += dy / d * f; }
      b.ox *= .92; b.oy *= .92;
      b.x += Math.sin(b.ph) * .3 + b.ox; b.y += b.vy + b.oy;
      if (b.y < -b.r - 10){ b.y = H + b.r; b.x = Math.random() * W; }
      if (b.x < -b.r) b.x = W + b.r; if (b.x > W + b.r) b.x = -b.r;
      cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 6.283);
      if (b.speck){ cx.fillStyle = 'rgba(106,70,48,.5)'; cx.fill(); continue; }
      cx.fillStyle = 'rgba(' + b.c + ',.28)'; cx.fill(); cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 1.5; cx.stroke();
      cx.beginPath(); cx.arc(b.x - b.r * .35, b.y - b.r * .35, b.r * .16, 0, 6.283); cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fill();
    }
    bursts = bursts.filter(p => p.life > 0);
    for (const p of bursts){ p.x += p.vx; p.y += p.vy; p.vy += .06; p.life--; cx.beginPath(); cx.arc(p.x, p.y, 3, 0, 6.283); cx.fillStyle = 'rgba(' + p.c + ',' + (p.life / 30) + ')'; cx.fill(); }
  }
  size(); addEventListener('resize', size);
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener('pointerleave', () => { mx = my = -999; });
  hero.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    bub.forEach((b, k) => { if (!b.speck && Math.hypot(b.x - x, b.y - y) < b.r){
      for (let n = 0; n < 12; n++){ const a = n / 12 * 6.283; bursts.push({ x: b.x, y: b.y, vx: Math.cos(a) * 2.5, vy: Math.sin(a) * 2.5 - 1, life: 30, c: b.c }); }
      bub[k] = mkBub(false); } });
  });
  new IntersectionObserver(en => { heroVis = en[0].isIntersecting; }).observe(hero);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
  else (function loop(){ if (heroVis) draw(); marquee(); ring(); requestAnimationFrame(loop); })();

  // mobile menu
  const burger = $('burger'), links = $('links');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', links.classList.toggle('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

  // reviews: show approved reviews, collect new ones by email (no backend needed)
  const rlist = $('rlist'), stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
  if (REVIEWS.length) REVIEWS.forEach(r => {
    const c = document.createElement('article'); c.className = 'rcard';
    const st = document.createElement('div'); st.className = 'stars'; st.textContent = stars(r.stars); st.setAttribute('aria-label', r.stars + ' out of 5 stars');
    const p = document.createElement('p'); p.textContent = '“' + r.text + '”';
    const b = document.createElement('b'); b.textContent = r.name;
    c.append(st, p, b); rlist.appendChild(c);
  });
  else rlist.innerHTML = '<article class="rcard empty"><h3>Be our first review</h3><p>We are brand new, so every review means a lot. Share what you thought of your bar and we may feature it here.</p></article>';
  let rating = 0; const picker = $('picker');
  for (let k = 1; k <= 5; k++){
    const b = document.createElement('button'); b.type = 'button'; b.textContent = '★'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.setAttribute('aria-label', k + (k === 1 ? ' star' : ' stars'));
    b.addEventListener('click', () => { rating = k; paint(); });
    picker.appendChild(b);
  }
  function paint(h){ [...picker.children].forEach((b, i) => { b.classList.toggle('on', i < (h || rating)); b.setAttribute('aria-checked', i + 1 === rating); }); }
  picker.addEventListener('mouseover', e => { const i = [...picker.children].indexOf(e.target.closest('button')); if (i > -1) paint(i + 1); });
  picker.addEventListener('mouseleave', () => paint());
  $('rform').addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('rmsg'), name = $('rname').value.trim(), text = $('rtext').value.trim();
    if (!rating || !text){ msg.className = 'msg err'; msg.textContent = !rating ? 'Please choose a star rating.' : 'Please write a few words about your bar.'; return; }
    const subject = 'Grind&Grace review: ' + rating + ' of 5 stars';
    const body = 'Name: ' + (name || 'Anonymous') + '\nRating: ' + rating + ' of 5\nOkay to feature on website: ' + ($('rok').checked ? 'Yes' : 'No') + '\n\nReview:\n' + text;
    location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    msg.className = 'msg'; msg.textContent = 'Thank you! Your email app should open with your review ready to send. If it does not, email it to ' + CONTACT_EMAIL + '.';
  });

  // scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
})();
