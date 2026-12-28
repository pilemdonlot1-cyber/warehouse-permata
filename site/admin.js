const OWNER = 'pilemdonlot1-cyber';
const REPO = 'warehouse-permata';
const API = 'https://api.github.com';
const TOKEN_KEY = 'wp_admin_token';

let tok = sessionStorage.getItem(TOKEN_KEY) || '';
let sha = null;      // blob sha of produk.json
let produk = [];
let editIdx = null;  // null = tambah baru

const $ = id => document.getElementById(id);
const login = $('login'), panel = $('panel'), dlg = $('dlg');
const statusEl = $('status');

function toast(msg, ms = 2600) {
  statusEl.textContent = msg; statusEl.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => statusEl.hidden = true, ms);
}

const b64 = s => btoa(unescape(encodeURIComponent(s)));
const unb64 = s => decodeURIComponent(escape(atob(s)));

async function gh(path, opts = {}) {
  const r = await fetch(`${API}${path}`, {
    ...opts,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${tok}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
      ...opts.headers
    }
  });
  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    throw new Error(j.message || `GitHub ${r.status}`);
  }
  return r.status === 204 ? null : r.json();
}

async function loadProduk() {
  const j = await gh(`/repos/${OWNER}/${REPO}/contents/site/produk.json?ref=main`);
  sha = j.sha;
  produk = JSON.parse(unb64(j.content.replace(/\n/g, '')));
}

async function commitProduk(msg) {
  const body = JSON.stringify({
    message: msg,
    content: b64(JSON.stringify(produk, null, 2) + '\n'),
    sha,
    branch: 'main'
  });
  const j = await gh(`/repos/${OWNER}/${REPO}/contents/site/produk.json`, {
    method: 'PUT', body
  });
  sha = j.content.sha;
}

async function uploadImage(name, file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  let bin = ''; for (const b of buf) bin += String.fromCharCode(b);
  const path = `site/img/produk/${name}`;
  // cek apakah sudah ada
  let existing = null;
  try { existing = await gh(`/repos/${OWNER}/${REPO}/contents/${path}?ref=main`); } catch {}
  await gh(`/repos/${OWNER}/${REPO}/contents/${path}`, {
    method: 'PUT',
    body: JSON.stringify({
      message: `${existing ? 'Ganti' : 'Tambah'} foto produk ${name}`,
      content: btoa(bin),
      ...(existing ? { sha: existing.sha } : {}),
      branch: 'main'
    })
  });
}

const slug = s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const imgSrc = p => `img/produk/${p.img.includes('.') ? p.img : p.img + '.jpg'}`;

/* ---------- RENDER LIST ---------- */
function renderList() {
  $('admList').innerHTML = produk.map((p, i) => `<article class="adm-row">
    <img src="${imgSrc(p)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
    <div>
      <h3>${esc(p.name)}</h3>
      <span class="meta">${esc(p.cat)} · ${p.price ? 'Rp ' + p.price.toLocaleString('id-ID') + ' ' + esc(p.unit || '') : 'Hubungi Kami'}${p.tt ? ' · TikTok' : ''}</span>
    </div>
    <div class="acts">
      <button data-edit="${i}">Ubah</button>
      <button class="danger" data-del="${i}">Hapus</button>
    </div>
  </article>`).join('');
  $('catList').innerHTML = [...new Set(produk.map(p => p.cat))].map(c => `<option value="${esc(c)}">`).join('');
}
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- DIALOG ---------- */
function openDlg(i = null) {
  editIdx = i;
  const f = $('prodForm');
  f.reset();
  $('dlgTitle').textContent = i === null ? 'Tambah Produk' : 'Ubah Produk';
  if (i !== null) {
    const p = produk[i];
    f.name.value = p.name; f.cat.value = p.cat;
    f.price.value = p.price ?? ''; f.unit.value = p.unit || '';
    f.desc.value = p.desc || '';
    f.tt.value = p.tt || '';
    $('imgHint').textContent = `Foto saat ini: ${imgSrc(p)}`;
  } else {
    $('imgHint').textContent = 'Foto disimpan sebagai img/produk/<nama-produk>.jpg';
  }
  dlg.showModal();
}

$('prodForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  const fd = new FormData(f);
  const priceRaw = String(fd.get('price') || '').replace(/[^\d]/g, '');
  const ttRaw = String(fd.get('tt') || '').trim();
  const tt = ttRaw.match(/(\d{15,})/)?.[1] || ttRaw;
  const id = slug(fd.get('name')) || 'produk-' + Date.now();
  const file = f.img.files[0];

  const item = {
    name: String(fd.get('name')).trim(),
    cat: String(fd.get('cat')).trim(),
    img: editIdx === null ? id : produk[editIdx].img,
    price: priceRaw ? Number(priceRaw) : null,
    unit: String(fd.get('unit') || '').trim(),
    desc: String(fd.get('desc') || '').trim()
  };
  if (tt) item.tt = tt;

  const btn = $('dlgSave'); btn.disabled = true; btn.textContent = 'Menyimpan…';
  try {
    if (file) {
      const ext = file.name.split('.').pop().toLowerCase().replace('jpeg', 'jpg');
      const base = (editIdx === null ? id : produk[editIdx].img.replace(/\.[a-z0-9]+$/i, ''));
      const fname = `${base}.${ext}`;
      await uploadImage(fname, file);
      item.img = fname;
    }
    if (editIdx === null) produk.push(item);
    else produk[editIdx] = item;
    await commitProduk(editIdx === null ? `Tambah produk: ${item.name}` : `Ubah produk: ${item.name}`);
    renderList(); dlg.close();
    toast('Tersimpan. Situs di-deploy ulang otomatis (~1 menit).');
  } catch (err) {
    alert('Gagal menyimpan: ' + err.message);
  } finally {
    btn.disabled = false; btn.textContent = 'Simpan';
  }
});

$('dlgCancel').addEventListener('click', () => dlg.close());
$('addBtn').addEventListener('click', () => openDlg(null));

$('admList').addEventListener('click', async e => {
  const ed = e.target.dataset.edit, del = e.target.dataset.del;
  if (ed !== undefined) return openDlg(+ed);
  if (del !== undefined) {
    const i = +del, p = produk[i];
    if (!confirm(`Hapus produk "${p.name}"?\n\nFoto akan tetap di repo, entri produk dihapus.`)) return;
    try {
      produk.splice(i, 1);
      await commitProduk(`Hapus produk: ${p.name}`);
      renderList(); toast('Produk dihapus.');
    } catch (err) { alert('Gagal menghapus: ' + err.message); await loadProduk(); renderList(); }
  }
});

/* ---------- LOGIN ---------- */
async function enter() {
  try {
    $('loginErr').hidden = true;
    await gh(`/repos/${OWNER}/${REPO}`);
    await loadProduk();
    sessionStorage.setItem(TOKEN_KEY, tok);
    login.hidden = true; panel.hidden = false; $('admOut').hidden = false;
    $('admWho').textContent = 'Terhubung ke GitHub';
    renderList();
  } catch (err) {
    tok = ''; sessionStorage.removeItem(TOKEN_KEY);
    $('loginErr').textContent = 'Gagal masuk: ' + err.message;
    $('loginErr').hidden = false;
  }
}

$('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  tok = $('token').value.trim();
  enter();
});
$('admOut').addEventListener('click', () => {
  tok = ''; sessionStorage.removeItem(TOKEN_KEY);
  panel.hidden = true; $('admOut').hidden = true; login.hidden = false;
  $('admWho').textContent = '';
});
if (tok) enter();
