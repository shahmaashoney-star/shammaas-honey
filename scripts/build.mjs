// Netlify build: puts the public Supabase details and the live website address into the website files.
// Values come from Netlify environment variables (Site configuration > Environment variables).
import {readFileSync, writeFileSync} from 'node:fs';

const url = (process.env.URL || '').replace(/\/$/, '');                // Netlify: the site's main address (your .com once connected)
const sbUrl = process.env.SUPABASE_URL || '', sbAnon = process.env.SUPABASE_ANON_KEY || '';

if (sbUrl && sbAnon) {
  writeFileSync('public/config.js', `// Written by the Netlify build from environment variables.\nwindow.ANNAHL_CONFIG = ${JSON.stringify({supabaseUrl: sbUrl, supabaseAnonKey: sbAnon})};\n`);
  console.log('config.js: Supabase connected');
} else console.log('config.js: SUPABASE_URL / SUPABASE_ANON_KEY not set, keeping the file as it is');

if (url) {
  const f = 'public/index.html';
  writeFileSync(f, readFileSync(f, 'utf8').split('https://www.YOUR-DOMAIN.com').join(url));
  console.log('index.html: site address set to ' + url);
}
