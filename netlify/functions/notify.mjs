// SHAMMAAS HONEY e-mail notifications (Netlify function).
// Called by the website AFTER an order is saved, or after an admin saves an order update.
// Secrets come from Netlify environment variables, never from the website code:
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SMTP_USER, SMTP_PASS (Gmail app password), optional SMTP_HOST, SMTP_PORT.
import nodemailer from 'nodemailer';

const SB = (process.env.SUPABASE_URL || '').replace(/\/$/, ''), KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const json = (b, s = 200) => new Response(JSON.stringify(b), {status: s, headers: {'Content-Type': 'application/json'}});
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const rs = n => 'Rs ' + Math.round(+n || 0).toLocaleString('en-US');
const NOTIFY_DEFAULT = {admin_order: true, admin_proof: true, cust_confirm: true, cust_payment: true, cust_status: true, cust_location: true, cust_eta: true, cust_message: true};

async function db(path, opt = {}) {
  const r = await fetch(`${SB}/rest/v1/${path}`, {...opt, headers: {apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', Prefer: 'return=representation', ...(opt.headers || {})}});
  const t = await r.text(); if (!r.ok) throw new Error(`db ${r.status}: ${t}`); return t ? JSON.parse(t) : null;
}
async function settings() {
  const r = await db('settings?id=eq.1&select=data'); const d = (r && r[0] && r[0].data) || {};
  return {brand: d.brand_name || 'SHAMMAAS HONEY', admin: d.notify_email || 'shammaasfoods@gmail.com', on: Object.assign({}, NOTIFY_DEFAULT, d.notify || {}), wa: d.whatsapp || '923281643749'};
}
// Reserve an e-mail before sending, so the same e-mail can never go out twice.
async function reserve(order_id, event_key, kind, to_email, snapshot) {
  const r = await db('notifications?on_conflict=order_id,event_key', {method: 'POST', headers: {Prefer: 'return=representation,resolution=ignore-duplicates'}, body: JSON.stringify({order_id, event_key, kind, to_email, snapshot})});
  return r && r.length ? r[0] : null;
}
const unreserve = id => db(`notifications?id=eq.${id}`, {method: 'DELETE'}).catch(() => {});
async function proofLink(p) {
  if (!p || !p.startsWith('payments/')) return '';
  const r = await fetch(`${SB}/storage/v1/object/sign/${p}`, {method: 'POST', headers: {apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json'}, body: JSON.stringify({expiresIn: 60 * 60 * 24 * 7})});
  const j = await r.json().catch(() => ({})); return j.signedURL ? `${SB}/storage/v1${j.signedURL}` : '';
}
let tx;
async function send(to, subject, html) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) throw new Error('E-mail is not set up: add SMTP_USER and SMTP_PASS in Netlify');
  tx = tx || nodemailer.createTransport({host: process.env.SMTP_HOST || 'smtp.gmail.com', port: +(process.env.SMTP_PORT || 465), secure: +(process.env.SMTP_PORT || 465) === 465, auth: {user: process.env.SMTP_USER, pass: process.env.SMTP_PASS}});
  return tx.sendMail({from: `"${process.env.MAIL_FROM_NAME || 'SHAMMAAS HONEY'}" <${process.env.SMTP_USER}>`, to, subject, html});
}
const shell = (brand, title, body) => `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e0d0;border-radius:12px;overflow:hidden"><div style="background:#0c4636;color:#fff;padding:16px 20px;font-size:20px;font-weight:bold">${esc(brand)}</div><div style="padding:20px;color:#1d2a25;font-size:15px;line-height:1.5"><h2 style="margin:0 0 12px;font-size:20px">${esc(title)}</h2>${body}</div></div>`;
const row = (k, v) => v ? `<tr><td style="padding:4px 12px 4px 0;color:#667">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>` : '';
const itemsTable = o => `<table style="border-collapse:collapse;width:100%;margin:12px 0">${(o.items || []).map(i => `<tr><td style="padding:6px 0;border-bottom:1px solid #eee">${esc(i.name)} (${esc(i.size)}) × ${+i.qty}</td><td style="text-align:right;border-bottom:1px solid #eee">${rs(i.qty * i.price)}</td></tr>`).join('')}<tr><td style="padding:6px 0">Delivery</td><td style="text-align:right">${o.delivery ? rs(o.delivery) : 'Free'}</td></tr><tr><td style="padding:6px 0"><b>Total</b></td><td style="text-align:right"><b>${rs(o.total)}</b></td></tr></table>`;
const fday = s => { if (!s) return ''; const d = new Date(s + 'T00:00'); return isNaN(d) ? s : d.toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}); };
const ftime = s => { const m = /^(\d\d):(\d\d)/.exec(s || ''); if (!m) return s || ''; const h = +m[1]; return `${(h % 12) || 12}:${m[2]} ${h < 12 ? 'am' : 'pm'}`; };
const snap = o => ({status: o.status || '', payment_status: o.payment_status || '', location: o.location || '', eta_date: o.eta_date || '', eta_time: o.eta_time || '', track_note: o.track_note || ''});
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };

async function onOrder(order_no, site) {
  const r = await db(`orders?order_no=eq.${encodeURIComponent(order_no)}&select=*`); const o = r && r[0];
  if (!o) return json({error: 'order not found'}, 404);
  if (Date.now() - new Date(o.created_at).getTime() > 2 * 3600e3) return json({skipped: 'old order'});
  const S = await settings(), out = {};
  const res = await reserve(o.id, 'created', 'order', S.admin, snap(o)); if (!res) return json({skipped: 'already sent'});
  try {
    const proof = await proofLink(o.payment_proof), online = o.payment_status === 'Pending';
    const details = `<table>${row('Order number', o.order_no)}${row('Customer', o.customer_name)}${row('Phone', o.phone)}${row('E-mail', o.email)}${row('City', o.city)}${row('Address', o.address)}${row('Payment method', o.payment)}${row('Payment status', o.payment_status)}${row('Placed', new Date(o.created_at).toLocaleString('en-GB', {timeZone: 'Asia/Karachi'}))}</table>${itemsTable(o)}`;
    if (S.on.admin_order || (online && S.on.admin_proof)) {
      const subj = `New order ${o.order_no}: ${rs(o.total)}, ${o.payment}${online && proof ? ' (payment screenshot uploaded)' : ''}`;
      const pr = online ? (proof ? `<p><b>Payment screenshot uploaded.</b> <a href="${proof}">Open the screenshot</a> (link works for 7 days), then verify it in the admin panel.</p>` : '<p>No payment screenshot was attached.</p>') : '<p>Cash on delivery.</p>';
      await send(S.admin, subj, shell(S.brand, 'New order received', details + pr + `<p><a href="${site}">Open the admin panel</a> (Admin button on the website).</p>`)); out.admin = true;
    }
    if (o.email && S.on.cust_confirm) {
      await send(o.email, `Order confirmed: ${o.order_no}, ${S.brand}`, shell(S.brand, `JazakAllahu khairan, ${o.customer_name}`, `<p>We have received your order. Your tracking ID is <b style="font-size:18px">${esc(o.order_no)}</b>.</p>${itemsTable(o)}<p>${online ? 'We will check your payment screenshot and confirm.' : 'We will call you to confirm.'}</p><p>Track your order any time on <a href="${site}#track">our website</a> with this ID and your mobile number, or message us on <a href="https://wa.me/${esc(S.wa)}">WhatsApp</a>.</p>`)); out.customer = true;
    }
    return json({ok: true, sent: out});
  } catch (e) { if (!out.admin && !out.customer) await unreserve(res.id); return json({error: e.message}, 500); }
}

async function onUpdate(order_id, site) {
  const r = await db(`orders?id=eq.${encodeURIComponent(order_id)}&select=*`); const o = r && r[0];
  if (!o) return json({error: 'order not found'}, 404);
  const last = await db(`notifications?order_id=eq.${o.id}&select=snapshot&order=created_at.desc&limit=1`);
  const prev = (last && last[0] && last[0].snapshot) || {}, cur = snap(o), S = await settings();
  const ch = k => (prev[k] || '') !== cur[k], kinds = [];
  if (ch('payment_status') && ['Verified', 'Rejected'].includes(cur.payment_status)) kinds.push('payment');
  if (ch('status')) kinds.push('status');
  if (ch('location') && cur.location) kinds.push('location');
  if ((ch('eta_date') || ch('eta_time')) && (cur.eta_date || cur.eta_time)) kinds.push('eta');
  if (ch('track_note') && cur.track_note) kinds.push('message');
  if (!kinds.length) return json({skipped: 'nothing new'});
  const want = kinds.filter(k => S.on['cust_' + k]);
  const res = await reserve(o.id, 'u:' + hash(JSON.stringify(cur)), kinds.join(','), o.email || '', cur); if (!res) return json({skipped: 'already sent'});
  if (!o.email || !want.length) return json({skipped: o.email ? 'turned off in settings' : 'no customer e-mail'});
  try {
    const head = kinds.includes('payment') ? (cur.payment_status === 'Verified' ? 'Your payment is verified' : 'We could not find your payment') : `Your order is now: ${cur.status}`;
    const body = `<p>Assalamu alaikum ${esc(o.customer_name)},</p>${kinds.includes('payment') && cur.payment_status === 'Rejected' ? '<p>Please check your payment and send the screenshot again on WhatsApp.</p>' : ''}<table>${row('Order number', o.order_no)}${row('Status', cur.status)}${row('Payment', cur.payment_status)}${row('Parcel is now at', cur.location)}${row('Expected delivery date', fday(cur.eta_date))}${row('Expected time', ftime(cur.eta_time))}</table>${cur.track_note ? `<p style="background:#fbf6e8;padding:10px 12px;border-radius:8px"><b>Message from ${esc(S.brand)}:</b> ${esc(cur.track_note)}</p>` : ''}<p>Track your order on <a href="${site}#track">our website</a> or message us on <a href="https://wa.me/${esc(S.wa)}">WhatsApp</a>.</p>`;
    await send(o.email, `${head}: ${o.order_no}, ${S.brand}`, shell(S.brand, head, body));
    return json({ok: true, sent: {customer: true, kinds}});
  } catch (e) { await unreserve(res.id); return json({error: e.message}, 500); }
}

async function isAdmin(req) {
  const t = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, ''); if (!t) return false;
  const u = await fetch(`${SB}/auth/v1/user`, {headers: {apikey: KEY, Authorization: `Bearer ${t}`}}); if (!u.ok) return false;
  const email = ((await u.json()).email || '').toLowerCase(); if (!email) return false;
  const a = await db(`admins?email=eq.${encodeURIComponent(email)}&select=email`); return !!(a && a.length);
}

export default async req => {
  if (req.method !== 'POST') return json({error: 'POST only'}, 405);
  if (!SB || !KEY) return json({error: 'Supabase is not set up in Netlify'}, 500);
  let b; try { b = await req.json(); } catch (e) { return json({error: 'bad request'}, 400); }
  const site = (process.env.URL || new URL(req.url).origin).replace(/\/$/, '') + '/';
  try {
    if (b.type === 'order' && b.order_no) return await onOrder(String(b.order_no), site);
    if (!(await isAdmin(req))) return json({error: 'admins only'}, 401);
    if (b.type === 'update' && b.order_id) return await onUpdate(String(b.order_id), site);
    if (b.type === 'test') { const S = await settings(); await send(b.to || S.admin, `Test e-mail from ${S.brand}`, shell(S.brand, 'E-mail notifications work', '<p>This is a test from your website admin panel.</p>')); return json({ok: true}); }
    return json({error: 'unknown type'}, 400);
  } catch (e) { return json({error: e.message}, 500); }
};
