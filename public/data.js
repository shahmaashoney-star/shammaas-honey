// SHAMMAAS HONEY data layer: Supabase when config.js is filled in, otherwise demo mode (this browser only, for local preview).
window.AN = (function () {
  const C = window.ANNAHL_CONFIG || {};
  // No sample products: the shop owner adds real products from the admin panel.
  const SEED = [];
  const OLD_DEMO_IDS = ['sidr','beri','phulai','kalonji','manuka','wild','citrus','comb','ajwa','medjool','sukkari','mabroom','mamra','almond','cashew','pista','walnut','chilgoza','munakka','golden','anjeer','khubani','sunnahbox','eid','iftar'];

  const U = id => 'img/' + id + '.jpg';
  const DEFAULTS = {
    // Brand: changed from Admin > Website & brand settings.
    brand_name: 'SHAMMAAS HONEY', brand_tag: 'Honey, Dates & Dry Fruits', logo: 'img/logo.png',
    tiktok_user: '@shammaasfoods', tiktok_url: 'https://www.tiktok.com/@shammaasfoods',
    announcement: 'Free delivery across Pakistan on orders over Rs 5,000, cash on delivery available',
    phone: '+92 328 1643749', whatsapp: '923281643749', email: '',
    address: 'Kasur, Punjab, Pakistan',
    hours: "Saturday to Thursday, 10 am to 10 pm. Friday after Jumu'ah.",
    free_over: 5000, delivery_fee: 250,
    // Delivery: charge on/off, standard charge, free above, time, and special charges per city.
    delivery_on: true, delivery_time: '2 to 4 working days', city_fees: [],
    // Extra delivery charge for products marked "Hardware product" (once per order).
    hw_on: false, hw_fee: 0,
    // Payment methods. QR codes are uploaded from the admin panel.
    cod_on: true,
    ep_on: true, ep_name: 'SHAMMAAS HONEY', ep_number: 'Till ID 999555585', ep_qr: 'img/easypaisa-qr.png',
    // JazzCash stays off until its QR code is uploaded in the admin panel.
    jc_on: false, jc_name: 'SHAMMAAS HONEY', jc_number: '', jc_qr: '',
    ep_note: 'Send the amount, then upload a screenshot of the payment.', jc_note: 'Send the amount, then upload a screenshot of the payment.',
    // SEO (Admin > SEO settings)
    seo_title: 'SHAMMAAS HONEY | Buy Original Pure Honey, Dates & Dry Fruits Online in Pakistan',
    seo_description: 'SHAMMAAS HONEY (Shammaas Honey & Foods), Kasur: original pure natural honey, premium dates and dry fruits. Order online with delivery across Pakistan. Cash on delivery, Easypaisa and JazzCash.',
    seo_keywords: 'Shammaas Honey, Shammaas Honey and Foods, Shammaas Honey Centre, Shammaas Foods, Shammaas Honey Kasur, pure honey Pakistan, original pure honey, natural honey, premium honey Pakistan, buy pure honey online, honey shop Pakistan, premium dates Pakistan, dry fruits Pakistan',
    // E-mail notifications (Admin > Email notifications). Sent by the Netlify function "notify".
    notify_email: 'shammaasfoods@gmail.com',
    notify: {admin_order: true, admin_proof: true, cust_confirm: true, cust_payment: true, cust_status: true, cust_location: true, cust_eta: true, cust_message: true},
    // Menu (Admin > Menu). Empty = automatic: categories, pages, Track order, Contact.
    menu: [],
    // Categories shown on the store. Add, edit and delete them from the admin panel.
    categories: [
      {id: 'honey', name: 'Honey', image: U('photo-1558642452-9d2a7deb7f62')},
      {id: 'dates', name: 'Dates', image: U('photo-1771231591559-d19c89ad118a')},
      {id: 'nuts', name: 'Nuts', image: U('photo-1608797178974-15b35a64ede9')},
      {id: 'dried', name: 'Dried fruits', image: U('photo-1784043436919-28fd8e17ff3c')},
      {id: 'gifts', name: 'Gift boxes', image: U('photo-1633677491383-b1769a69f157')}
    ]
  };
  // Old placeholder values saved by earlier versions are replaced by the new brand defaults.
  const OLD = {phone: '0300 555 0123', whatsapp: '923005550123', email: 'salam@an-nahl.example', address: 'Shop 14, Honey Market, Saddar, Peshawar', ep_name: 'An-Nahl Honey', ep_number: '0300 555 0123', jc_name: 'An-Nahl Honey', jc_number: '0300 555 0123'};
  const fixOld = s => { s = Object.assign({}, s); if (s.ep_name !== OLD.ep_name && s.phone !== OLD.phone) return s; for (const k in OLD) if (s[k] === OLD[k]) delete s[k]; if (!s.ep_qr) delete s.ep_qr; if (!s.jc_qr) delete s.jc_on; return s; };
  // Demo mode (no Supabase) is allowed only for previewing on this computer, never on the live domain.
  const LOCAL = !/^https?:$/.test(location.protocol) || /^(localhost|127\.0\.0\.1|\[::1\]|.*\.localhost)$/.test(location.hostname);
  const CATS = [['honey','Honey'],['dates','Dates'],['nuts','Nuts'],['dried','Dried fruits'],['gifts','Gift boxes']];

  const sb = (C.supabaseUrl && C.supabaseAnonKey && window.supabase) ? window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey) : null;
  const mode = sb ? 'supabase' : 'demo';
  const ok = r => { if (r.error) throw new Error(r.error.message); return r.data; };
  const clone = o => JSON.parse(JSON.stringify(o));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2));
  const LS = {
    get(k, d) { try { const v = localStorage.getItem('annahl_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('annahl_' + k, JSON.stringify(v)); } catch (e) { throw new Error('Browser storage is full. Use smaller photos or connect Supabase.'); } }
  };
  const now = () => new Date().toISOString();
  // Sample products from earlier demo versions are dropped from this browser's saved list.
  const lp = () => (LS.get('products', null) || []).filter(p => !OLD_DEMO_IDS.includes(p.id));
  const slug = s => (s || 'item').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'item';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };
  const checkPw = p => { if (String(p || '').length < 8) throw new Error('Password must be at least 8 characters.'); };
  const hashPw = async (email, pw) => {
    const s = 'annahl:' + email.toLowerCase() + ':' + pw;
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return 'f' + h.toString(16); }
  };
  const DEMO_EMAIL = String(C.demoAdminEmail || 'demo@annahl.com').trim().toLowerCase();
  const ensureDemo = async () => {
    if (sb || LS.get('admins', []).length) return;
    LS.set('admins', [{email: DEMO_EMAIL, hash: await hashPw(DEMO_EMAIL, C.demoAdminPassword || 'Nahl@12345'), created_at: now()}]);
  };
  const resize = f => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => { const i = new Image(); i.onload = () => { const s = Math.min(1, 900 / Math.max(i.width, i.height)); const c = document.createElement('canvas'); c.width = Math.round(i.width * s); c.height = Math.round(i.height * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); res(/png|webp|gif/.test(f.type) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .8)); }; i.onerror = () => rej(new Error('That file is not an image')); i.src = r.result; };
    r.onerror = () => rej(new Error('Could not read the file')); r.readAsDataURL(f);
  });

  return {
    mode, LOCAL, SEED, DEFAULTS, CATS, esc, ytId, uid,
    // WhatsApp: any written form of the number becomes the wa.me link (0328… or +92 328… → 92328…).
    waDigits(n) { let d = String(n || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '92' + d.slice(1); if (d.startsWith('3') && d.length === 10) d = '92' + d; return d; },
    waLink(n) { const d = this.waDigits(n); return d ? 'https://wa.me/' + d : ''; },
    waShow(n) { const d = this.waDigits(n); return d.startsWith('92') && d.length === 12 ? '+92 ' + d.slice(2, 5) + ' ' + d.slice(5) : (d ? '+' + d : ''); },
    tiktokLink(u, url) { if (url) return url; const h = String(u || '').trim().replace(/^@/, ''); return h ? 'https://www.tiktok.com/@' + h : ''; },
    async products(all) {
      if (sb) { let q = sb.from('products').select('*').order('sort').order('created_at'); if (!all) q = q.eq('active', true); return ok(await q); }
      const a = lp(); return all ? a : a.filter(p => p.active !== false);
    },
    async saveProduct(p) {
      p = clone(p); if (!p.id) p.id = slug(p.name) + '-' + Math.random().toString(36).slice(2, 6);
      if (sb) return ok(await sb.from('products').upsert(p).select().single());
      const a = lp(), i = a.findIndex(x => x.id === p.id); if (i < 0) { p.sort = a.length; a.push(p); } else a[i] = p; LS.set('products', a); return p;
    },
    async deleteProduct(id) {
      if (sb) return ok(await sb.from('products').delete().eq('id', id));
      LS.set('products', lp().filter(p => p.id !== id)); LS.set('reviews', LS.get('reviews', []).filter(r => r.product_id !== id));
    },
    async seedProducts() { if (sb) return ok(await sb.from('products').upsert(clone(SEED))); LS.set('products', clone(SEED)); },
    async reviews(all) {
      if (sb) { let q = sb.from('reviews').select('*').order('created_at', {ascending: false}); if (!all) q = q.eq('approved', true); return ok(await q); }
      const a = LS.get('reviews', []).sort((x, y) => y.created_at.localeCompare(x.created_at)); return all ? a : a.filter(r => r.approved);
    },
    async addReview(r) {
      r = Object.assign({approved: false}, r);
      if (sb) { return ok(await sb.from('reviews').insert(r)); }
      const a = LS.get('reviews', []); a.push(Object.assign({id: uid(), created_at: now()}, r)); LS.set('reviews', a);
    },
    async setReview(id, patch) {
      if (sb) return ok(await sb.from('reviews').update(patch).eq('id', id));
      LS.set('reviews', LS.get('reviews', []).map(r => r.id === id ? Object.assign(r, patch) : r));
    },
    async deleteReview(id) {
      if (sb) return ok(await sb.from('reviews').delete().eq('id', id));
      LS.set('reviews', LS.get('reviews', []).filter(r => r.id !== id));
    },
    async videos() {
      if (sb) return ok(await sb.from('videos').select('*').order('created_at', {ascending: false}));
      return LS.get('videos', []).sort((x, y) => y.created_at.localeCompare(x.created_at));
    },
    async addVideo(v) {
      if (sb) return ok(await sb.from('videos').insert(v));
      const a = LS.get('videos', []); a.push(Object.assign({id: uid(), created_at: now()}, v)); LS.set('videos', a);
    },
    async deleteVideo(id) {
      if (sb) return ok(await sb.from('videos').delete().eq('id', id));
      LS.set('videos', LS.get('videos', []).filter(v => v.id !== id));
    },
    async settings() {
      if (sb) { const r = ok(await sb.from('settings').select('data').eq('id', 1).maybeSingle()); return Object.assign({}, DEFAULTS, fixOld(r && r.data)); }
      return Object.assign({}, DEFAULTS, fixOld(LS.get('settings', {})));
    },
    async saveSettings(s) {
      if (sb) return ok(await sb.from('settings').upsert({id: 1, data: s}));
      LS.set('settings', s);
    },
    async placeOrder(o) {
      if (!sb && !LOCAL) throw new Error('Online ordering is being set up. Please order on WhatsApp for now.');
      const mk = () => Object.assign({email: '', location: '', eta_date: '', eta_time: '', track_note: '', payment_status: 'Cash on delivery', payment_proof: ''}, o, {
        order_no: 'SH-' + String(Math.floor(100000 + Math.random() * 900000)), status: 'Order Received',
        history: [{at: now(), status: 'Order Received', location: '', note: 'Order received'}]
      });
      if (sb) {
        // A new order number is tried if the random one is already taken.
        for (let i = 0; i < 4; i++) { const n = mk(); const r = await sb.from('orders').insert(n); if (!r.error) { this.notify({type: 'order', order_no: n.order_no}); return n; } if (!/duplicate|unique/i.test(r.error.message)) throw new Error(r.error.message); }
        throw new Error('Please try again.');
      }
      o = mk();
      const a = LS.get('orders', []); a.push(Object.assign({id: uid(), created_at: now()}, o)); LS.set('orders', a); return o;
    },
    async orders() {
      if (sb) return ok(await sb.from('orders').select('*').order('created_at', {ascending: false}));
      return LS.get('orders', []).sort((x, y) => y.created_at.localeCompare(x.created_at));
    },
    async setOrder(id, patch) {
      // The customer's e-mail is sent only after the database update has succeeded.
      if (sb) { patch = Object.assign({updated_at: now()}, patch); ok(await sb.from('orders').update(patch).eq('id', id)); return this.notify({type: 'update', order_id: id}); }
      LS.set('orders', LS.get('orders', []).map(o => o.id === id ? Object.assign(o, patch) : o));
    },
    async deleteOrder(id) {
      if (sb) return ok(await sb.from('orders').delete().eq('id', id));
      LS.set('orders', LS.get('orders', []).filter(o => o.id !== id));
    },
    // Customer tracking: the tracking ID plus the last 4 digits of the order's mobile number.
    async track(no, phone) {
      no = String(no || '').trim().toUpperCase(); const d4 = s => String(s || '').replace(/\D/g, '').slice(-4);
      if (!no) throw new Error('Enter your tracking ID.');
      if (d4(phone).length < 4) throw new Error('Enter the mobile number you used for the order.');
      if (sb) return ok(await sb.rpc('track_order', {p_no: no, p_phone: String(phone)})) || null;
      const o = LS.get('orders', []).find(x => String(x.order_no).toUpperCase() === no && d4(x.phone) === d4(phone));
      return o ? clone(o) : null;
    },
    // Payment screenshot from a customer. Supabase: private "payments" bucket, only admins can open it.
    async uploadProof(file) {
      if (!file || !file.type.startsWith('image/')) throw new Error('The payment screenshot must be a picture.');
      if (sb) {
        const path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ((file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg');
        ok(await sb.storage.from('payments').upload(path, file, {upsert: false}));
        return 'payments/' + path;
      }
      return resize(file);
    },
    // Built-in photos: in the single-file version they are stored inside the page (window.ANNAHL_IMG).
    src(s) { const m = /^img\/([\w-]+)\.(?:jpg|png)$/.exec(s || ''); return (m && window.ANNAHL_IMG && window.ANNAHL_IMG[m[1]]) || s; },
    async proofUrl(v) {
      if (!v || /^(data:|https?:)/.test(v)) return v;
      if (!sb) return '';
      const r = ok(await sb.storage.from('payments').createSignedUrl(v.replace(/^payments\//, ''), 3600)); return r.signedUrl;
    },
    async upload(file) {
      if (sb) {
        const path = Date.now() + '-' + file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
        ok(await sb.storage.from('media').upload(path, file, {cacheControl: '3600', upsert: false}));
        return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
      }
      if (!file.type.startsWith('image/')) throw new Error('Video upload needs Supabase. In demo mode paste a YouTube link instead.');
      return resize(file);
    },
    // ---------- E-mail notifications (Netlify function, only on the live website) ----------
    async notify(body) {
      if (!sb || LOCAL) return {skipped: true};
      try {
        const h = {'Content-Type': 'application/json'};
        const s = (await sb.auth.getSession()).data.session; if (s) h.Authorization = 'Bearer ' + s.access_token;
        const r = await fetch('/.netlify/functions/notify', {method: 'POST', headers: h, body: JSON.stringify(body), keepalive: true});
        return await r.json().catch(() => ({}));
      } catch (e) { return {error: e.message}; }
    },
    // ---------- Website pages ----------
    async pages(all) {
      if (sb) { let q = sb.from('pages').select('*').order('sort').order('created_at'); if (!all) q = q.eq('published', true); return ok(await q); }
      const a = LS.get('pages', []); return all ? a : a.filter(p => p.published !== false);
    },
    async savePage(p) {
      p = clone(p); p.updated_at = now();
      if (sb) { if (!p.id) delete p.id; return ok(await sb.from('pages').upsert(p).select().single()); }
      const a = LS.get('pages', []); if (!p.id) { p.id = uid(); p.created_at = now(); a.push(p); } else { const i = a.findIndex(x => x.id === p.id); a[i] = p; } LS.set('pages', a); return p;
    },
    async deletePage(id) {
      if (sb) return ok(await sb.from('pages').delete().eq('id', id));
      LS.set('pages', LS.get('pages', []).filter(p => p.id !== id));
    },
    // ---------- Media gallery (Supabase Storage "media") ----------
    async mediaList() {
      if (!sb) return LS.get('media', []);
      const r = ok(await sb.storage.from('media').list('', {limit: 500, sortBy: {column: 'created_at', order: 'desc'}}));
      return r.filter(f => f.name && !f.name.startsWith('.')).map(f => ({name: f.name, url: sb.storage.from('media').getPublicUrl(f.name).data.publicUrl, type: (f.metadata && f.metadata.mimetype) || '', size: (f.metadata && f.metadata.size) || 0, created_at: f.created_at}));
    },
    async mediaAdd(file) {
      const url = await this.upload(file);
      if (!sb) { const a = LS.get('media', []); a.unshift({name: file.name, url, type: file.type, size: file.size, created_at: now()}); LS.set('media', a); }
      return url;
    },
    async mediaDelete(name) {
      if (sb) return ok(await sb.storage.from('media').remove([name]));
      LS.set('media', LS.get('media', []).filter(m => m.name !== name));
    },
    // ---------- Admin accounts ----------
    // Supabase: passwords live in Supabase Auth, the admin list in the admins table.
    // Demo: admins and hashed passwords live in this browser only.
    async signIn(email, password) {
      await ensureDemo();
      email = String(email || '').trim().toLowerCase();
      if (!email || !password) throw new Error('Enter your email and password.');
      if (sb) {
        const r = await sb.auth.signInWithPassword({email, password});
        if (r.error) throw new Error(/invalid/i.test(r.error.message) ? 'Wrong email or password.' : r.error.message);
        const s = await this.session();
        if (!s) { await sb.auth.signOut(); throw new Error('This account is not on the admin list.'); }
        return s;
      }
      const a = LS.get('admins', []).find(x => x.email === email);
      if (!a || a.hash !== await hashPw(email, password)) throw new Error('Wrong email or password.');
      try { sessionStorage.setItem('annahl_admin', email); } catch (e) {}
      return {email, demo: true};
    },
    async setupPassword(email, password) {
      // Supabase: an admin added by email creates their own password here.
      email = String(email || '').trim().toLowerCase(); checkPw(password);
      if (!sb) throw new Error('In demo mode the owner sets the password when adding an admin.');
      const r = ok(await sb.auth.signUp({email, password}));
      if (r.session) { const s = await this.session(); if (!s) { await sb.auth.signOut(); throw new Error('This email is not on the admin list. Ask the owner to add it first.'); } return s; }
      return {confirm: true};
    },
    async session() {
      if (sb) {
        const {data} = await sb.auth.getSession(); if (!data.session) return null;
        const r = await sb.from('admins').select('email').eq('email', data.session.user.email.toLowerCase()).limit(1);
        return (r.data && r.data.length) ? {email: data.session.user.email} : null;
      }
      await ensureDemo();
      let e = null; try { e = sessionStorage.getItem('annahl_admin'); } catch (x) {}
      return e && LS.get('admins', []).some(a => a.email === e) ? {email: e, demo: true} : null;
    },
    async signOut() {
      if (sb) return sb.auth.signOut();
      try { sessionStorage.removeItem('annahl_admin'); } catch (e) {}
    },
    async admins() {
      if (sb) return ok(await sb.from('admins').select('email, created_at').order('created_at'));
      await ensureDemo();
      return LS.get('admins', []).map(a => ({email: a.email, created_at: a.created_at}));
    },
    async addAdmin(email, password) {
      email = String(email || '').trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Enter a valid email.');
      if (sb) return ok(await sb.from('admins').insert({email}));
      checkPw(password);
      const a = LS.get('admins', []); if (a.some(x => x.email === email)) throw new Error('This email is already an admin.');
      a.push({email, hash: await hashPw(email, password), created_at: now()}); LS.set('admins', a);
    },
    async removeAdmin(email) {
      const list = await this.admins(); if (list.length <= 1) throw new Error('You cannot remove the last admin.');
      if (sb) return ok(await sb.from('admins').delete().eq('email', email));
      LS.set('admins', LS.get('admins', []).filter(a => a.email !== email));
    },
    async changePassword(email, password) {
      checkPw(password);
      if (sb) return ok(await sb.auth.updateUser({password}));
      const h = await hashPw(email, password);
      LS.set('admins', LS.get('admins', []).map(a => a.email === email ? Object.assign(a, {hash: h}) : a));
    }
  };
})();