// SHAMMAAS HONEY admin panel. Opened from the "Admin" button in the store header.
window.ANAdmin = (function () {
const AN = window.AN, esc = AN.esc;
const CSS = `
#adm{--bg:light-dark(#f7f5ef,#0a1411);--ink:light-dark(#10201a,#edf3ee);--mute:light-dark(#5a6b62,#a3b5aa);--card:light-dark(#ffffff,#11201a);--tile:light-dark(#f2ede1,#162a22);--line:light-dark(#e5dece,#23382f);--em:light-dark(#0c4636,#0b2e25);--emink:#f5ecd6;--gold:#f2a516;--goldink:#231500;--red:light-dark(#b42318,#ff8a80);
position:fixed;inset:0;z-index:100;background:var(--bg);color:var(--ink);overflow:auto;font:16px/1.5 Figtree,system-ui,sans-serif}
#adm[hidden]{display:none}
#adm *{box-sizing:border-box;min-width:0}
#adm h1,#adm h2,#adm h3{font-family:"El Messiri",Georgia,serif;line-height:1.1;margin:0}
#adm button{font:inherit;color:inherit;cursor:pointer}
#adm .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:12px;border:0;font-weight:700;background:var(--gold);color:var(--goldink);text-decoration:none;white-space:nowrap}
#adm .btn.em{background:var(--em);color:var(--emink)}#adm .btn.ghost{background:var(--tile);color:var(--ink)}#adm .btn.red{background:transparent;color:var(--red);border:1px solid currentColor}
#adm .btn.sm{min-height:36px;padding:0 12px;font-size:14px;border-radius:10px}#adm .btn:disabled{opacity:.6;cursor:wait}
#adm input[type=text],#adm input[type=email],#adm input[type=password],#adm input[type=number],#adm input[type=search],#adm textarea,#adm select{font:16px Figtree,sans-serif;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;width:100%;min-height:44px}
#adm label{display:grid;gap:4px;font-weight:600;font-size:14px}
#adm label.ck{display:flex;align-items:center;gap:10px;font-weight:500;font-size:15px;min-height:44px}#adm .ck input{width:20px;height:20px}
#adm .login{min-height:100%;display:grid;place-items:center;padding:24px 16px;background:var(--em)}
#adm .lbox{background:var(--card);border-radius:24px;padding:32px;width:min(420px,100%);display:grid;gap:14px;border-top:6px solid var(--gold)}
#adm .lbox h1{font-size:34px}
#adm .mode{font-size:14px;border-radius:12px;padding:10px 12px;background:var(--tile)}
#adm .err{background:#fde8e8;color:#8a1c1c;border-radius:12px;padding:10px 12px;font-size:15px}
#adm .lnk{background:none;border:0;color:var(--mute);text-decoration:underline;font-size:14px;min-height:40px}
#adm .app{display:grid;grid-template-columns:240px minmax(0,1fr);min-height:100%}
#adm aside{background:var(--em);color:var(--emink);padding:20px 14px;display:flex;flex-direction:column;gap:4px;position:sticky;top:0;height:100vh}
#adm .brand{padding:4px 8px 18px;font:700 22px "El Messiri",serif}#adm .brand small{display:block;font:500 13px Figtree;color:var(--gold)}
#adm .tab{display:flex;justify-content:space-between;align-items:center;background:none;border:0;color:var(--emink);text-align:start;padding:11px 12px;border-radius:12px;font-weight:600;min-height:44px}
#adm .tab:hover{background:#ffffff14}#adm .tab[aria-current=true]{background:var(--gold);color:var(--goldink)}
#adm .tab i{font-style:normal;font-size:12px;background:#ffffff22;border-radius:10px;padding:1px 8px}
#adm .sf{margin-top:auto;display:grid;gap:8px;font-size:13px;padding:8px;overflow-wrap:anywhere}
#adm main{padding:24px clamp(16px,3vw,40px) 60px}
#adm .top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:20px}
#adm .top h2{font-size:clamp(28px,3vw,38px)}
#adm .bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}#adm .bar input,#adm .bar select{width:auto;min-width:160px}
#adm .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(11em,1fr));gap:14px;margin-bottom:22px}
#adm .stat{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px}
#adm .stat b{display:block;font:700 clamp(26px,3vw,34px)/1.1 Figtree;white-space:nowrap}#adm .stat span{color:var(--mute);font-size:14px}
#adm .panel{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;margin-bottom:20px}
#adm .panel h3{font-size:22px;margin-bottom:12px}
#adm .two{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:20px}
#adm .scroll{overflow-x:auto}
#adm table{width:100%;border-collapse:collapse;font-size:15px}
#adm th{text-align:start;font-size:13px;color:var(--mute);font-weight:600;padding:8px 10px;border-bottom:1px solid var(--line);white-space:nowrap}
#adm td{padding:10px;border-bottom:1px solid var(--line);vertical-align:middle}
#adm td.n{text-align:end;white-space:nowrap;font-variant-numeric:tabular-nums}
#adm .th{width:56px;height:56px;border-radius:12px;object-fit:cover;background:var(--tile);display:block}
#adm .pname b{display:block}#adm .pname small{color:var(--mute);font-family:"El Messiri",serif;font-size:15px}
#adm .pill{display:inline-block;font-size:13px;font-weight:700;border-radius:999px;padding:3px 10px;border:0;white-space:nowrap}
#adm .pill.on{background:#d9f2e6;color:#0b5a3e}#adm .pill.off{background:#eee;color:#555}#adm .pill.wait{background:#fff1cc;color:#7a5200}
#adm .acts{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap}
#adm .empty{text-align:center;padding:36px 16px;color:var(--mute)}
#adm .rvs{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
#adm .rv{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;display:grid;gap:6px}
#adm .rv p{margin:0}#adm .stars{color:#c98200;letter-spacing:1px}#adm .meta{font-size:13px;color:var(--mute)}
#adm .vg{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
#adm .vd{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden}
#adm .vd .fr{aspect-ratio:16/9;background:#000}#adm .vd iframe,#adm .vd video{width:100%;height:100%;border:0;display:block}
#adm .vd .b{padding:12px 14px;display:flex;justify-content:space-between;gap:10px;align-items:center}
#adm .fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}#adm .fgrid .full{grid-column:1/-1}
#adm .mov{position:fixed;inset:0;background:#000a;z-index:110;display:none;align-items:center;justify-content:center;padding:12px}#adm .mov.on{display:flex}
#adm .mdl{background:var(--card);border-radius:22px;width:min(760px,100%);max-height:calc(100dvh - 24px);overflow:auto;padding:24px;position:relative}
#adm .mdl h3{font-size:28px;margin-bottom:16px;padding-right:50px}
#adm .x{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;background:var(--tile);font-size:22px}
#adm .imgbox{display:grid;grid-template-columns:140px minmax(0,1fr);gap:14px;align-items:start}
#adm .imgbox .pv{width:140px;height:140px;border-radius:16px;object-fit:cover;background:var(--tile);border:1px dashed var(--line)}
#adm .foot{display:flex;gap:10px;justify-content:flex-end;margin-top:18px;flex-wrap:wrap}
#adm .atoast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,160%);background:var(--em);color:var(--emink);padding:12px 20px;border-radius:999px;z-index:120;transition:transform .3s;font-weight:600;max-width:calc(100vw - 32px)}
#adm .atoast.on{transform:translate(-50%,0)}
#adm .note{font-size:13px;color:var(--mute)}
#adm .pill.bad{background:#fde8e8;color:#8a1c1c}
#adm .gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;margin:8px 0}
#adm .gi{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--tile);border:1px solid var(--line)}
#adm .gi img{width:100%;height:100%;object-fit:cover;display:block}
#adm .gi .gx{position:absolute;top:4px;right:4px;width:30px;height:30px;border-radius:50%;border:0;background:#000b;color:#fff;font-size:18px;line-height:1;display:grid;place-items:center;padding:0}
#adm .gi .main{position:absolute;left:4px;bottom:4px;background:var(--gold);color:var(--goldink);font-size:11px;font-weight:700;border-radius:999px;padding:1px 8px}
#adm .upl{position:relative;overflow:hidden;cursor:pointer}#adm .upl input{position:absolute;inset:0;opacity:0;cursor:pointer}
#adm .back{margin-inline-end:4px}
#adm .cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
#adm .cc{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
#adm .cc .im{aspect-ratio:4/3;background:var(--tile)}#adm .cc .im img{width:100%;height:100%;object-fit:cover;display:block}
#adm .cc .b{padding:12px 14px;display:grid;gap:8px}#adm .cc b{font-size:18px}
#adm .proof{display:block;max-width:100%;max-height:420px;border-radius:14px;border:1px solid var(--line);background:var(--tile);margin:0 auto}
#adm .sec{border-top:1px solid var(--line);margin-top:18px;padding-top:16px}#adm .sec h4{margin:0 0 10px;font-size:19px;font-family:"El Messiri",serif}
#adm .hist{list-style:none;padding:0;margin:0;display:grid;gap:8px;font-size:14px}#adm .hist li{border-inline-start:3px solid var(--gold);padding-inline-start:10px}
#adm .mg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
#adm .mi{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:grid}
#adm .mi .im{aspect-ratio:1;background:var(--tile)}#adm .mi img,#adm .mi video{width:100%;height:100%;object-fit:cover;display:block}
#adm .mi .b{padding:8px;display:grid;gap:6px;font-size:12px;overflow-wrap:anywhere}
#adm .ml{display:grid;gap:8px}#adm .ml .r{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:8px 10px;background:var(--card)}#adm .ml .r b{flex:1}
#adm input[type=date],#adm input[type=time],#adm input[type=tel],#adm input[type=url],#adm input[type=file]{font:16px Figtree,sans-serif;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:9px 12px;width:100%;min-height:44px}
#adm .pm{border:1px solid var(--line);border-radius:16px;padding:16px;display:grid;gap:12px;margin-bottom:16px}#adm .pm h4{margin:0;font-size:22px;font-family:"El Messiri",serif}
#adm .you{font-size:12px;background:var(--gold);color:var(--goldink);border-radius:999px;padding:1px 8px;margin-inline-start:6px}
#adm button:focus-visible,#adm a:focus-visible,#adm input:focus-visible,#adm select:focus-visible,#adm textarea:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
@media(max-width:860px){#adm .app{grid-template-columns:minmax(0,1fr)}#adm aside{height:auto;z-index:10;flex-direction:row;overflow-x:auto;padding:8px;gap:4px;scrollbar-width:none}#adm .brand,#adm .sf{display:none}#adm .tab{flex:none}#adm .two{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){#adm .fgrid,#adm .imgbox{grid-template-columns:minmax(0,1fr)}#adm .bar input,#adm .bar select{min-width:0;flex:1}#adm table{font-size:14px}#adm th,#adm td{padding:8px 6px}#adm .mdl{padding:18px}#adm .hide-s{display:none}}
@media(prefers-reduced-motion:reduce){#adm .atoast{transition:none}}`;

let root, onClose = () => {};
const fmt = n => 'Rs ' + Math.round(n || 0).toLocaleString('en-US');
const CATS = () => (A.S.categories || []).map(c => [c.id, c.name]);
const catName = id => (CATS().find(c => c[0] === id) || [0, id])[1];
const STAT = ['Order Received', 'Payment Pending', 'Payment Verified', 'Order Confirmed', 'Processing', 'Packed', 'Shipped', 'Reached City', 'Out for Delivery', 'Delivered', 'Cancelled'];
// Older orders used shorter names.
const STATL = {New: 'Order Received', Verified: 'Payment Verified', 'Out for delivery': 'Out for Delivery'};
const isNew = o => o.status === 'Order Received' || o.status === 'New';
const statOpts = cur => (STAT.includes(cur) ? STAT : [cur].concat(STAT)).map(s => `<option value="${esc(s)}" ${cur === s ? 'selected' : ''}>${esc(STATL[s] || s)}</option>`).join('');
const PLACES = ['At our shop, Kasur', 'Handed to courier', 'Lahore hub', 'Karachi hub', 'Islamabad hub', 'Rawalpindi hub', 'Faisalabad hub', 'Multan hub', 'Peshawar hub', 'Quetta hub', 'Reached your city'];
const oMatch = (o, q) => !q || [o.order_no, o.customer_name, o.phone, o.email, o.city].join(' ').toLowerCase().includes(q.toLowerCase());
const pageSlug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const PAYPILL = o => { const s = o.payment_status || 'Cash on delivery'; return `<span class="pill ${s === 'Verified' ? 'on' : s === 'Pending' ? 'wait' : s === 'Rejected' ? 'bad' : 'off'}">${esc(s === 'Pending' ? 'Check payment' : s === 'Cash on delivery' ? 'COD' : s === 'Verified' ? 'Paid, verified' : s)}</span>`; };
const nowIso = () => new Date().toISOString();
const hist = (o, entry) => (o.history || []).concat([Object.assign({at: nowIso()}, entry)]);
const saveS = async patch => { const n = Object.assign({}, A.S, patch); await AN.saveSettings(n); A.S = n; };
const slugId = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'cat';
// Picture field: link box, upload button and preview.
const uplField = (p, val, label) => `<div class="full imgbox"><img class="pv" id="${p}_pv" src="${esc(AN.src(val))}" alt="" onerror="this.removeAttribute('src')"><div style="display:grid;gap:10px"><label for="${p}_file">Choose a picture<input id="${p}_file" type="file" accept="image/*"></label><label for="${p}_url">${label} link <span class="note" style="font-weight:500">(filled in automatically when you choose a picture)</span><input id="${p}_url" type="text" value="${esc(val)}" placeholder="https://..."></label><button type="button" class="btn ghost sm" style="justify-self:start" id="${p}_clr" ${val ? '' : 'hidden'}>Remove picture</button></div></div>`;
const wireUpl = (p, btn) => {
  const u = $('#' + p + '_url'), pv = $('#' + p + '_pv'), c = $('#' + p + '_clr');
  u.oninput = () => { pv.src = AN.src(u.value); c.hidden = !u.value; };
  c.onclick = () => { u.value = ''; pv.removeAttribute('src'); c.hidden = true; };
  $('#' + p + '_file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; if (btn) $(btn).disabled = true;
    pv.src = URL.createObjectURL(f); toast('Preparing picture…');
    try { const url = await AN.upload(f); u.value = url; pv.src = url; c.hidden = false; toast('Picture link filled in, now press Save'); } catch (x) { toast('Error: ' + x.message); }
    if (btn) $(btn).disabled = false; e.target.value = '';
  };
};
// Product photo gallery in the editor: many pictures, each with its own X.
const galHtml = imgs => imgs.length ? imgs.map((u, i) => `<div class="gi"><img src="${esc(AN.src(u))}" alt="Photo ${i + 1}" onerror="this.style.visibility='hidden'">${i ? '' : '<span class="main">Main</span>'}<button type="button" class="gx" data-gx="${i}" aria-label="Remove photo ${i + 1}">×</button></div>`).join('') : '<p class="note" style="margin:0">No photos yet. Add one or more photos.</p>';
const A = {tab: 'dash', hist: [], user: null, P: [], R: [], V: [], O: [], S: {}, AD: [], PG: [], MD: null, pq: '', pc: '', rf: 'all', of: '', oq: '', tq: '', tf: 'open'};
const $ = s => root.querySelector(s);
const stars = n => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
const date = s => { try { return new Date(s).toLocaleString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'}); } catch (e) { return ''; } };
let tt; const toast = m => { const t = $('.atoast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };
const pname = id => (A.P.find(p => p.id === id) || {}).name || 'Deleted product';
const thumb = p => p.image_url ? `<img class="th" src="${esc(p.image_url)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">` : '<span class="th"></span>';
const modal = h => { $('.mdl').innerHTML = `<button class="x" data-close aria-label="Close">×</button>` + h; $('.mov').classList.add('on'); };
const close = () => $('.mov').classList.remove('on');
const ask = (msg, yes = 'Delete') => new Promise(res => { modal(`<h3>Are you sure?</h3><p>${esc(msg)}</p><div class="foot"><button class="btn ghost" id="a_no">Cancel</button><button class="btn red" id="a_yes">${yes}</button></div>`); $('#a_no').onclick = () => { close(); res(false); }; $('#a_yes').onclick = () => { close(); res(true); }; });
const run = async (fn, okMsg) => { try { await fn(); if (okMsg) toast(okMsg); return true; } catch (x) { toast('Error: ' + x.message); return false; } };
const view = () => $('#a_view');

const login = err => {
  view().innerHTML = `<div class="login"><form class="lbox" id="a_lf"><img src="${esc(AN.src('img/logo-sm.png'))}" width="72" height="64" alt="" style="object-fit:contain">
  <h1>Admin sign in</h1>
  ${AN.mode === 'demo' ? '<div class="mode"><b>Demo mode.</b> Sign in with the demo admin set in config.js. Data is saved in this browser only.</div>' : ''}
  <label for="a_le">Email<input id="a_le" type="email" autocomplete="off" required></label>
  <label for="a_lp">Password<input id="a_lp" type="password" autocomplete="off" required></label>
  ${err ? `<div class="err">${esc(err)}</div>` : ''}
  <button class="btn em" type="submit" id="a_lb">Sign in</button>
  <button type="button" class="lnk" data-exit>Back to the store</button></form></div>`;
  $('#a_le').focus();
  $('#a_lf').onsubmit = async e => {
    e.preventDefault(); $('#a_lb').disabled = true;
    const em = $('#a_le').value, pw = $('#a_lp').value;
    try {
      A.user = await AN.signIn(em, pw);
      await boot();
    } catch (x) { login(x.message); }
  };
};

const TABS = [['dash', 'Dashboard'], ['products', 'Products'], ['weights', 'Weight price list'], ['categories', 'Categories'], ['orders', 'Orders & payments'], ['tracking', 'Order tracking / shipping'], ['reviews', 'Customer reviews'], ['media', 'Media gallery'], ['pages', 'Website pages'], ['menu', 'Menu'], ['delivery', 'Delivery charges'], ['pay', 'Payment methods'], ['seo', 'SEO settings'], ['settings', 'Website settings'], ['email', 'Email notifications'], ['admins', 'Admins']];
const shell = () => {
  const pend = A.R.filter(r => !r.approved).length, nw = A.O.filter(o => isNew(o) || o.payment_status === 'Pending').length;
  const cnt = {products: A.P.length, categories: CATS().length, orders: nw || '', tracking: A.O.filter(o => !['Delivered', 'Cancelled'].includes(o.status)).length || '', reviews: pend || '', pages: A.PG.length || '', admins: A.AD.length};
  view().innerHTML = `<div class="app"><aside><div class="brand">${esc(A.S.brand_name || 'SHAMMAAS HONEY')}<small>Admin panel</small></div>
  ${TABS.map(([k, l]) => `<button class="tab" data-tab="${k}" aria-current="${A.tab === k}">${l}${cnt[k] ? `<i>${cnt[k]}</i>` : ''}</button>`).join('')}
  <button class="tab" data-exit>Back to store</button>
  <div class="sf"><span>${esc(A.user.email)}</span><button class="btn ghost sm" data-out>${AN.mode === 'demo' ? 'Close admin' : 'Sign out'}</button></div></aside><main id="a_main"></main></div>`;
  page();
};

const ordersTable = (a, short) => a.length ? `<div class="scroll"><table><thead><tr><th>Order</th><th class="hide-s">Date</th><th>Customer</th><th style="text-align:end">Total</th><th>Payment</th><th>Status</th>${short ? '' : '<th></th>'}</tr></thead><tbody>${a.map(o => `<tr><td><button class="btn ghost sm" data-oview="${esc(o.id)}">${esc(o.order_no)}</button></td><td class="hide-s">${date(o.created_at)}</td><td>${esc(o.customer_name)}<br><span class="note">${esc(o.city)}</span></td><td class="n">${fmt(o.total)}</td><td>${PAYPILL(o)}</td><td>${short ? `<span class="pill ${isNew(o) ? 'wait' : o.status === 'Cancelled' ? 'off' : 'on'}">${esc(STATL[o.status] || o.status)}</span>` : `<select data-ostat="${esc(o.id)}" aria-label="Status">${statOpts(o.status)}</select>`}</td>${short ? '' : `<td><button class="btn red sm" data-odel="${esc(o.id)}">Delete</button></td>`}</tr>`).join('')}</tbody></table></div>` : '<p class="empty">No orders yet. Orders placed on the store show up here.</p>';
const revCard = r => `<div class="rv"><span class="stars">${stars(r.rating)}</span><p>${esc(r.comment)}</p><b>${esc(r.name)}</b><span class="meta">On ${esc(pname(r.product_id))}, ${date(r.created_at)}</span><div class="acts" style="justify-content:flex-start"><span class="pill ${r.approved ? 'on' : 'wait'}">${r.approved ? 'Approved' : 'Waiting'}</span><button class="btn ${r.approved ? 'ghost' : 'em'} sm" data-rtog="${esc(r.id)}">${r.approved ? 'Hide' : 'Approve'}</button>${r.approved ? '' : `<button class="btn red sm" data-rdel="${esc(r.id)}" data-reject="1">Reject</button>`}<button class="btn red sm" data-rdel="${esc(r.id)}">Delete</button></div></div>`;

// Payment methods form: used on its own tab and inside Website & brand settings.
const payForm = () => {
  const S = A.S, blk = (k, name) => `<div class="pm"><h4>${name}</h4><label class="ck"><input type="checkbox" id="a_${k}_on" ${S[k + '_on'] ? 'checked' : ''}> Show ${name} at checkout</label><div class="fgrid"><label for="a_${k}_name">Account / merchant name<input id="a_${k}_name" type="text" value="${esc(S[k + '_name'])}"></label><label for="a_${k}_number">${name} number or Till ID<input id="a_${k}_number" type="text" value="${esc(S[k + '_number'])}" placeholder="03xx xxxxxxx"></label><label for="a_${k}_note" class="full">Payment instructions shown to customers<textarea id="a_${k}_note" rows="2">${esc(S[k + '_note'] || '')}</textarea></label>${uplField('a_' + k + '_qr', S[k + '_qr'] || '', name + ' QR code picture')}</div></div>`;
  return `<form id="a_payf"><div class="pm"><h4>Cash on delivery</h4><label class="ck"><input type="checkbox" id="a_cod_on" ${S.cod_on ? 'checked' : ''}> Allow cash on delivery</label><p class="note" style="margin:0">Untick to stop cash on delivery. Customers then pay first by Easypaisa or JazzCash.</p></div>${blk('ep', 'Easypaisa')}${blk('jc', 'JazzCash')}<p class="note">Upload the QR exactly as your Easypaisa or JazzCash app shows it (a screenshot is fine) so customers can scan it. With Easypaisa or JazzCash the customer sends the money, uploads a screenshot, and the order shows under “Orders and payments” with “Check payment”.</p><div class="foot"><button class="btn" type="submit" id="a_payb">Save payment methods</button></div></form>`;
};
const wirePay = () => {
  wireUpl('a_ep_qr', '#a_payb'); wireUpl('a_jc_qr', '#a_payb');
  $('#a_payf').onsubmit = e => { e.preventDefault(); const v = id => $('#' + id).value.trim(), c = id => $('#' + id).checked;
    if (!c('a_cod_on') && !c('a_ep_on') && !c('a_jc_on')) { toast('Keep at least one payment method on'); return; }
    if (c('a_jc_on') && !v('a_jc_qr_url') && !v('a_jc_number')) { toast('Add the JazzCash QR code or number before turning JazzCash on'); return; }
    run(() => saveS({cod_on: c('a_cod_on'), ep_on: c('a_ep_on'), ep_name: v('a_ep_name'), ep_number: v('a_ep_number'), ep_qr: v('a_ep_qr_url'), jc_on: c('a_jc_on'), jc_name: v('a_jc_name'), jc_number: v('a_jc_number'), jc_qr: v('a_jc_qr_url'), ep_note: v('a_ep_note'), jc_note: v('a_jc_note')}), 'Payment methods saved').then(okk => { if (okk) page(); }); };
};

const page = () => {
  const m = $('#a_main'), t = A.tab;
  if (t === 'dash') {
    const live = A.O.filter(o => o.status !== 'Cancelled');
    m.innerHTML = `<div class="top"><h2>Assalamu alaikum</h2><div class="bar"><button class="btn ghost" data-exit>Back to store</button><button class="btn ghost hide-s" data-out>${AN.mode === 'demo' ? 'Close admin' : 'Sign out'}</button></div></div>
    ${AN.mode === 'demo' ? '<div class="panel mode"><b>Demo mode:</b> connect Supabase in config.js so products, orders and reviews are saved online for every visitor.</div>' : ''}
    <div class="stats"><div class="stat"><b>${A.P.filter(p => p.active !== false).length}</b><span>Products live of ${A.P.length}</span></div><div class="stat"><b>${A.O.filter(isNew).length}</b><span>New orders</span></div><div class="stat"><b>${fmt(live.reduce((a, o) => a + (+o.total || 0), 0))}</b><span>Sales, excluding cancelled</span></div><div class="stat"><b>${A.O.filter(o => o.payment_status === 'Pending').length}</b><span>Payments to check</span></div><div class="stat"><b>${A.R.filter(r => !r.approved).length}</b><span>Reviews waiting</span></div></div>
    <div class="two"><div class="panel"><h3>Latest orders</h3>${ordersTable(A.O.slice(0, 6), true)}</div><div class="panel"><h3>Reviews waiting for approval</h3>${A.R.filter(r => !r.approved).slice(0, 5).map(revCard).join('') || '<p class="empty">Nothing waiting.</p>'}</div></div>`;
  }
  if (t === 'products') {
    const q = A.pq.toLowerCase(), a = A.P.filter(p => (!A.pc || p.category === A.pc) && (!q || [p.name, p.name_ar, p.origin].join(' ').toLowerCase().includes(q)));
    m.innerHTML = `<div class="top"><h2>Products</h2><div class="bar"><input type="search" id="a_pq" placeholder="Search products" value="${esc(A.pq)}" aria-label="Search products"><select id="a_pc" aria-label="Category"><option value="">All categories</option>${CATS().map(([k, l]) => `<option value="${esc(k)}" ${A.pc === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select><button class="btn" data-pedit="">Add product</button></div></div>
    <div class="panel">${A.P.length ? '' : `<div class="empty"><p>No products yet. Add your first product with its photo, price and details.</p><button class="btn em" data-pedit="">Add your first product</button></div>`}${a.length ? `<div class="scroll"><table><thead><tr><th></th><th>Product</th><th class="hide-s">Category</th><th style="text-align:end">Price per kg</th><th>Status</th><th></th></tr></thead><tbody>${a.map(p => `<tr><td>${thumb(p)}</td><td class="pname"><b>${esc(p.name)}</b><small dir="rtl">${esc(p.name_ar)}</small></td><td class="hide-s">${esc(catName(p.category))}${p.sunnah ? ', Sunnah' : ''}</td><td class="n">${fmt(p.price)}</td><td><button class="pill ${p.active !== false ? 'on' : 'off'}" data-ptog="${esc(p.id)}" title="Click to ${p.active !== false ? 'hide' : 'show'}">${p.active !== false ? 'Live' : 'Hidden'}</button></td><td><div class="acts"><button class="btn ghost sm" data-pedit="${esc(p.id)}">Edit</button><button class="btn red sm" data-pdel="${esc(p.id)}">Delete</button></div></td></tr>`).join('')}</tbody></table></div>` : (A.P.length ? '<p class="empty">No products match.</p>' : '')}</div>`;
    $('#a_pq').oninput = e => { A.pq = e.target.value; const pos = e.target.selectionStart; page(); const n = $('#a_pq'); n.focus(); n.setSelectionRange(pos, pos); };
    $('#a_pc').onchange = e => { A.pc = e.target.value; page(); };
  }
  if (t === 'orders') {
    const a = A.O.filter(o => oMatch(o, A.oq) && (!A.of || (A.of === '_pay' ? o.payment_status === 'Pending' : A.of.startsWith('p:') ? o.payment_status === A.of.slice(2) : (STATL[o.status] || o.status) === A.of)));
    m.innerHTML = `<div class="top"><h2>Orders &amp; payments</h2><div class="bar"><input type="search" id="a_oq" placeholder="Order no, name, phone, e-mail" value="${esc(A.oq)}" aria-label="Search orders"><select id="a_of" aria-label="Filter orders"><option value="p:Verified" ${A.of === 'p:Verified' ? 'selected' : ''}>Payment verified</option><option value="p:Rejected" ${A.of === 'p:Rejected' ? 'selected' : ''}>Payment rejected</option><option value="p:Cash on delivery" ${A.of === 'p:Cash on delivery' ? 'selected' : ''}>Cash on delivery</option><option value="">All orders</option><option value="_pay" ${A.of === '_pay' ? 'selected' : ''}>Payments to check</option>${STAT.map(s => `<option value="${esc(s)}" ${A.of === s ? 'selected' : ''}>${esc(STATL[s] || s)}</option>`).join('')}</select></div></div><p class="note" style="margin:-8px 0 14px">Click an order number to see the payment screenshot, verify the payment and send tracking updates to the customer.</p><div class="panel">${ordersTable(a)}</div>`;
    $('#a_of').onchange = e => { A.of = e.target.value; page(); };
    $('#a_oq').oninput = e => { A.oq = e.target.value; const pos = e.target.selectionStart; page(); const n = $('#a_oq'); n.focus(); n.setSelectionRange(pos, pos); };
  }
  if (t === 'tracking') {
    const a = A.O.filter(o => oMatch(o, A.tq) && (A.tf === 'all' || (A.tf === 'open' ? !['Delivered', 'Cancelled'].includes(o.status) : (STATL[o.status] || o.status) === A.tf)));
    m.innerHTML = `<div class="top"><h2>Order tracking / shipping</h2><div class="bar"><input type="search" id="a_tq" placeholder="Order no, name, phone" value="${esc(A.tq)}" aria-label="Search orders"><select id="a_tf" aria-label="Filter"><option value="open">Not delivered yet</option><option value="all" ${A.tf === 'all' ? 'selected' : ''}>All orders</option>${STAT.map(s => `<option ${A.tf === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div></div><p class="note" style="margin:-8px 0 14px">Press “Update” on an order to change its status, parcel location, delivery date and time, or send the customer a message.</p>
    <div class="panel">${a.length ? `<div class="scroll"><table><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th class="hide-s">Location</th><th class="hide-s">Expected</th><th></th></tr></thead><tbody>${a.map(o => `<tr><td><b>${esc(o.order_no)}</b><br><span class="note">${date(o.created_at)}</span></td><td>${esc(o.customer_name)}<br><span class="note">${esc(o.city)}</span></td><td><span class="pill ${o.status === 'Delivered' ? 'on' : o.status === 'Cancelled' ? 'off' : 'wait'}">${esc(STATL[o.status] || o.status)}</span></td><td class="hide-s">${esc(o.location || '')}</td><td class="hide-s">${esc(fmtEta(o.eta_date, o.eta_time))}</td><td><button class="btn sm" data-tedit="${esc(o.id)}">Update</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">No orders here.</p>'}</div>`;
    $('#a_tf').onchange = e => { A.tf = e.target.value; page(); };
    $('#a_tq').oninput = e => { A.tq = e.target.value; const pos = e.target.selectionStart; page(); const n = $('#a_tq'); n.focus(); n.setSelectionRange(pos, pos); };
  }
  if (t === 'media') {
    if (!A.MD) { m.innerHTML = '<div class="top"><h2>Media gallery</h2></div><p class="note">Loading…</p>'; AN.mediaList().then(l => { A.MD = l; if (A.tab === 'media') page(); }).catch(x => { m.innerHTML += `<div class="err">${esc(x.message)}</div>`; }); return; }
    m.innerHTML = `<div class="top"><h2>Media gallery</h2><div class="bar"><label class="btn upl">+ Upload pictures or videos<input id="a_mfiles" type="file" accept="image/*,video/*" multiple aria-label="Upload pictures or videos"></label></div></div>
    <p class="note" style="margin:-8px 0 14px">Files are saved in Supabase Storage. Press “Copy link” to use a picture or video in a product, page or setting.</p>
    <div class="panel">${A.MD.length ? `<div class="mg">${A.MD.map(f => { const vid = /^video/.test(f.type) || /\.(mp4|webm|mov)$/i.test(f.name); return `<div class="mi"><div class="im">${vid ? `<video src="${esc(f.url)}" preload="metadata" muted></video>` : `<img src="${esc(f.url)}" alt="${esc(f.name)}" loading="lazy">`}</div><div class="b"><span>${esc(f.name)}</span><div class="acts" style="justify-content:flex-start"><button class="btn ghost sm" data-mcopy="${esc(f.url)}">Copy link</button><button class="btn red sm" data-mdel="${esc(f.name)}">Delete</button></div></div></div>`; }).join('')}</div>` : '<p class="empty">No files yet.</p>'}</div>
    <form class="panel" id="a_vf"><h3>Videos shown on the store</h3><div class="fgrid"><label for="a_vt">Title<input id="a_vt" type="text" required placeholder="Sidr honey harvest"></label><label for="a_vu">YouTube link or video link<input id="a_vu" type="text" placeholder="https://youtu.be/..."></label><label for="a_vfile" class="full">Or upload a video file<input id="a_vfile" type="file" accept="video/*"></label></div><div class="foot"><button class="btn" type="submit" id="a_vb">Add video to the store</button></div>
    ${A.V.length ? `<div class="vg">${A.V.map(v => { const y = AN.ytId(v.url); return `<div class="vd"><div class="fr">${y ? `<iframe src="https://www.youtube-nocookie.com/embed/${y}" title="${esc(v.title)}" loading="lazy" allowfullscreen></iframe>` : `<video src="${esc(v.url)}" controls preload="metadata"></video>`}</div><div class="b"><b>${esc(v.title)}</b><button type="button" class="btn red sm" data-vdel="${esc(v.id)}">Remove</button></div></div>`; }).join('')}</div>` : '<p class="note">No videos on the store yet.</p>'}</form>`;
    $('#a_mfiles').onchange = async e => { const fs = [...e.target.files]; for (let i = 0; i < fs.length; i++) { toast(`Uploading ${i + 1} of ${fs.length}…`); try { await AN.mediaAdd(fs[i]); } catch (x) { toast('Error: ' + x.message); } } A.MD = null; toast('Upload finished'); page(); };
    $('#a_vf').onsubmit = async e => { e.preventDefault(); const b = $('#a_vb'); b.disabled = true; try { let url = $('#a_vu').value.trim(); const f = $('#a_vfile').files[0]; if (f) { b.textContent = 'Uploading…'; url = await AN.upload(f); } if (!url) throw new Error('Paste a link or choose a file'); await AN.addVideo({title: $('#a_vt').value.trim(), url}); A.V = await AN.videos(); toast('Video added'); shell(); } catch (x) { toast('Error: ' + x.message); b.disabled = false; b.textContent = 'Add video to the store'; } };
  }
  if (t === 'pages') {
    m.innerHTML = `<div class="top"><h2>Website pages</h2><div class="bar"><button class="btn" data-pgedit="">New page</button></div></div><p class="note" style="margin:-8px 0 14px">Each page gets its own address, for example /p/about-us. Pages with “Show in menu” appear in the top menu (order them in Menu).</p>
    <div class="panel">${A.PG.length ? `<div class="scroll"><table><thead><tr><th>Page</th><th class="hide-s">Address</th><th>Status</th><th></th></tr></thead><tbody>${A.PG.map(p => `<tr><td><b>${esc(p.title)}</b></td><td class="hide-s"><a href="/p/${esc(p.slug)}" target="_blank" rel="noopener">/p/${esc(p.slug)}</a></td><td><button class="pill ${p.published ? 'on' : 'off'}" data-pgtog="${esc(p.id)}">${p.published ? 'Live' : 'Hidden'}</button></td><td><div class="acts"><button class="btn ghost sm" data-pgedit="${esc(p.id)}">Edit</button><button class="btn red sm" data-pgdel="${esc(p.id)}">Delete</button></div></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty"><p>No pages yet. Make pages like “About us”, “Honey benefits” or “Wholesale”.</p><button class="btn em" data-pgedit="">Make your first page</button></div>'}</div>`;
  }
  if (t === 'menu') {
    const items = menuItems();
    m.innerHTML = `<div class="top"><h2>Menu</h2></div><p class="note" style="margin:-8px 0 14px">The links in the top menu of the website. Use ↑ ↓ to change the order, untick to hide, and add your own links.</p>
    <form class="panel" id="a_mnf"><div class="ml">${items.map((it, i) => `<div class="r"><input type="checkbox" data-mshow="${i}" ${it.show !== false ? 'checked' : ''} aria-label="Show ${esc(it.label)}"><b>${esc(it.label)}</b><span class="note hide-s">${esc(it.type === 'cat' ? 'Category' : it.type === 'page' ? 'Page' : it.type === 'jump' ? 'Section' : it.ref)}</span>${i ? `<button type="button" class="btn ghost sm" data-mup="${i}" aria-label="Move up">↑</button>` : ''}${i < items.length - 1 ? `<button type="button" class="btn ghost sm" data-mdown="${i}" aria-label="Move down">↓</button>` : ''}${it.type === 'link' ? `<button type="button" class="btn red sm" data-mrm="${i}">Remove</button>` : ''}</div>`).join('')}</div>
    <div class="bar" style="margin-top:14px"><input id="a_mn_l" type="text" placeholder="Link text" aria-label="Link text"><input id="a_mn_u" type="text" placeholder="https://… or /p/page" aria-label="Link address"><button type="button" class="btn ghost" id="a_mn_add">Add link</button></div>
    <div class="foot"><button type="button" class="btn ghost" id="a_mn_reset">Back to automatic menu</button><button class="btn" type="submit">Save menu</button></div></form>`;
    A.MN = items;
    const redraw = () => { A.S = Object.assign({}, A.S, {menu: A.MN}); page(); };
    root.querySelectorAll('[data-mshow]').forEach(c => { c.onchange = () => { A.MN[+c.dataset.mshow].show = c.checked; }; });
    root.querySelectorAll('[data-mup],[data-mdown]').forEach(b => { b.onclick = () => { const i = +(b.dataset.mup || b.dataset.mdown), j = b.dataset.mup ? i - 1 : i + 1; [A.MN[i], A.MN[j]] = [A.MN[j], A.MN[i]]; redraw(); }; });
    root.querySelectorAll('[data-mrm]').forEach(b => { b.onclick = () => { A.MN.splice(+b.dataset.mrm, 1); redraw(); }; });
    $('#a_mn_add').onclick = () => { const l = $('#a_mn_l').value.trim(), u = $('#a_mn_u').value.trim(); if (!l || !u) { toast('Write the link text and address'); return; } A.MN.push({type: 'link', ref: u, label: l, show: true}); redraw(); };
    $('#a_mn_reset').onclick = async () => { if (await run(() => saveS({menu: []}), 'Menu is automatic again')) page(); };
    $('#a_mnf').onsubmit = e => { e.preventDefault(); run(() => saveS({menu: A.MN}), 'Menu saved'); };
  }
  if (t === 'seo') {
    const S = A.S;
    m.innerHTML = `<div class="top"><h2>SEO settings</h2></div><form class="panel" id="a_seof"><div class="fgrid">
    <label for="a_seo_t" class="full">Google title (about 50 to 60 letters)<input id="a_seo_t" type="text" maxlength="90" value="${esc(S.seo_title)}"></label>
    <label for="a_seo_d" class="full">Google description (about 140 to 160 letters)<textarea id="a_seo_d" rows="3" maxlength="300">${esc(S.seo_description)}</textarea></label>
    <label for="a_seo_k" class="full">Keywords (separate with commas)<textarea id="a_seo_k" rows="3">${esc(S.seo_keywords)}</textarea></label></div>
    <p class="note">The site address, sitemap (/sitemap.xml) and robots.txt follow your live domain automatically. Each page also has its own description in Website pages. Product names, descriptions and photo names are what Google reads for products.</p>
    <div class="foot"><button class="btn" type="submit">Save SEO settings</button></div></form>`;
    $('#a_seof').onsubmit = e => { e.preventDefault(); run(() => saveS({seo_title: $('#a_seo_t').value.trim(), seo_description: $('#a_seo_d').value.trim(), seo_keywords: $('#a_seo_k').value.trim()}), 'SEO settings saved'); };
  }
  if (t === 'email') {
    const S = A.S, n = Object.assign({}, AN.DEFAULTS.notify, S.notify || {});
    const T = [['admin_order', 'To me: every new order'], ['admin_proof', 'To me: when a payment screenshot is uploaded'], ['cust_confirm', 'To customer: order confirmation'], ['cust_payment', 'To customer: payment verified or rejected'], ['cust_status', 'To customer: status changes (packed, shipped, out for delivery, delivered…)'], ['cust_location', 'To customer: parcel location updates'], ['cust_eta', 'To customer: delivery date and time changes'], ['cust_message', 'To customer: your custom messages']];
    m.innerHTML = `<div class="top"><h2>Email notifications</h2></div><form class="panel" id="a_emf">
    <label for="a_em_to">My notification e-mail (new orders and payments)<input id="a_em_to" type="email" required value="${esc(S.notify_email)}"></label>
    <h3 style="margin-top:18px">Send these e-mails</h3>${T.map(([k, l]) => `<label class="ck"><input type="checkbox" data-nk="${k}" ${n[k] ? 'checked' : ''}> ${l}</label>`).join('')}
    <p class="note">E-mails are sent from the Gmail set in Netlify (SMTP_USER) only after the order is saved. The same update is never e-mailed twice. Customers get e-mails only if they typed their e-mail at checkout.</p>
    <div class="foot"><button type="button" class="btn ghost" id="a_em_test">Send a test e-mail</button><button class="btn" type="submit">Save e-mail settings</button></div></form>`;
    $('#a_emf').onsubmit = e => { e.preventDefault(); const nn = {}; root.querySelectorAll('[data-nk]').forEach(c => { nn[c.dataset.nk] = c.checked; }); run(() => saveS({notify_email: $('#a_em_to').value.trim(), notify: nn}), 'E-mail settings saved'); };
    $('#a_em_test').onclick = async () => { if (AN.mode !== 'supabase' || AN.LOCAL) { toast('Test e-mails work on the live website only'); return; } const r = await AN.notify({type: 'test', to: $('#a_em_to').value.trim()}); toast(r.ok ? 'Test e-mail sent, check the inbox' : 'Could not send: ' + (r.error || 'unknown error')); };
  }
  if (t === 'reviews') {
    const a = A.R.filter(r => A.rf === 'all' || (A.rf === 'wait' ? !r.approved : r.approved));
    m.innerHTML = `<div class="top"><h2>Reviews</h2><div class="bar"><select id="a_rf" aria-label="Filter reviews"><option value="all">All reviews</option><option value="wait" ${A.rf === 'wait' ? 'selected' : ''}>Waiting for approval</option><option value="ok" ${A.rf === 'ok' ? 'selected' : ''}>Approved</option></select><button class="btn" data-radd>Add review</button></div></div>${a.length ? `<div class="rvs">${a.map(revCard).join('')}</div>` : '<div class="panel empty">No reviews here yet. Customers can write one from any product, or add one yourself.</div>'}`;
    $('#a_rf').onchange = e => { A.rf = e.target.value; page(); };
  }
  if (t === 'admins') {
    const sb = AN.mode === 'supabase';
    m.innerHTML = `<div class="top"><h2>Admins</h2></div>
    <div class="two"><div class="panel"><h3>People who can open this panel</h3><div class="scroll"><table><thead><tr><th>Email</th><th class="hide-s">Added</th><th></th></tr></thead><tbody>${A.AD.map(a => `<tr><td>${esc(a.email)}${a.email.toLowerCase() === A.user.email.toLowerCase() ? '<span class="you">You</span>' : ''}</td><td class="hide-s">${date(a.created_at)}</td><td><div class="acts">${a.email.toLowerCase() === A.user.email.toLowerCase() || A.AD.length < 2 ? '' : `<button class="btn red sm" data-adel="${esc(a.email)}">Remove</button>`}</div></td></tr>`).join('')}</tbody></table></div></div>
    <div><form class="panel" id="a_cf"><h3>Change my password</h3><div style="display:grid;gap:12px"><label for="a_c1">New password, at least 8 characters<input id="a_c1" type="password" required minlength="8" autocomplete="new-password"></label><label for="a_c2">Type it again<input id="a_c2" type="password" required minlength="8" autocomplete="new-password"></label></div><div class="foot"><button class="btn em" type="submit">Change password</button></div></form></div></div>`;
    $('#a_cf').onsubmit = async e => { e.preventDefault(); if ($('#a_c1').value !== $('#a_c2').value) { toast('The two passwords do not match'); return; } if (await run(() => AN.changePassword(A.user.email, $('#a_c1').value), 'Password changed')) e.target.reset(); };
  }
  if (t === 'settings') {
    const S = A.S, F = [['phone', 'Contact phone number'], ['email', 'Email (optional)'], ['address', 'Shop address', 'full'], ['hours', 'Opening hours', 'full'], ['announcement', 'Announcement bar text (top of the website)', 'full']];
    m.innerHTML = `<div class="top"><h2>Website &amp; brand settings</h2></div>
    <p class="note" style="margin:-8px 0 14px">${AN.mode === 'supabase' ? 'Changes are saved online in Supabase and show on the live website for every visitor straight away.' : 'Preview on this computer: changes are saved in this browser only. On the live website they are saved in Supabase.'}</p>
    <form class="panel" id="a_bf"><h3>Brand</h3><div class="fgrid">
      <label for="a_b_name">Website / brand name<input id="a_b_name" type="text" required value="${esc(S.brand_name)}"></label>
      <label for="a_b_tag">Small line under the name<input id="a_b_tag" type="text" value="${esc(S.brand_tag)}" placeholder="Honey, Dates & Dry Fruits"></label>
      ${uplField('a_b_logo', S.logo || '', 'Logo')}
    </div><p class="note">Use a PNG with a transparent background for the best look.</p>
    <h3 style="margin-top:18px">WhatsApp</h3><div class="fgrid">
      <label for="a_b_wa">WhatsApp number<input id="a_b_wa" type="tel" required value="${esc(AN.waShow(S.whatsapp))}" placeholder="+92 328 1643749"></label>
      <div><span class="note">WhatsApp link (made automatically)</span><br><a id="a_b_walink" href="#" target="_blank" rel="noopener" style="font-weight:700;word-break:break-all"></a></div>
    </div>
    <h3 style="margin-top:18px">TikTok</h3><div class="fgrid">
      <label for="a_b_ttu">TikTok username<input id="a_b_ttu" type="text" value="${esc(S.tiktok_user)}" placeholder="@shammaasfoods"></label>
      <label for="a_b_ttl">TikTok profile link<input id="a_b_ttl" type="url" value="${esc(S.tiktok_url)}" placeholder="https://www.tiktok.com/@shammaasfoods"></label>
    </div>
    <h3 style="margin-top:18px">Contact information</h3><div class="fgrid">${F.map(([k, l, c]) => `<label for="a_s_${k}" class="${c || ''}">${l}<input id="a_s_${k}" type="text" value="${esc(S[k])}"></label>`).join('')}</div>
    <div class="foot"><button class="btn" type="submit" id="a_bb">Save brand settings</button></div></form>
    <div class="panel"><h3>Payment methods and QR codes</h3>${payForm()}</div>`;
    wireUpl('a_b_logo', '#a_bb'); wirePay();
    const wl = () => { const l = AN.waLink($('#a_b_wa').value); $('#a_b_walink').textContent = l || 'Enter a number'; $('#a_b_walink').href = l || '#'; };
    $('#a_b_wa').oninput = wl; wl();
    let ttAuto = !S.tiktok_url || S.tiktok_url === AN.tiktokLink(S.tiktok_user);
    $('#a_b_ttl').oninput = () => { ttAuto = false; };
    $('#a_b_ttu').oninput = () => { if (ttAuto) $('#a_b_ttl').value = AN.tiktokLink($('#a_b_ttu').value); };
    $('#a_bf').onsubmit = async e => {
      e.preventDefault(); const wa = AN.waDigits($('#a_b_wa').value);
      if (wa.length < 11) { toast('Enter the full WhatsApp number, for example +92 328 1643749'); return; }
      let tu = $('#a_b_ttu').value.trim(); if (tu && !tu.startsWith('@')) tu = '@' + tu;
      const n = {brand_name: $('#a_b_name').value.trim(), brand_tag: $('#a_b_tag').value.trim(), logo: $('#a_b_logo_url').value.trim(), whatsapp: wa, tiktok_user: tu, tiktok_url: $('#a_b_ttl').value.trim() || AN.tiktokLink(tu)};
      F.forEach(([k]) => { n[k] = $('#a_s_' + k).value.trim(); });
      if (await run(() => saveS(n), 'Brand settings saved')) shell();
    };
  }
  if (t === 'categories') {
    const cs = A.S.categories || [];
    m.innerHTML = `<div class="top"><h2>Categories</h2><div class="bar"><button class="btn" data-cedit="">Add category</button></div></div><p class="note" style="margin:-8px 0 14px">Categories show on the store under the main banner and above the products, each with its picture. “All products”, “Sunnah foods” and “Saved” are added by the store on its own.</p>
    ${cs.length ? `<div class="cgrid">${cs.map((c, i) => { const n = A.P.filter(p => p.category === c.id).length; return `<div class="cc"><div class="im">${c.image ? `<img src="${esc(AN.src(c.image))}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">` : ''}</div><div class="b"><b>${esc(c.name)}</b><span class="note">${n} product${n === 1 ? '' : 's'}</span><div class="acts" style="justify-content:flex-start">${i ? `<button class="btn ghost sm" data-cup="${i}" aria-label="Move ${esc(c.name)} up">↑</button>` : ''}<button class="btn ghost sm" data-cedit="${esc(c.id)}">Edit</button><button class="btn red sm" data-cdel="${esc(c.id)}">Delete</button></div></div></div>`; }).join('')}</div>` : '<div class="panel empty"><p>No categories yet.</p><button class="btn em" data-cedit="">Add your first category</button></div>'}`;
  }
  if (t === 'pay') {
    m.innerHTML = `<div class="top"><h2>Payment methods</h2></div>${payForm()}`;
    wirePay();
  }
  if (t === 'weights') {
    const D0 = [[125, 25], [250, 40], [500, 200 / 3], [750, 85], [1000, 100], [1500, 150], [2000, 200], [3000, 300], [4000, 400], [5000, 500], [10000, 1000]];
    const cur = (Array.isArray(A.S.weight_prices) && A.S.weight_prices.length ? A.S.weight_prices.map(x => [+x.g, +x.pct, x.on !== false]) : D0.map(x => [x[0], x[1], true])).sort((a, b) => a[0] - b[0]);
    const rowH = (g, pct, on) => `<tr><td><input type="checkbox" class="w_on" ${on ? 'checked' : ''} aria-label="Show this weight"></td><td><input type="number" class="w_g" min="1" step="1" value="${esc(g)}" style="width:110px" aria-label="Weight in grams"></td><td><input type="number" class="w_p" min="1" value="${esc(Math.round(pct * 100) / 100)}" step="0.01" style="width:110px" aria-label="Percent of the 1 kg price"></td><td class="n w_ex"></td><td><button class="btn red sm" type="button" data-wdel>Remove</button></td></tr>`;
    m.innerHTML = `<div class="top"><h2>Weight price list</h2></div>
    <form class="panel" id="a_wf"><p class="note" style="margin-top:0">The product price is the price of 1 kg. For each weight below, choose what percent of the 1 kg price the customer pays. Example: 500 g at 66.7% on a Rs 3,000 product is Rs 2,000. Untick a weight to hide it. If a customer types their own weight, the price is worked out between the nearest weights in this list.</p>
    <label for="w_ex" style="max-width:260px">Try with a 1 kg price of (Rs)<input id="w_ex" type="number" min="1" value="3000"></label>
    <div class="scroll"><table><thead><tr><th>Show</th><th>Weight (grams)</th><th>% of 1 kg price</th><th style="text-align:end">Price for the example</th><th></th></tr></thead><tbody id="w_rows">${cur.map(x => rowH(x[0], x[1], x[2])).join('')}</tbody></table></div>
    <div class="foot" style="gap:8px;flex-wrap:wrap"><button class="btn ghost" type="button" id="w_add">Add a weight</button><button class="btn ghost" type="button" id="w_rst">Reset to the standard list</button><button class="btn" type="submit">Save weight price list</button></div></form>`;
    const calc = () => { const base = +$('#w_ex').value || 0; m.querySelectorAll('#w_rows tr').forEach(r => { const p = +r.querySelector('.w_p').value || 0; r.querySelector('.w_ex').textContent = fmt(Math.round(base * p / 100)); }); };
    const fill = l => { $('#w_rows').innerHTML = l.map(x => rowH(x[0], x[1], x[2])).join(''); calc(); };
    calc();
    $('#a_wf').addEventListener('input', calc);
    $('#a_wf').addEventListener('click', e => { if (e.target.closest('[data-wdel]')) e.target.closest('tr').remove(); });
    $('#w_add').onclick = () => { $('#w_rows').insertAdjacentHTML('beforeend', rowH(1000, 100, true)); calc(); };
    $('#w_rst').onclick = () => fill(D0.map(x => [x[0], x[1], true]));
    $('#a_wf').onsubmit = e => {
      e.preventDefault();
      const l = [...m.querySelectorAll('#w_rows tr')].map(r => ({g: Math.round(+r.querySelector('.w_g').value), pct: Math.round((+r.querySelector('.w_p').value) * 100) / 100, on: r.querySelector('.w_on').checked}));
      if (l.some(x => !(x.g > 0) || !(x.pct > 0))) { toast('Every weight and percent must be more than 0', 'err'); return; }
      if (new Set(l.map(x => x.g)).size !== l.length) { toast('A weight is listed twice', 'err'); return; }
      if (!l.some(x => x.on)) { toast('Keep at least one weight ticked', 'err'); return; }
      l.sort((a, b) => a.g - b.g);
      run(() => saveS({weight_prices: l}), 'Weight price list saved').then(ok => ok && page());
    };
  }
  if (t === 'delivery') {
    const S = A.S, cf = S.city_fees || [];
    m.innerHTML = `<div class="top"><h2>Delivery charges</h2></div>
    <form class="panel" id="a_df"><h3>Standard delivery</h3><label class="ck"><input type="checkbox" id="a_d_on" ${S.delivery_on ? 'checked' : ''}> Charge for delivery (untick for free delivery on every order)</label><div class="fgrid" style="margin-top:8px"><label for="a_d_fee">Delivery charge (Rs)<input id="a_d_fee" type="number" min="0" value="${esc(S.delivery_fee)}"></label><label for="a_d_free">Free delivery above (Rs, 0 means never free)<input id="a_d_free" type="number" min="0" value="${esc(S.free_over)}"></label><label for="a_d_time" class="full">Delivery time shown to customers<input id="a_d_time" type="text" value="${esc(S.delivery_time)}" placeholder="2 to 4 working days"></label></div><div class="foot"><button class="btn" type="submit">Save delivery charges</button></div></form>
    <div class="panel"><h3>Different charge for some cities</h3><p class="note" style="margin-top:-6px">For example Peshawar Rs 150 and Karachi Rs 350. Other cities pay the standard charge.</p>
    ${cf.length ? `<div class="scroll"><table><thead><tr><th>City</th><th style="text-align:end">Charge</th><th></th></tr></thead><tbody>${cf.map((c, i) => `<tr><td>${esc(c.city)}</td><td class="n">${fmt(c.fee)}</td><td><div class="acts"><button class="btn red sm" data-cfdel="${i}">Remove</button></div></td></tr>`).join('')}</tbody></table></div>` : '<p class="note">No special city charges yet.</p>'}
    <form id="a_cff" class="bar" style="margin-top:14px"><input id="a_cf_city" type="text" required placeholder="City name" aria-label="City name"><input id="a_cf_fee" type="number" min="0" required placeholder="Charge in Rs" aria-label="Charge in Rs"><button class="btn em" type="submit">Add or change city</button></form></div>`;
    m.insertAdjacentHTML('beforeend', `<form class="panel" id="a_hwf"><h3>Hardware delivery charge</h3><p class="note" style="margin-top:-6px">For products marked “Hardware product” in the product editor. Added once to an order that has at least one hardware product.</p><label class="ck"><input type="checkbox" id="a_hw_on" ${S.hw_on ? 'checked' : ''}> ON: charge hardware delivery (OFF means no hardware delivery charge)</label><div class="fgrid" style="margin-top:8px"><label for="a_hw_fee">Hardware delivery charge (Rs)<input id="a_hw_fee" type="number" min="0" value="${esc(S.hw_fee || 0)}"></label></div><div class="foot"><button class="btn" type="submit">Save hardware delivery</button></div></form>`);
    $('#a_hwf').onsubmit = e => { e.preventDefault(); run(() => saveS({hw_on: $('#a_hw_on').checked, hw_fee: Math.max(0, Math.round(+$('#a_hw_fee').value || 0))}), $('#a_hw_on').checked ? 'Hardware delivery ON' : 'Hardware delivery OFF'); };
    $('#a_df').onsubmit = e => { e.preventDefault(); run(() => saveS({delivery_on: $('#a_d_on').checked, delivery_fee: Math.max(0, +$('#a_d_fee').value || 0), free_over: Math.max(0, +$('#a_d_free').value || 0), delivery_time: $('#a_d_time').value.trim()}), 'Delivery charges saved'); };
    $('#a_cff').onsubmit = async e => { e.preventDefault(); const city = $('#a_cf_city').value.trim(), fee = Math.max(0, Math.round(+$('#a_cf_fee').value || 0)); const list = (A.S.city_fees || []).filter(c => c.city.toLowerCase() !== city.toLowerCase()).concat([{city, fee}]).sort((x, y) => x.city.localeCompare(y.city)); if (await run(() => saveS({city_fees: list}), 'Charge for ' + city + ' saved')) page(); };
  }
  // Back button on every admin page: returns to the page you came from.
  if (t !== 'dash') { const h = m.querySelector('.top h2'); if (h) h.insertAdjacentHTML('beforebegin', '<button class="btn ghost sm back" data-back aria-label="Back to the previous page">← Back</button>'); }
};

const editProduct = id => {
  const p = A.P.find(x => x.id === id) || {name: '', name_ar: '', category: (CATS()[0] || ['honey'])[0], origin: '', price: '', image_url: '', images: [], badge: '', sunnah: false, hardware: false, active: true, description: '', features: []};
  let imgs = (p.images && p.images.length) ? p.images.slice() : (p.image_url ? [p.image_url] : []);
  modal(`<h3>${id ? 'Edit product' : 'Add product'}</h3><form id="a_pf"><div class="fgrid">
  <div class="full"><b style="font-size:14px">Product photos</b><div class="gal" id="a_gal">${galHtml(imgs)}</div><div class="bar"><label class="btn ghost sm upl">+ Add photos<input id="a_files" type="file" accept="image/*" multiple aria-label="Add photos"></label><input id="a_imgurl" type="text" placeholder="Or paste a photo link" aria-label="Photo link" style="flex:1"><button type="button" class="btn ghost sm" id="a_imgadd">Add link</button></div><p class="note" style="margin:4px 0 0">You can choose several photos at once. The first photo is the main photo. Press × on a photo to remove only that one.</p></div>
  <label for="a_name">Name<input id="a_name" type="text" required value="${esc(p.name)}"></label>
  <label for="a_ar">Arabic or Urdu name<input id="a_ar" type="text" dir="rtl" value="${esc(p.name_ar)}"></label>
  <label for="a_cat">Category<select id="a_cat" required>${CATS().map(([k, l]) => `<option value="${esc(k)}" ${p.category === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}${!id || CATS().some(c => c[0] === p.category) ? '' : `<option value="${esc(p.category)}" selected>${esc(p.category)} (deleted category)</option>`}</select></label>
  <label for="a_price">Price per kg, or per box (Rs)<input id="a_price" type="number" min="0" required value="${esc(p.price)}"></label>
  <label for="a_origin">Origin<input id="a_origin" type="text" value="${esc(p.origin)}"></label>
  <label for="a_badge">Badge (optional)<input id="a_badge" type="text" value="${esc(p.badge)}" placeholder="New, Sunnah, Gift"></label>
  <label for="a_dfee">Extra delivery charge for this product (Rs, 0 = none)<input id="a_dfee" type="number" min="0" value="${esc(p.delivery_fee || 0)}"></label>
  <label for="a_desc" class="full">Description<textarea id="a_desc" rows="3">${esc(p.description)}</textarea></label>
  <label for="a_feat" class="full">Highlights, one per line<textarea id="a_feat" rows="3">${esc((p.features || []).join('\n'))}</textarea></label>
  <label class="ck"><input type="checkbox" id="a_sun" ${p.sunnah ? 'checked' : ''}> Sunnah food</label>
  <label class="ck"><input type="checkbox" id="a_act" ${p.active !== false ? 'checked' : ''}> Show on store</label>
  <label class="ck"><input type="checkbox" id="a_hw" ${p.hardware ? 'checked' : ''}> Hardware product (uses the hardware delivery charge)</label>
  </div><p class="note">Customers can pick 250 g to 10 kg (price grows with the weight), or type their own weight.</p><div class="foot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit" id="a_pb">Save product</button></div></form>`);
  const drawGal = () => { $('#a_gal').innerHTML = galHtml(imgs); };
  $('#a_gal').onclick = e => { const x = e.target.closest('[data-gx]'); if (!x) return; imgs.splice(+x.dataset.gx, 1); drawGal(); };
  $('#a_imgadd').onclick = () => { const u = $('#a_imgurl').value.trim(); if (!u) { toast('Paste a photo link first'); return; } imgs.push(u); $('#a_imgurl').value = ''; drawGal(); };
  $('#a_files').onchange = async e => {
    const fs = [...e.target.files]; if (!fs.length) return; $('#a_pb').disabled = true;
    for (let i = 0; i < fs.length; i++) { toast(`Adding photo ${i + 1} of ${fs.length}…`); try { imgs.push(await AN.upload(fs[i])); drawGal(); } catch (x) { toast('Error: ' + x.message); } }
    toast(fs.length > 1 ? fs.length + ' photos added' : 'Photo added'); e.target.value = ''; $('#a_pb').disabled = false;
  };
  $('#a_pf').onsubmit = async e => {
    e.preventDefault(); $('#a_pb').disabled = true;
    const n = Object.assign({}, id ? p : {}, {name: $('#a_name').value.trim(), name_ar: $('#a_ar').value.trim(), category: $('#a_cat').value, price: Math.max(0, Math.round(+$('#a_price').value || 0)), origin: $('#a_origin').value.trim(), badge: $('#a_badge').value.trim(), image_url: imgs[0] || '', images: imgs.slice(), delivery_fee: Math.max(0, Math.round(+$('#a_dfee').value || 0)), hardware: $('#a_hw').checked, description: $('#a_desc').value.trim(), features: $('#a_feat').value.split('\n').map(s => s.trim()).filter(Boolean), sunnah: $('#a_sun').checked, active: $('#a_act').checked});
    if (!id) n.sort = A.P.length;
    try { await AN.saveProduct(n); A.P = await AN.products(true); close(); toast(id ? 'Product updated' : 'Product added'); shell(); } catch (x) { toast('Error: ' + x.message); $('#a_pb').disabled = false; }
  };
};

const addReview = () => {
  modal(`<h3>Add a review</h3><form id="a_arf"><div class="fgrid"><label for="a_r_p" class="full">Product<select id="a_r_p" required>${A.P.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></label><label for="a_r_n">Customer name<input id="a_r_n" type="text" required></label><label for="a_r_r">Rating<select id="a_r_r">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${stars(n)} ${n}</option>`).join('')}</select></label><label for="a_r_c" class="full">Review<textarea id="a_r_c" rows="4" required></textarea></label><label class="ck"><input type="checkbox" id="a_r_ok" checked> Approved, show on store</label></div><p class="note">Add only reviews a real customer gave you.</p><div class="foot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">Save review</button></div></form>`);
  $('#a_arf').onsubmit = async e => { e.preventDefault(); if (await run(async () => { await AN.addReview({product_id: $('#a_r_p').value, name: $('#a_r_n').value.trim(), rating: +$('#a_r_r').value, comment: $('#a_r_c').value.trim(), approved: $('#a_r_ok').checked}); A.R = await AN.reviews(true); }, 'Review added')) { close(); shell(); } };
};

const editCat = id => {
  const c = (A.S.categories || []).find(x => x.id === id) || {name: '', image: ''};
  modal(`<h3>${id ? 'Edit category' : 'Add category'}</h3><form id="a_ctf"><div class="fgrid"><label for="a_ct_name" class="full">Category name<input id="a_ct_name" type="text" required value="${esc(c.name)}" placeholder="Honey, Dates, Saffron…"></label>${uplField('a_ct_img', c.image || '', 'Category picture')}</div><p class="note">This picture shows on the category card under the main banner and above the products.</p><div class="foot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit" id="a_ct_b">Save category</button></div></form>`);
  wireUpl('a_ct_img', '#a_ct_b');
  $('#a_ctf').onsubmit = async e => {
    e.preventDefault(); const name = $('#a_ct_name').value.trim(), image = $('#a_ct_img_url').value.trim(), list = (A.S.categories || []).slice();
    if (id) { const i = list.findIndex(x => x.id === id); list[i] = Object.assign({}, list[i], {name, image}); }
    else { if (list.some(x => x.name.toLowerCase() === name.toLowerCase())) { toast('A category with this name already exists'); return; } let k = slugId(name), n = 2; const base = k; while (list.some(x => x.id === k) || ['all', 'sunnah', 'saved'].includes(k)) k = base + '-' + n++; list.push({id: k, name, image}); }
    if (await run(() => saveS({categories: list}), id ? 'Category updated' : 'Category added')) { close(); shell(); }
  };
};

// Menu: saved list, plus any new category or page added since.
const menuItems = () => {
  const auto = CATS().concat([['sunnah', 'Sunnah foods']]).map(([k, l]) => ({type: 'cat', ref: k, label: l, show: true}))
    .concat(A.PG.filter(p => p.show_in_menu).map(p => ({type: 'page', ref: p.slug, label: p.title, show: true})))
    .concat([{type: 'jump', ref: 'track', label: 'Track order', show: true}, {type: 'jump', ref: 'contact', label: 'Contact', show: true}]);
  const saved = (A.S.menu || []).filter(it => it.type === 'link' || auto.some(a => a.type === it.type && a.ref === it.ref))
    .map(it => { const a = auto.find(x => x.type === it.type && x.ref === it.ref); return a ? Object.assign({}, it, {label: a.label}) : Object.assign({}, it); });
  return saved.length ? saved.concat(auto.filter(a => !saved.some(s => s.type === a.type && s.ref === a.ref))) : auto;
};
const editPage = id => {
  const p = A.PG.find(x => x.id === id) || {title: '', slug: '', content: '', images: [], video_url: '', product_ids: [], meta_description: '', published: true, show_in_menu: true};
  let imgs = (p.images || []).slice(), slugTouched = !!id;
  modal(`<h3>${id ? 'Edit page' : 'New page'}</h3><form id="a_pgf"><div class="fgrid">
  <label for="a_pg_t">Page title<input id="a_pg_t" type="text" required value="${esc(p.title)}" placeholder="About us"></label>
  <label for="a_pg_s">Page address<input id="a_pg_s" type="text" required value="${esc(p.slug)}" placeholder="about-us"><span class="note" style="font-weight:500" id="a_pg_u"></span></label>
  <label for="a_pg_c" class="full">Text (an empty line starts a new paragraph; a line starting with ## is a heading)<textarea id="a_pg_c" rows="9">${esc(p.content)}</textarea></label>
  <div class="full"><b style="font-size:14px">Pictures</b><div class="gal" id="a_gal">${galHtml(imgs)}</div><div class="bar"><label class="btn ghost sm upl">+ Add pictures<input id="a_files" type="file" accept="image/*" multiple aria-label="Add pictures"></label><input id="a_imgurl" type="text" placeholder="Or paste a picture link (from Media gallery)" aria-label="Picture link" style="flex:1"><button type="button" class="btn ghost sm" id="a_imgadd">Add link</button></div></div>
  <label for="a_pg_v" class="full">Video (YouTube link or video link, optional)<input id="a_pg_v" type="text" value="${esc(p.video_url)}"></label>
  <div class="full"><b style="font-size:14px">Products shown on this page</b><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:0 12px">${A.P.map(x => `<label class="ck"><input type="checkbox" data-pgp="${esc(x.id)}" ${(p.product_ids || []).includes(x.id) ? 'checked' : ''}> ${esc(x.name)}</label>`).join('') || '<p class="note">No products yet.</p>'}</div></div>
  <label for="a_pg_m" class="full">Google description for this page (optional)<textarea id="a_pg_m" rows="2" maxlength="300">${esc(p.meta_description)}</textarea></label>
  <label class="ck"><input type="checkbox" id="a_pg_pub" ${p.published !== false ? 'checked' : ''}> Live on the website</label>
  <label class="ck"><input type="checkbox" id="a_pg_menu" ${p.show_in_menu !== false ? 'checked' : ''}> Show in the top menu</label>
  </div><div class="foot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit" id="a_pb">Save page</button></div></form>`);
  const su = () => { $('#a_pg_u').textContent = 'Address: /p/' + (pageSlug($('#a_pg_s').value) || '…'); };
  $('#a_pg_t').oninput = () => { if (!slugTouched) $('#a_pg_s').value = pageSlug($('#a_pg_t').value); su(); };
  $('#a_pg_s').oninput = () => { slugTouched = true; su(); }; su();
  const drawGal = () => { $('#a_gal').innerHTML = galHtml(imgs); };
  $('#a_gal').onclick = e => { const x = e.target.closest('[data-gx]'); if (!x) return; imgs.splice(+x.dataset.gx, 1); drawGal(); };
  $('#a_imgadd').onclick = () => { const u = $('#a_imgurl').value.trim(); if (!u) return; imgs.push(u); $('#a_imgurl').value = ''; drawGal(); };
  $('#a_files').onchange = async e => { const fs = [...e.target.files]; $('#a_pb').disabled = true; for (const f of fs) { try { imgs.push(await AN.upload(f)); drawGal(); } catch (x) { toast('Error: ' + x.message); } } e.target.value = ''; $('#a_pb').disabled = false; };
  $('#a_pgf').onsubmit = async e => {
    e.preventDefault(); const slug = pageSlug($('#a_pg_s').value);
    if (!slug) { toast('Write a page address'); return; }
    if (A.PG.some(x => x.slug === slug && x.id !== id)) { toast('Another page already uses this address'); return; }
    const n = Object.assign({}, id ? p : {sort: A.PG.length}, {title: $('#a_pg_t').value.trim(), slug, content: $('#a_pg_c').value, images: imgs, video_url: $('#a_pg_v').value.trim(), product_ids: [...root.querySelectorAll('[data-pgp]:checked')].map(c => c.dataset.pgp), meta_description: $('#a_pg_m').value.trim(), published: $('#a_pg_pub').checked, show_in_menu: $('#a_pg_menu').checked});
    $('#a_pb').disabled = true;
    if (await run(async () => { await AN.savePage(n); A.PG = await AN.pages(true); }, id ? 'Page saved' : 'Page made')) { close(); shell(); } else $('#a_pb').disabled = false;
  };
};
const histHtml = o => (o.history || []).length ? `<ul class="hist">${[...o.history].reverse().map(h => `<li><b>${esc(STATL[h.status] || h.status)}</b>${h.location ? `, ${esc(h.location)}` : ''} <span class="note">${date(h.at)}</span>${h.eta ? `<br><span class="note">Expected: ${esc(h.eta)}</span>` : ''}${h.note ? `<br>${esc(h.note)}` : ''}</li>`).join('')}</ul>` : '<p class="note">No updates yet.</p>';
const fmtEta = (d, t) => [d ? new Date(d + 'T00:00').toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'}) : '', t].filter(Boolean).join(', ');
// Order tracking editor: one order at a time, so one customer's update never touches another order.
const editTrack = id => {
  const o = A.O.find(x => x.id === id); if (!o) return;
  const tm = /^\d\d:\d\d$/.test(o.eta_time || '') ? o.eta_time : '';
  modal(`<h3>Tracking: ${esc(o.order_no)}</h3><p class="note" style="margin-top:-8px">${esc(o.customer_name)}, ${esc(o.phone)}${o.email ? ', ' + esc(o.email) : ' (no e-mail given)'} · ${esc(o.city)}</p>
  <form id="a_trf"><div class="fgrid"><label for="a_t_st">Order status<select id="a_t_st">${statOpts(o.status)}</select></label>
  <label for="a_t_loc">Current parcel location (type any place)<input id="a_t_loc" type="text" list="a_t_places" value="${esc(o.location)}" placeholder="e.g. TCS Multan hub"><datalist id="a_t_places">${PLACES.map(p => `<option value="${esc(p)}">`).join('')}</datalist></label>
  <label for="a_t_date">Expected delivery date<input id="a_t_date" type="date" value="${esc(o.eta_date)}"></label>
  <label for="a_t_time">Expected delivery time<input id="a_t_time" type="time" value="${esc(tm)}"></label>
  ${o.eta_time && !tm ? `<p class="note full" style="margin:-6px 0 0">Earlier time note: ${esc(o.eta_time)}</p>` : ''}
  <label for="a_t_note" class="full">Message for the customer (optional)<textarea id="a_t_note" rows="2" placeholder="Your parcel is with TCS, tracking number 123456">${esc(o.track_note)}</textarea></label></div>
  <p class="note">Saving updates this order only. ${AN.mode === 'supabase' ? (o.email ? 'The customer gets an e-mail about what changed.' : 'This customer gave no e-mail, so no e-mail is sent.') : ''}</p>
  <div class="foot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit" id="a_t_b">Save update</button></div></form>
  <div class="sec"><h4>Tracking history</h4>${histHtml(o)}</div>`);
  $('#a_trf').onsubmit = async e => {
    e.preventDefault(); $('#a_t_b').disabled = true;
    const st = $('#a_t_st').value, loc = $('#a_t_loc').value.trim(), note = $('#a_t_note').value.trim(), d = $('#a_t_date').value, t = $('#a_t_time').value || (tm ? '' : o.eta_time || '');
    const patch = {status: st, location: loc, eta_date: d, eta_time: t, track_note: note, history: hist(o, {status: st, location: loc, note, eta: fmtEta(d, t)})};
    let res; if (await run(async () => { res = await AN.setOrder(o.id, patch); A.O = await AN.orders(); }, 'Update saved')) {
      if (res && res.error) toast('Saved, but the e-mail could not be sent: ' + res.error); else if (res && res.ok) toast('Saved and e-mailed to the customer');
      shell(); editTrack(o.id);
    } else $('#a_t_b').disabled = false;
  };
};
const viewOrder = async id => {
  const o = A.O.find(x => x.id === id); if (!o) return;
  const ps = o.payment_status || 'Cash on delivery', online = ps !== 'Cash on delivery';
  modal(`<h3>Order ${esc(o.order_no)}</h3><div class="fgrid"><div><b>${esc(o.customer_name)}</b><br>${esc(o.phone)}${o.email ? `<br><a href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : ''}<br>${esc(o.address)}, ${esc(o.city)}</div><div><span class="note">Placed</span><br>${date(o.created_at)}<br><span class="note">Tracking ID</span><br><b>${esc(o.order_no)}</b></div></div>
  <div class="scroll" style="margin-top:16px"><table><thead><tr><th>Item</th><th>Size</th><th style="text-align:end">Qty</th><th style="text-align:end">Amount</th></tr></thead><tbody>${(o.items || []).map(i => `<tr><td>${esc(i.name)}</td><td>${esc(i.size)}</td><td class="n">${+i.qty}</td><td class="n">${fmt(i.qty * i.price)}</td></tr>`).join('')}<tr><td colspan="3">Delivery</td><td class="n">${o.delivery ? fmt(o.delivery) : 'Free'}</td></tr><tr><td colspan="3"><b>Total</b></td><td class="n"><b>${fmt(o.total)}</b></td></tr></tbody></table></div>
  <div class="sec"><h4>Payment: ${esc(o.payment)} ${PAYPILL(o)}</h4>${online ? `<div id="a_proof"><p class="note">Loading screenshot…</p></div><p class="note">Check that ${fmt(o.total)} has reached your ${esc(o.payment)} account before you verify.</p><div class="acts" style="justify-content:flex-start">${ps !== 'Verified' ? `<button class="btn em" data-pverify="${esc(o.id)}">Payment received, verify</button>` : ''}${ps !== 'Rejected' ? `<button class="btn red" data-preject="${esc(o.id)}">Payment not received</button>` : ''}${ps !== 'Pending' ? `<button class="btn ghost sm" data-ppend="${esc(o.id)}">Mark as not checked</button>` : ''}</div>` : `<p class="note" style="margin:0">Cash on delivery: collect ${fmt(o.total)} when the parcel is delivered.</p>`}</div>
  <div class="sec"><h4>Tracking: ${esc(STATL[o.status] || o.status)}${o.location ? `, ${esc(o.location)}` : ''}</h4>${histHtml(o)}<div class="foot"><a class="btn ghost" href="https://wa.me/${esc(AN.waDigits(o.phone))}" target="_blank" rel="noopener">WhatsApp customer</a><button class="btn" data-tedit="${esc(o.id)}">Update tracking</button></div></div>`);
  if (online) { const box = $('#a_proof'); try { const u = await AN.proofUrl(o.payment_proof); if (!box.isConnected) return; box.innerHTML = u ? `<a href="${esc(u)}" target="_blank" rel="noopener" title="Open full size"><img class="proof" src="${esc(u)}" alt="Payment screenshot for order ${esc(o.order_no)}"></a>` : '<p class="note">No screenshot was uploaded.</p>'; } catch (x) { box.innerHTML = `<p class="note">Could not open the screenshot: ${esc(x.message)}</p>`; } }
};
const setPay = async (id, ps) => {
  const o = A.O.find(x => x.id === id); if (!o) return;
  const patch = {payment_status: ps, history: hist(o, {status: o.status, location: o.location || '', note: ps === 'Verified' ? 'Payment verified' : ps === 'Rejected' ? 'Payment not received yet' : 'Payment being checked'})};
  if (ps === 'Verified' && (isNew(o) || o.status === 'Payment Pending')) { patch.status = 'Payment Verified'; patch.history[patch.history.length - 1].status = 'Payment Verified'; }
  if (await run(async () => { await AN.setOrder(id, patch); A.O = await AN.orders(); }, ps === 'Verified' ? 'Payment verified' : ps === 'Rejected' ? 'Marked as not received' : 'Marked as not checked')) { shell(); viewOrder(id); }
};

const boot = async () => {
  try { [A.P, A.R, A.V, A.O, A.S, A.AD, A.PG] = await Promise.all([AN.products(true), AN.reviews(true), AN.videos(), AN.orders(), AN.settings(), AN.admins(), AN.pages(true)]); A.MD = null; shell(); }
  catch (x) { login('Could not load data: ' + x.message); }
};

// The phone's back button closes the current admin popup or page first, then the admin panel, never the website.
let pushed = false;
const pushH = () => { if (!pushed) { try { history.pushState({anAdmin: 1}, ''); pushed = true; } catch (e) {} } };
const exit = () => {
  root.hidden = true; document.documentElement.style.overflow = ''; A.user = null; try { AN.signOut(); } catch (e) {}
  try { if (location.hash) history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
  if (pushed) { pushed = false; try { history.back(); } catch (e) {} }
  onClose();
};

const build = () => {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  root = document.createElement('div'); root.id = 'adm'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Admin panel');
  root.innerHTML = '<div id="a_view" style="min-height:100%;display:grid"></div><div class="mov"><div class="mdl" role="dialog" aria-modal="true"></div></div><div class="atoast" role="status"></div>';
  document.body.appendChild(root);
  root.addEventListener('click', async ev => {
    if (ev.target.classList.contains('mov')) { close(); return; }
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.close !== undefined) { close(); return; }
    if (d.exit !== undefined) { exit(); return; }
    if (d.tab) { if (d.tab !== A.tab) A.hist.push(A.tab); A.tab = d.tab; shell(); return; }
    if (d.back !== undefined) { A.tab = A.hist.pop() || 'dash'; shell(); return; }
    if (d.out !== undefined) { if (AN.mode === 'demo') { exit(); return; } await AN.signOut(); A.user = null; login(); return; }
    if (d.seed !== undefined) { b.disabled = true; await run(async () => { await AN.seedProducts(); A.P = await AN.products(true); }, 'Sample products loaded'); shell(); return; }
    if (d.pedit !== undefined) { editProduct(d.pedit); return; }
    if (d.ptog) { const p = A.P.find(x => x.id === d.ptog); await run(async () => { await AN.saveProduct(Object.assign({}, p, {active: p.active === false})); A.P = await AN.products(true); }, p.active === false ? 'Product is live' : 'Product hidden'); shell(); return; }
    if (d.pdel) { const p = A.P.find(x => x.id === d.pdel); if (await ask(`Delete “${p.name}”? Its reviews are deleted too. This cannot be undone.`)) { await run(async () => { await AN.deleteProduct(p.id); [A.P, A.R] = await Promise.all([AN.products(true), AN.reviews(true)]); }, 'Product deleted'); shell(); } return; }
    if (d.oview) { viewOrder(d.oview); return; }
    if (d.tedit) { editTrack(d.tedit); return; }
    if (d.mcopy) { try { await navigator.clipboard.writeText(d.mcopy); toast('Link copied'); } catch (x) { prompt('Copy this link:', d.mcopy); } return; }
    if (d.mdel) { if (await ask(`Delete “${d.mdel}” from the media gallery? Products or pages that use it will lose the picture.`)) { await run(() => AN.mediaDelete(d.mdel), 'File deleted'); A.MD = null; page(); } return; }
    if (d.pgedit !== undefined) { editPage(d.pgedit); return; }
    if (d.pgtog) { const p = A.PG.find(x => x.id === d.pgtog); await run(async () => { await AN.savePage(Object.assign({}, p, {published: !p.published})); A.PG = await AN.pages(true); }, p.published ? 'Page hidden' : 'Page is live'); shell(); return; }
    if (d.pgdel) { const p = A.PG.find(x => x.id === d.pgdel); if (await ask(`Delete the page “${p.title}”? This cannot be undone.`)) { await run(async () => { await AN.deletePage(p.id); A.PG = await AN.pages(true); }, 'Page deleted'); shell(); } return; }
    if (d.pverify) { setPay(d.pverify, 'Verified'); return; }
    if (d.preject) { setPay(d.preject, 'Rejected'); return; }
    if (d.ppend) { setPay(d.ppend, 'Pending'); return; }
    if (d.cedit !== undefined) { editCat(d.cedit); return; }
    if (d.cup) { const l = (A.S.categories || []).slice(), i = +d.cup; [l[i - 1], l[i]] = [l[i], l[i - 1]]; if (await run(() => saveS({categories: l}), 'Order changed')) shell(); return; }
    if (d.cdel) { const c = (A.S.categories || []).find(x => x.id === d.cdel), n = A.P.filter(p => p.category === d.cdel).length; if (await ask(`Delete the category “${c.name}”?${n ? ` ${n} product${n > 1 ? 's use' : ' uses'} it; ${n > 1 ? 'they' : 'it'} will then show only under All products until you choose a new category.` : ''}`)) { if (await run(() => saveS({categories: (A.S.categories || []).filter(x => x.id !== d.cdel)}), 'Category deleted')) shell(); } return; }
    if (d.cfdel !== undefined && d.cfdel !== '') { const l = (A.S.city_fees || []).slice(); const [c] = l.splice(+d.cfdel, 1); if (await run(() => saveS({city_fees: l}), 'Charge for ' + c.city + ' removed')) page(); return; }
    if (d.odel) { if (await ask('Delete this order? This cannot be undone.')) { await run(async () => { await AN.deleteOrder(d.odel); A.O = await AN.orders(); }, 'Order deleted'); shell(); } return; }
    if (d.radd !== undefined) { if (!A.P.length) { toast('Add a product first'); return; } addReview(); return; }
    if (d.rtog) { const r = A.R.find(x => x.id === d.rtog); await run(async () => { await AN.setReview(r.id, {approved: !r.approved}); A.R = await AN.reviews(true); }, r.approved ? 'Review hidden' : 'Review approved'); shell(); return; }
    if (d.rdel) { if (await ask(d.reject ? 'Reject this review? It will be removed and never shown.' : 'Delete this review? This cannot be undone.', d.reject ? 'Reject' : 'Delete')) { await run(async () => { await AN.deleteReview(d.rdel); A.R = await AN.reviews(true); }, 'Review deleted'); shell(); } return; }
    if (d.vdel) { if (await ask('Delete this video from the store?')) { await run(async () => { await AN.deleteVideo(d.vdel); A.V = await AN.videos(); }, 'Video deleted'); shell(); } return; }
    if (d.adel) { if (await ask(`Remove ${d.adel} as an admin? They will no longer be able to open this panel.`, 'Remove')) { await run(async () => { await AN.removeAdmin(d.adel); A.AD = await AN.admins(); }, 'Admin removed'); shell(); } return; }
  });
  root.addEventListener('change', async e => {
    const id = e.target.dataset && e.target.dataset.ostat; if (!id) return;
    const o = A.O.find(x => x.id === id), s = e.target.value;
    await run(async () => { await AN.setOrder(id, {status: s, history: hist(o, {status: s, location: o.location || '', note: ''})}); A.O = await AN.orders(); }, 'Status set to ' + (STATL[s] || s));
    const open = $('.mov').classList.contains('on'); shell(); if (open) viewOrder(id);
  });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('.mov').classList.contains('on')) close(); } });
  window.addEventListener('popstate', () => {
    if (root.hidden || !pushed) return; pushed = false;
    if ($('.mov').classList.contains('on')) { close(); pushH(); return; }
    if (A.user && A.hist.length) { A.tab = A.hist.pop(); shell(); pushH(); return; }
    exit();
  });
};

return {
  async open(cb) {
    if (!root) build();
    onClose = cb || (() => {});
    root.hidden = false; document.documentElement.style.overflow = 'hidden'; A.hist = []; pushH();
    // Live website without Supabase: the panel stays locked until config.js is filled in.
    if (AN.mode === 'demo' && !AN.LOCAL) { view().innerHTML = `<div class="login"><div class="lbox"><h1>Admin is locked</h1><div class="mode">Supabase is not connected yet, so nothing can be saved online. Fill in <b>supabaseUrl</b> and <b>supabaseAnonKey</b> in config.js and upload the website again. Then sign in here with your admin email and password.</div><button type="button" class="lnk" data-exit>Back to the store</button></div></div>`; return; }
    // Preview on this computer only (file or localhost, no Supabase): the panel opens without a password.
    if (AN.mode === 'demo') { try { const ad = await AN.admins(); A.user = {email: (ad[0] || {}).email || 'admin', demo: true}; } catch (x) { A.user = {email: 'admin', demo: true}; } boot(); return; }
    // Always ask for the email and password again: any earlier session is ended first.
    try { await AN.signOut(); } catch (x) {}
    A.user = null; login();
  }
};
})();
