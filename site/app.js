const WA = '6281273532365';
const rp = n => n ? 'Rp ' + n.toLocaleString('id-ID') : 'Hubungi Kami';

const PRODUK = [
  // AYAM
  { name:'Ayam Parting', cat:'Ayam', img:'ayam-parting-indochicken', price:43000, unit:'/kg', desc:'Potongan ayam parting halal, beku segar, rantai dingin terjaga.' },
  { name:'Ayam Parting AchaPro', cat:'Ayam', img:'ayam-parting-achapro', price:43000, unit:'/kg', desc:'Ayam parting merek AchaPro, kualitas premium halal.' },
  { name:'Ayam Pentung / Paha Bawah', cat:'Ayam', img:'ayam-pentung-paha-bawah', price:43000, unit:'/kg', desc:'Paha bawah ayam beku, cocok untuk olahan goreng & bakar.' },
  { name:'Ayam Dada Fillet', cat:'Ayam', img:'ayam-dada-fillet', price:56000, unit:'/kg', desc:'Fillet dada ayam tanpa tulang, beku, siap olah.' },
  { name:'Ayam Dada Giling', cat:'Ayam', img:'ayam-dada-giling', price:57000, unit:'/kg', desc:'Daging dada ayam giling beku, praktis untuk bakso, nugget, & isian.' },
  { name:'Ayam Paha Fillet', cat:'Ayam', img:'ayam-paha-fillet', price:55000, unit:'/kg', desc:'Fillet paha ayam beku, tekstur juicy.' },
  // SEAFOOD
  { name:'Ikan Lele (7/pack)', cat:'Seafood', img:'ikan-lele-utuh', price:32000, unit:'/pack', desc:'Ikan lele utuh beku, isi 7 ekor per pack.' },
  { name:'Ikan Dori Fillet Grade B', cat:'Seafood', img:'ikan-dori-fillet', price:32000, unit:'/kg', tt:'7722776088643931399', desc:'Dori fillet grade B, beku, cocok untuk fish & chips.' },
  { name:'Udang Kupas', cat:'Seafood', img:'udang-kupas', price:82000, unit:'/kg', desc:'Udang kupas beku, bersih, siap masak.' },
  // BEEF & BUFFALO
  { name:'Beef Knuckle Friboi', cat:'Beef & Buffalo', img:'beef-knuckle-friboi', price:146000, unit:'/kg', tt:'7722829306547703046', desc:'Knuckle beef impor Brasil merek Friboi.' },
  { name:'Beef Neckbone AMG', cat:'Beef & Buffalo', img:'beef-neckbone-amg', price:52000, unit:'/kg', tt:'7722392735218650374', desc:'Tulang leher sapi impor merek AMG, kaya rasa untuk sup.' },
  { name:'Beef Shortribs ECT-A', cat:'Beef & Buffalo', img:'beef-shortribs-ecta', price:112000, unit:'/kg', desc:'Shortribs sapi impor, potongan iga pendek.' },
  { name:'Beef Feet / Tunjang Kilcoy', cat:'Beef & Buffalo', img:'beef-feet-kilcoy', price:null, unit:'', desc:'Kikil/tunjang sapi impor Australia merek Kilcoy.' },
  { name:'Beef Slice Yoshinoya', cat:'Beef & Buffalo', img:'beef-slice-yoshinoya', price:141000, unit:'/kg', desc:'Irisan tipis beef ala Yoshinoya, cocok untuk gyudon & yakiniku.' },
  { name:'Buffalo Blade-65 Amroon', cat:'Beef & Buffalo', img:'buffalo-blade-amroon', price:127000, unit:'/kg', desc:'Daging kerbau impor merek Amroon.' },
  { name:'Buffalo FQ-11 Allana', cat:'Beef & Buffalo', img:'buffalo-fq11-allana', price:129000, unit:'/kg', tt:'7722829306547703046', desc:'Frozen halal meat kerbau impor India merek Allana.' },
  { name:'Beef Fat', cat:'Beef & Buffalo', img:'beef-fat', price:null, unit:'', desc:'Lemak sapi beku untuk kebutuhan industri & masakan.' },
  // FROZEN FOOD
  { name:'Beef Ham Kanzler 250g', cat:'Frozen Food', img:'beef-ham-kanzler', price:38000, unit:'/pack', desc:'Smoked beef ham Kanzler, extra meaty.' },
  { name:'Smoked Arabiki Cocktail Kanzler 250g', cat:'Frozen Food', img:'smoked-arabiki-kanzler', price:31000, unit:'/pack', desc:'Frankfurter cocktail sosis Kanzler, halal.' },
  { name:'Bakso Sapi Polos MDS 1kg', cat:'Frozen Food', img:'bakso-sapi-polos', price:48000, unit:'/pack', tt:'7722422115063876916', desc:'Bakso sapi polos kemasan 1 kg merek MDS.' },
  { name:'Bakso Sapi Urat 1kg', cat:'Frozen Food', img:'bakso-sapi-urat', price:50000, unit:'/pack', tt:'7722398045387721990', desc:'Bakso sapi urat kemasan 1 kg.' },
  { name:'Rolade Ayam 1kg (50 potong)', cat:'Frozen Food', img:'rolade-ayam', price:45000, unit:'/pack', desc:'Rolade ayam isi 50 potong per kemasan 1 kg.' },
  // SAYUR
  { name:'Sweet Corn Kernel 1kg', cat:'Sayur', img:'sweet-corn', price:31000, unit:'/pack', tt:'7722425988998597940', desc:'Jagung manis pipil beku, kemasan 1 kg.' },
  { name:'Mixed Vegetables 1kg', cat:'Sayur', img:'veg-mix', price:31000, unit:'/pack', tt:'7722367811154251060', desc:'Sayur campur beku (wortel, kacang polong, jagung).' },
  { name:'Crinkle Cut Potato', cat:'Sayur', img:'crinkle-cut-potato', price:22000, unit:'/kg', desc:'Kentang potong crinkle beku, siap goreng.' },
];
const TIKTOK = 'https://www.tiktok.com/@warehouse.permata';
const TT = [
  { id:'7722829306547703046', img:'t1', title:'Daging Sapi & Kerbau Siap Potong Rendang', desc:'Daging beku halal siap potong untuk rendang.' },
  { id:'7722776088643931399', img:'t2', title:'Ikan Dori Fillet Grade B', desc:'Ready ikan dori fillet grade B lakban biru.' },
  { id:'7722498753009028360', img:'t3', title:'Sewa Cold Storage', desc:'Kami juga menyediakan space untuk disewakan.' },
  { id:'7722425988998597940', img:'t4', title:'Sweet Corn Kemasan Sekilo', desc:'Jagung pipil manis beku kemasan 1 kg.' },
  { id:'7722422115063876916', img:'t6', title:'Bakso Sapi Polos & Urat', desc:'Bakso sapi polos dan urat kemasan 1 kilo.' },
  { id:'7722398045387721990', img:'t7', title:'Aneka Daging Beku Halal', desc:'Beef, buffalo, chicken, seafood, dan sayur.' },
  { id:'7722392735218650374', img:'t8', title:'Tulangan Sapi Neckbone', desc:'Neckbone halal ready, siap potong pindang.' },
  { id:'7722367811154251060', img:'t9', title:'Sayuran Beku Mix Vegetables', desc:'Sayur beku siap masak.' },
];

/* ---------- NAV ---------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = document.getElementById('burger');
const links = document.querySelector('.nav-links');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link')) {
    links.classList.remove('open'); burger.classList.remove('open');
  }
});

// scroll spy
const navLinks = [...document.querySelectorAll('.nav-link')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['home', 'produk', 'kontak'].forEach(id => spy.observe(document.getElementById(id)));

// reveal on scroll
const rev = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; rev.unobserve(e.target); }
  });
}, { threshold: .12 });
document.querySelectorAll('.section-head,.kontak-info,.contact-form,.vm,.contact-list').forEach(el => {
  el.style.opacity = 0; el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1)';
  rev.observe(el);
});

/* ---------- HERO SLIDER ---------- */
const slides = [...document.querySelectorAll('.slide')];
const names = ['Ayam Paha Fillet', 'Buffalo Allana FQ-11', 'Udang Kupas'];
const slideName = document.getElementById('slideName');
const slideCur = document.getElementById('slideCur');
const counterBar = document.querySelector('.slide-count i');
let cur = 0, timer;
function go(i) {
  slides[cur].classList.remove('active');
  cur = (i + slides.length) % slides.length;
  slides[cur].classList.add('active');
  slideName.textContent = names[cur];
  slideCur.textContent = String(cur + 1).padStart(2, '0');
  counterBar.style.setProperty('--prog', ((cur + 1) / slides.length * 100) + '%');
}
function auto() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 3800); }
auto();
document.querySelector('.hero-stage').addEventListener('click', () => { go(cur + 1); auto(); });
go(0);

/* ---------- PRODUK GRID ---------- */
const grid = document.getElementById('grid');
const filters = document.getElementById('filters');
const cats = ['Semua', ...new Set(PRODUK.map(p => p.cat))];
let activeCat = 'Semua';

filters.innerHTML = cats.map(c => `<button class="filter${c === 'Semua' ? ' active' : ''}" data-cat="${c}" role="tab">${c}</button>`).join('');

function cardHTML(p, i) {
  return `<article class="card" data-i="${PRODUK.indexOf(p)}" style="animation-delay:${Math.min(i * 40, 320)}ms">
    <div class="card-media">
      <span class="card-cat">${p.cat}</span>
      ${p.tt ? `<a class="card-tt" href="${TIKTOK}/video/${p.tt}" target="_blank" rel="noopener" aria-label="Lihat video TikTok ${p.name}">▶ TikTok</a>` : ''}
      <img src="img/produk/${p.img}.jpg" alt="${p.name}" loading="lazy" width="1400" height="1400">
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="card-price">${p.price ? rp(p.price) + ' <small>' + p.unit + '</small>' : 'Hubungi Kami <small>cek harga</small>'}</p>
    </div>
  </article>`;
}
function render() {
  const list = activeCat === 'Semua' ? PRODUK : PRODUK.filter(p => p.cat === activeCat);
  grid.innerHTML = list.map(cardHTML).join('');
}
filters.addEventListener('click', e => {
  const b = e.target.closest('.filter'); if (!b) return;
  activeCat = b.dataset.cat;
  filters.querySelectorAll('.filter').forEach(f => f.classList.toggle('active', f === b));
  render();
});
render();

/* ---------- LIGHTBOX ---------- */
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
grid.addEventListener('click', e => {
  if (e.target.closest('.card-tt')) return;
  const card = e.target.closest('.card'); if (!card) return;
  const p = PRODUK[+card.dataset.i];
  lbImg.src = `img/produk/${p.img}.jpg`; lbImg.alt = p.name;
  document.getElementById('lbCat').textContent = p.cat;
  document.getElementById('lbName').textContent = p.name;
  document.getElementById('lbPrice').textContent = p.price ? `${rp(p.price)} ${p.unit}` : 'Harga: Hubungi Kami';
  document.getElementById('lbDesc').textContent = p.desc;
  document.getElementById('lbWa').href = `https://wa.me/${WA}?text=${encodeURIComponent('Halo Warehouse Permata, saya ingin bertanya tentang ' + p.name)}`;
  const lbTt = document.getElementById('lbTt');
  lbTt.href = `${TIKTOK}/video/${p.tt}`; lbTt.hidden = !p.tt;
  lb.classList.add('open'); document.body.style.overflow = 'hidden';
});
const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
document.getElementById('lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

/* ---------- FORM -> WHATSAPP ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (!f.reportValidity()) return;
  const msg = `Halo Warehouse Permata,%0A%0ANama: ${encodeURIComponent(f.nama.value)}%0AWA: ${encodeURIComponent(f.wa.value)}%0A%0A${encodeURIComponent(f.pesan.value)}`;
  open(`https://wa.me/${WA}?text=${msg}`, '_blank', 'noopener');
});
document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- TIKTOK GRID ---------- */
const ttGrid = document.getElementById('ttGrid');
ttGrid.innerHTML = TT.map((t, i) => `<article class="tt-card" data-i="${i}" style="animation-delay:${Math.min(i * 50, 350)}ms">
  <img src="img/tiktok/${t.img}.jpg" alt="${t.title}" loading="lazy" width="540" height="960">
  <span class="tt-play">▶</span>
  <div class="tt-cap"><h3>${t.title}</h3><span>@warehouse.permata</span></div>
</article>`).join('');

const ttModal = document.getElementById('ttModal');
const ttPlayer = document.getElementById('ttPlayer');
function openTT(i) {
  const t = TT[i];
  ttPlayer.innerHTML = `<iframe src="https://www.tiktok.com/player/v1/${t.id}?autoplay=1&muted=1&music_info=0&description=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="${t.title}"></iframe>`;
  document.getElementById('ttTitle').textContent = t.title;
  document.getElementById('ttDesc').textContent = t.desc;
  document.getElementById('ttOpen').href = `${TIKTOK}/video/${t.id}`;
  ttModal.classList.add('open'); document.body.style.overflow = 'hidden';
}
function closeTT() {
  ttModal.classList.remove('open'); ttPlayer.innerHTML = ''; document.body.style.overflow = '';
}
ttGrid.addEventListener('click', e => {
  const c = e.target.closest('.tt-card'); if (c) openTT(+c.dataset.i);
});
document.getElementById('ttClose').addEventListener('click', closeTT);
ttModal.addEventListener('click', e => { if (e.target === ttModal) closeTT(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { closeTT(); } });
