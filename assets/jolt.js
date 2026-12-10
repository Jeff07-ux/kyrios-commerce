/* Kyrios shared layout, data, cart and wishlist. Plain script so pages work from file:// */
(function () {
  const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

  const PRODUCTS = [
    { id: 1, name: 'Carabiner Set', price: 12, cat: 'Accessories', imgs: ['1609587312208-cea54be969e7'], desc: 'Set of three aluminium carabiners with a wire gate. Light enough for keys, strong enough for gear loops on your pack.', sizes: ['One Size'] },
    { id: 2, name: 'Jaq Bag', price: 32, cat: 'Bags', imgs: ['1622560480605-d83c853bc5c3', '1553062407-98eeb64c6a62', '1544816155-12df9643f363'], desc: 'Drawstring day bag in water-repellent canvas. One main compartment, an inner zip pocket and a padded base.', sizes: ['One Size'] },
    { id: 3, name: 'Nanga Sandal', price: 89, cat: 'Footwear', limited: true, imgs: ['1542291026-7eec264c27ff', '1552346154-21d32810aba3', '1511556532299-8f662fc26c06'], desc: 'Insulated camp shoe with a quilted down-fill upper and a grippy rubber sole. Slip on at the tent, wear it into town.', sizes: ['40', '41', '42', '43', '44'] },
    { id: 4, name: 'Ponca Thermos', price: 13, cat: 'Accessories', imgs: ['1602143407151-7111542de6e8', '1514228742587-6b1558fcca3d'], desc: 'Double-wall stainless tumbler. Keeps coffee hot for 6 hours and water cold for 12.', sizes: ['350 ml', '500 ml'] },
    { id: 5, name: 'Kamenoko Liner', price: 120, cat: 'Jackets', imgs: ['1551028719-00167b16eac5', '1544923246-77307dd654cb', '1591047139829-d91aecb6caea'], desc: 'Insulated liner vest with a quilted body and snap front. Wear it alone or layer it under a shell.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], soldOut: ['XL'] },
    { id: 6, name: 'P.S. Cap', price: 49, cat: 'Headwear', limited: true, imgs: ['1588850561407-ed78c282e89b', '1622445275576-721325763afe'], desc: 'Five-panel cap in printed nylon with a mesh back and an adjustable strap.', sizes: ['One Size'] },
    { id: 7, name: 'Pile Fleece Half-Zip', price: 139, cat: 'Jackets', imgs: ['1591047139829-d91aecb6caea', '1551028719-00167b16eac5'], desc: 'Half-zip fleece pullover in recycled polyester. Brushed inside, chest pocket, elastic cuffs.', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 8, name: 'Beanie', price: 29, cat: 'Headwear', imgs: ['1576871337632-b9aef4c17ab9'], desc: 'Ribbed wool-blend beanie with a fold-up cuff and a woven label.', sizes: ['One Size'] },
    { id: 9, name: 'Field Graphic Tee', price: 45, cat: 'T-shirts', imgs: ['1576566588028-4147f3842f27', '1581655353564-df123a1eb820'], desc: 'Heavyweight cotton tee with a front graphic print. Boxy fit, dropped shoulders.', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 10, name: 'Basic Tee', price: 25, cat: 'T-shirts', imgs: ['1521572163474-6864f9cf17ab', '1581655353564-df123a1eb820'], desc: 'Everyday crew-neck tee in soft combed cotton. Regular fit.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], soldOut: ['XXL'] },
    { id: 11, name: 'Trail Pants', price: 95, cat: 'Bottoms', imgs: ['1624378439575-d8705ad7ae80'], desc: 'Stretch ripstop pants with a gusseted crotch and zip hand pockets. Made to move on rock and trail.', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 12, name: 'Denim Pack', price: 110, cat: 'Bottoms', imgs: ['1604176354204-9268737828e4'], desc: 'Straight-leg jeans in rigid 13 oz denim. Five pockets, button fly.', sizes: ['28', '30', '32', '34', '36'] },
    { id: 13, name: 'Sacoche Bag', price: 75, cat: 'Bags', imgs: ['1548036328-c9fa89d128fa'], desc: 'Compact shoulder bag with a quilted face and a chain strap. Fits a phone, wallet and keys.', sizes: ['One Size'] },
    { id: 14, name: 'Shade Glasses', price: 60, cat: 'Accessories', imgs: ['1473496169904-658ba7c44d8a'], desc: 'Polarised sunglasses with UV400 lenses and a lightweight acetate frame.', sizes: ['One Size'] },
    { id: 15, name: 'Denim Trucker', price: 150, cat: 'Jackets', imgs: ['1544923246-77307dd654cb', '1591047139829-d91aecb6caea'], desc: 'Trucker jacket with a sherpa collar and lining. Chest flap pockets, button front.', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 16, name: 'Jogger Pants', price: 70, cat: 'Bottoms', imgs: ['1594633312681-425c7b97ccd1'], desc: 'Loose jogger in brushed cotton fleece with an elastic waist and cuffed hems.', sizes: ['S', 'M', 'L', 'XL'] },
  ];

  const CATEGORIES = ['Jackets', 'T-shirts', 'Bottoms', 'Footwear', 'Headwear', 'Bags', 'Accessories'];

  const POSTS = [
    { id: 1, title: 'Layering for a day in deep snow', cat: 'Guides', date: '2 Dec 2026', read: '6 min', img: '1551698618-1dfe5d97d256', excerpt: 'Base, mid and shell: how to stay dry on the climb and warm on the lift without carrying a second bag.' },
    { id: 2, title: 'Inside our new Shibuya store', cat: 'Stores', date: '18 Nov 2026', read: '4 min', img: '1441986300917-64674bd600d8', excerpt: 'Two floors, a repair counter and the full winter range. Here is what to expect when you visit.' },
    { id: 3, title: 'How to care for a down liner', cat: 'Care', date: '4 Nov 2026', read: '5 min', img: '1551028719-00167b16eac5', excerpt: 'Wash less, dry slowly, store loose. Three rules that keep insulation lofty for years.' },
    { id: 4, title: 'Five pieces for a city-to-trail week', cat: 'Style', date: '21 Oct 2026', read: '3 min', img: '1544923246-77307dd654cb', excerpt: 'One jacket, one pant, two tees and a cap. Packing light without looking like it.' },
    { id: 5, title: 'Why we rebuilt our rail displays', cat: 'Stores', date: '9 Oct 2026', read: '4 min', img: '1578932750294-f5075e85f44a', excerpt: 'Fewer pieces per rail, more room to try on. Notes from the fit-out team.' },
    { id: 6, title: 'Choosing the right camp shoe', cat: 'Guides', date: '27 Sep 2026', read: '5 min', img: '1552346154-21d32810aba3', excerpt: 'Insulated, packable or grippy: match the shoe to where you will spend the evening.' },
  ];

  /* ---------- storage ---------- */
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  const cart = {
    items: () => read('jolt-cart', []),
    save(items) { write('jolt-cart', items); updateCount(); },
    add(id, size, qty = 1) {
      const p = byId(id); size = size || p.sizes[0];
      const items = cart.items();
      const hit = items.find((i) => i.id === id && i.size === size);
      hit ? (hit.qty += qty) : items.push({ id, size, qty });
      cart.save(items); toast(`${p.name} added to cart`);
    },
    count: () => cart.items().reduce((n, i) => n + i.qty, 0),
  };
  const favs = {
    all: () => read('jolt-favs', [1, 6]),
    has: (id) => favs.all().includes(id),
    toggle(id) { const f = favs.all(); write('jolt-favs', f.includes(id) ? f.filter((x) => x !== id) : [...f, id]); return favs.has(id); },
  };

  const byId = (id) => PRODUCTS.find((p) => p.id === Number(id));
  const money = (n) => `$${n.toFixed(2)}`;
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- icons ---------- */
  const I = {
    search: '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    bag: '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    heart: '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    chev: '<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    star: '<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>',
    back: '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
  };

  /* ---------- header / footer ---------- */
  function header(overlay) {
    const page = document.body.dataset.page;
    const link = (href, label, key) =>
      `<li><a href="${href}" class="${page === key ? 'font-semibold' : 'opacity-90 hover:opacity-100'}">${label}</a></li>`;
    const tone = overlay ? 'text-white' : 'text-ink';
    return `
      <nav class="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 lg:px-10 ${tone}">
        <div class="flex items-center gap-12">
          <a href="index.html" class="text-2xl font-bold tracking-tight">Kyrios</a>
          <ul class="hidden items-center gap-6 text-[14px] md:flex">
            <li class="group relative">
              <a href="shop.html" class="flex items-center gap-1 ${page === 'shop' ? 'font-semibold' : 'opacity-90 hover:opacity-100'}">Categories ${I.chev}</a>
              <div class="invisible absolute left-0 top-full z-40 translate-y-2 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:visible group-hover:translate-y-0 group-focus-within:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul class="w-48 rounded-xl bg-white p-2 text-ink shadow-lg ring-1 ring-black/5">
                  ${CATEGORIES.map((c) => `<li><a href="shop.html?cat=${encodeURIComponent(c)}" class="block rounded-lg px-3 py-2 hover:bg-card">${c}</a></li>`).join('')}
                </ul>
              </div>
            </li>
            ${link('collections.html', 'Collections', 'collections')}
            ${link('shop.html', 'Store', 'store')}
            ${link('blog.html', 'Blog', 'blog')}
            ${link('stores.html', 'Find Store', 'stores')}
          </ul>
        </div>
        <div class="flex items-center gap-6 text-[14px]">
          <a href="shop.html?focus=search" class="hidden items-center gap-1.5 sm:flex">${I.search}Search</a>
          <a href="cart.html" data-cart-link class="flex items-center gap-1.5 will-change-transform ${page === 'cart' ? 'font-semibold' : ''}"><span data-cart-icon>${I.bag}</span>Cart (<span data-cart-count>0</span>)</a>
          <button type="button" class="md:hidden" aria-label="Open menu" aria-expanded="false" data-menu-btn>${I.menu}</button>
        </div>
        <div class="absolute inset-x-4 top-full hidden rounded-xl bg-white p-4 text-ink shadow-lg ring-1 ring-black/5 md:hidden" data-menu>
          <ul class="grid gap-1 text-[15px]">
            ${[['shop.html', 'Categories'], ['collections.html', 'Collections'], ['shop.html', 'Store'], ['blog.html', 'Blog'], ['stores.html', 'Find Store']]
              .map(([h, l]) => `<li><a href="${h}" class="block rounded-lg px-3 py-2 hover:bg-card">${l}</a></li>`).join('')}
          </ul>
        </div>
      </nav>`;
  }

  const announce = `
    <div class="flex items-center justify-center gap-2 bg-white px-4 py-2 text-[12px] text-ink">
      <p>New season is here: 10% off every product. Shop now!</p>
      <span data-countdown="1248" class="rounded-full bg-ink px-2 py-0.5 text-[11px] font-medium tabular-nums text-white">20:48</span>
    </div>`;

  const newsletter = `
    <section class="relative isolate overflow-hidden">
      <img src="${IMG('1551698618-1dfe5d97d256', 2000)}&crop=bottom" alt="" class="absolute inset-0 -z-10 h-full w-full object-cover grayscale" />
      <div class="absolute inset-0 -z-10 bg-black/65"></div>
      <div class="mx-auto flex max-w-[1440px] flex-col items-center px-6 py-16 text-center text-white">
        <h2 class="text-3xl font-medium tracking-tight sm:text-[40px]">Sign Up to Our Newsletter</h2>
        <p class="mt-3 text-[14px] text-white/85">Get new drops, gear guides and members-only offers straight to your inbox.</p>
        <form data-newsletter class="mt-8 flex w-full max-w-[460px] flex-col gap-3 sm:flex-row">
          <label for="nl-email" class="sr-only">Your email</label>
          <input id="nl-email" type="email" required placeholder="Your Email" class="h-11 flex-1 rounded-full border border-white/50 bg-white/10 px-5 text-[13px] text-white placeholder-white/70 outline-none focus:border-white focus-visible:ring-2 focus-visible:ring-white/60" />
          <button type="submit" class="h-11 rounded-full bg-white px-10 text-[14px] font-medium text-ink btn-sweep">Submit</button>
        </form>
        <p class="mt-3 h-5 text-[13px] text-white/85" aria-live="polite" data-newsletter-msg></p>
      </div>
    </section>`;

  const footerCol = (title, items) => `
    <div>
      <h3 class="text-[14px] font-medium">${title}</h3>
      <ul class="mt-4 space-y-2.5 text-[13px] text-white/60">
        ${items.map(([l, h]) => `<li><a href="${h}" class="hover:text-white">${l}</a></li>`).join('')}
      </ul>
    </div>`;

  const footer = `
    <footer class="bg-ink text-white">
      <div class="mx-auto max-w-[1440px] px-6 pt-14 lg:px-10">
        <div class="grid gap-10 md:grid-cols-[1.4fr_0.7fr_0.9fr_1fr_auto]">
          <div>
            <a href="index.html" class="text-4xl font-bold tracking-tight">Kyrios</a>
            <p class="mt-4 max-w-[260px] text-[13px] leading-relaxed text-white/85">Experience the Great Outdoors in style with Kyrios. Shop now and gear up for your next adventure.</p>
          </div>
          ${footerCol('Categories', [['Jackets', 'shop.html?cat=Jackets'], ['Shirts', 'shop.html?cat=T-shirts'], ['Knit', 'shop.html?cat=Headwear'], ['T-shirts', 'shop.html?cat=T-shirts'], ['Bottoms', 'shop.html?cat=Bottoms'], ['Accessories', 'shop.html?cat=Accessories']])}
          ${footerCol('Customer Care', [['FAQ', 'stores.html#faq'], ['Shipping', 'stores.html#faq'], ['Order Status', 'cart.html'], ['Return &amp; Exchange', 'stores.html#faq']])}
          ${footerCol('Company', [['Privacy', '#'], ['Guides', 'blog.html'], ['Terms &amp; Conditions', '#']])}
          <div class="flex items-start gap-5">
            <a href="#" aria-label="Facebook"><svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h18v18h-6v-7h2.5l.5-3H15V9.5c0-.9.4-1.5 1.6-1.5H18V5.3c-.4-.1-1.4-.2-2.5-.2C13.2 5.1 12 6.5 12 8.8V11H9.5v3H12v7H3V3Z"/></svg></a>
            <a href="#" aria-label="Instagram"><svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
            <a href="#" aria-label="YouTube"><svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.4-3.8.4-3.8s0-2.6-.4-3.8ZM10 15V9l5.2 3L10 15Z"/></svg></a>
            <a href="#" aria-label="X"><svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg></a>
          </div>
        </div>
        <div class="mt-10 flex flex-wrap justify-end gap-x-10 gap-y-2 text-[13px]">
          <span>Call Us On +12 332476</span>
          <span>USD $ | English</span>
        </div>
        <p class="py-6 text-center text-[12px] text-white/85">© 2023 Kyrios Studio, Inc - All Rights Reserved</p>
      </div>
    </footer>`;

  /* ---------- product card (home design) ---------- */
  function card(p) {
    return `
      <article class="group relative" data-card="${p.id}">
        <div class="relative aspect-[4/5] overflow-hidden rounded-xl bg-card">
          <a href="product.html?id=${p.id}" aria-label="${p.name}" data-pdp>
            <img src="${IMG(p.imgs[0], 700)}" alt="${p.name}" loading="lazy" data-card-img class="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
          </a>
          ${p.limited ? '<span class="pointer-events-none absolute left-3 top-3 rounded bg-black/25 px-2 py-0.5 text-[11px] text-white backdrop-blur">Limited</span>' : ''}
          <button type="button" data-fav="${p.id}" class="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white" aria-label="Save ${p.name}" aria-pressed="${favs.has(p.id)}">${I.heart}</button>
          <button type="button" data-add="${p.id}" class="quick-add absolute inset-x-3 bottom-3 hidden h-11 items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-medium text-white md:flex" aria-label="Add ${p.name} to cart">${I.bag}<span data-add-label>Add to Cart</span></button>
        </div>
        <div class="mt-3 flex items-start justify-between gap-3">
          <a href="product.html?id=${p.id}" data-pdp>
            <h3 class="text-[14px]">${p.name}</h3>
            <p class="text-[15px] font-semibold">${money(p.price)}</p>
          </a>
          <button type="button" data-add="${p.id}" class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/70 transition-colors duration-300 hover:bg-ink hover:text-white" aria-label="Add ${p.name} to cart">${I.bag}</button>
        </div>
      </article>`;
  }

  /* ---------- motion ---------- */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22,1,.36,1)';

  // fly a copy of the product image into the header cart, then bump the count
  function fly(img) {
    const icon = document.querySelector('[data-cart-icon]');
    if (RM || !img || !icon) return bump();
    const a = img.getBoundingClientRect();
    let b = icon.getBoundingClientRect();
    // header scrolled away: land on the toast instead
    if (b.bottom < 0) b = { left: innerWidth / 2 - 12, top: innerHeight - 52, width: 24, height: 24 };
    const ghost = img.cloneNode();
    ghost.removeAttribute('data-card-img');
    Object.assign(ghost.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px',
      objectFit: 'cover', borderRadius: '12px', zIndex: 60, pointerEvents: 'none', margin: 0, transform: 'none', viewTransitionName: 'none' });
    document.body.appendChild(ghost);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const s = 24 / a.width;
    ghost.animate([
      { transform: 'translate(0,0) scale(1)', borderRadius: '12px', opacity: 1 },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 60}px) scale(.55) rotate(-6deg)`, borderRadius: '40px', opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(${s})`, borderRadius: '999px', opacity: 0.2 },
    ], { duration: 900, easing: EASE }).onfinish = () => { ghost.remove(); bump(); };
  }
  function bump() {
    document.querySelectorAll('[data-cart-link]').forEach((el) =>
      !RM && el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }], { duration: 520, easing: EASE }));
  }
  // morph button label to a confirmation
  function confirmBtn(btn) {
    const label = btn.querySelector('[data-add-label]');
    if (!label) return;
    const old = label.dataset.old || label.textContent;
    label.dataset.old = old;
    btn.classList.add('is-added');
    label.textContent = 'Added to Cart';
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { label.textContent = old; btn.classList.remove('is-added'); }, 1600);
  }
  function addToCart(id, size, btn, img) {
    cart.add(id, size);
    confirmBtn(btn);
    fly(img);
  }

  function heartPop(btn, on) {
    if (RM) return;
    const svg = btn.querySelector('svg');
    svg.animate(on
      ? [{ transform: 'scale(1)' }, { transform: 'scale(.6)' }, { transform: 'scale(1.45)' }, { transform: 'scale(1)' }]
      : [{ transform: 'scale(1)' }, { transform: 'scale(.75)' }, { transform: 'scale(1)' }], { duration: 560, easing: EASE });
    if (!on) return;
    const ring = document.createElement('span');
    ring.className = 'heart-ring';
    btn.appendChild(ring);
    ring.animate([{ transform: 'scale(.4)', opacity: 0.9 }, { transform: 'scale(1.9)', opacity: 0 }], { duration: 600, easing: 'ease-out' }).onfinish = () => ring.remove();
  }

  // split a headline into masked words for the page-load reveal
  function split(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map((w, i) =>
      `<span class="word-mask" aria-hidden="true"><span class="word" style="--i:${i}">${w}</span></span>`).join(' ');
  }

  function countUp(el) {
    const end = Number(el.dataset.count), suffix = el.dataset.suffix || '';
    if (RM) { el.textContent = end + suffix; return; }
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(end * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initMotion() {
    document.querySelectorAll('[data-split]').forEach(split);
    requestAnimationFrame(() => document.documentElement.classList.add('is-loaded'));

    // scroll reveal: rect check (IntersectionObserver ignores elements hidden by their own clip-path)
    const pending = () => [...document.querySelectorAll('[data-clip]:not(.is-in), [data-count]:not([data-counted])')];
    const check = () => pending().forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight * 0.88 || r.bottom < 0) return;
      if (el.dataset.count) { el.dataset.counted = '1'; countUp(el); } else el.classList.add('is-in');
    });
    let raf = 0;
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; check(); }); }, { passive: true });
    addEventListener('resize', check);
    setTimeout(check, 60);
    window.JOLT.watch = check;

    // hero parallax
    const px = document.querySelector('[data-parallax]');
    if (px && !RM) {
      let ticking = false;
      addEventListener('scroll', () => {
        if (ticking) return; ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(scrollY, innerHeight);
          px.style.transform = `translate3d(0, ${y * 0.3}px, 0) scale(1.08)`;
          ticking = false;
        });
      }, { passive: true });
    }

    // shared-element transition: product image morphs into the product page gallery
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-pdp]');
      if (!a) return;
      const img = a.closest('[data-card]')?.querySelector('[data-card-img]');
      if (img) img.style.viewTransitionName = 'product-hero';
    });
    addEventListener('pageshow', () => document.querySelectorAll('[data-card-img]').forEach((i) => (i.style.viewTransitionName = '')));
  }

  /* ---------- behaviour ---------- */
  function updateCount() {
    document.querySelectorAll('[data-cart-count]').forEach((el) => (el.textContent = cart.count()));
  }

  let toastTimer;
  function toast(msg) {
    let t = $('#jolt-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'jolt-toast';
      t.setAttribute('role', 'status');
      t.className = 'toast fixed bottom-6 left-1/2 z-50 flex items-center rounded-full bg-ink py-2 pl-5 pr-2 text-[13px] text-white shadow-2xl';
      document.body.appendChild(t);
    }
    t.innerHTML = `${msg} <a href="cart.html" class="ml-4 rounded-full bg-white px-4 py-1.5 font-medium text-ink">View cart</a>`;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2800);
  }

  function tick(el, start) {
    let secs = start;
    const fmt = (s) => {
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
      const p = (n) => String(n).padStart(2, '0');
      return h ? `${p(h)}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`;
    };
    el.textContent = fmt(secs);
    setInterval(() => { secs = Math.max(0, secs - 1); el.textContent = fmt(secs); }, 1000);
  }

  function init() {
    const ann = $('[data-announce]');
    if (ann) ann.outerHTML = announce;
    const setBar = () => { const bar = document.querySelector('[data-countdown]')?.closest('div'); if (bar) document.documentElement.style.setProperty('--announce-h', bar.offsetHeight + 'px'); };
    setBar(); const bar0 = document.querySelector('[data-countdown]')?.closest('div'); if (bar0) new ResizeObserver(setBar).observe(bar0);
    document.querySelectorAll('[data-header]').forEach((el) => (el.outerHTML = header(el.dataset.header === 'overlay')));
    const nl = $('[data-newsletter-slot]');
    if (nl) nl.outerHTML = newsletter;
    const ft = $('[data-footer]');
    if (ft) ft.outerHTML = footer;

    document.querySelectorAll('[data-countdown]').forEach((el) => tick(el, Number(el.dataset.countdown)));
    updateCount();

    document.addEventListener('click', (e) => {
      const fav = e.target.closest('[data-fav]');
      if (fav) { const on = favs.toggle(Number(fav.dataset.fav)); fav.setAttribute('aria-pressed', on); heartPop(fav, on); return; }
      const add = e.target.closest('[data-add]');
      if (add) {
        const img = add.closest('[data-card]')?.querySelector('[data-card-img]');
        addToCart(Number(add.dataset.add), null, add, img);
        return;
      }
      const mb = e.target.closest('[data-menu-btn]');
      if (mb) {
        const m = $('[data-menu]');
        const open = m.classList.toggle('hidden') === false;
        mb.setAttribute('aria-expanded', open);
        if (open && !RM) m.animate([{ opacity: 0, transform: 'translateY(-8px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE });
      }
    });

    document.addEventListener('submit', (e) => {
      if (!e.target.matches('[data-newsletter]')) return;
      e.preventDefault();
      $('[data-newsletter-msg]').textContent = 'Subscribed. Check your inbox to confirm.';
      e.target.reset();
    });

    initMotion();
  }

  window.JOLT = { IMG, PRODUCTS, CATEGORIES, POSTS, cart, favs, byId, money, card, toast, tick, I, init, addToCart, RM, EASE };
  document.addEventListener('DOMContentLoaded', init);
})();
