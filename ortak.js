'use strict';
const hazir = !!(window.AYAR.adres && window.AYAR.anahtar);
// Örnek hesapla girildiyse veya veritabanı bağlı değilse uydurma veriler kullanılır.
const db = hazir && !DENEME.acik() ? supabase.createClient(window.AYAR.adres, window.AYAR.anahtar) : DENEME.db;

const $ = (id) => document.getElementById(id);

// Metinleri her zaman düz yazı olarak basar; veritabanından gelen hiçbir şey HTML olarak çalışmaz.
function el(etiket, ozellik = {}, ...cocuk) {
  const n = document.createElement(etiket);
  for (const [k, v] of Object.entries(ozellik)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== null && v !== undefined && v !== false) n.setAttribute(k, v);
  }
  n.append(...cocuk.filter((c) => c !== null && c !== undefined));
  return n;
}
const tl = (n) => Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' TL';
const gun = (t) => t.split('-').reverse().join('.');

function hataMetni(e) {
  const m = (e && e.message) || '';
  if (/invalid login/i.test(m)) return 'Kullanıcı adı veya parola hatalı.';
  if (/rate limit|too many/i.test(m)) return 'Çok sık denendi. Biraz bekleyip yeniden deneyin.';
  if (/duplicate key/i.test(m)) return 'Bu kayıt zaten var.';
  if (/fetch|network/i.test(m)) return 'Sunucuya ulaşılamadı. Bağlantınızı kontrol edin.';
  if (/check constraint/i.test(m)) return 'Bilgilerden biri eksik ya da çok uzun.';
  if (/^[A-ZÇĞİÖŞÜ][^_]*$/.test(m) && /[çğıöşüÇĞİÖŞÜ]|yok$/.test(m)) return m + '.';
  return 'İşlem tamamlanamadı. Yeniden deneyin.';
}
async function sor(istek) {
  const { data, error } = await istek;
  if (error) throw error;
  return data;
}
function bildir(kutu, metin, geri) {
  kutu.replaceChildren(el('span', {}, metin), ...(geri ? [el('button', { type: 'button', class: 'metin-dugme', onclick: geri }, 'Geri al')] : []));
  kutu.hidden = !metin;
}
// Düğmeyi işlem bitene kadar kilitler, hatayı ekrana yazar.
async function calistir(dugme, kutu, is) {
  dugme.disabled = true;
  try { await is(); } catch (e) { bildir(kutu, hataMetni(e)); } finally { dugme.disabled = false; }
}
async function oturumGerekli() {
  const { data } = await db.auth.getSession();
  if (!data.session) { location.replace('giris.html'); return null; }
  if (DENEME.acik()) document.body.prepend(el('div', { class: 'taslak' }, 'Örnek hesap: bilgiler uydurmadır. Değişiklikleriniz yalnızca bu sekmede görünür, sekme kapanınca silinir.'));
  return data.session.user;
}
const yoneticiMi = () => sor(db.rpc('yonetici_mi'));
async function cikis() { await db.auth.signOut(); location.replace('giris.html'); }

function sekmeler(kap, liste, acilinca) {
  const ac = (k) => {
    for (const [id] of liste) {
      $('d-' + id).setAttribute('aria-pressed', String(id === k));
      $('b-' + id).hidden = id !== k;
    }
    if (acilinca) acilinca(k);
  };
  kap.replaceChildren(...liste.map(([id, ad]) => el('button', { type: 'button', id: 'd-' + id, onclick: () => ac(id) }, ad)));
  ac(liste[0][0]);
}

const haberTarihi = (x) => new Date(x.tarih + 'T12:00').toLocaleDateString('tr-TR', x.gun_belli === false ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' });
const haberBaglantisi = (x, sinif) => x.baglanti && x.baglanti.startsWith('https://')
  ? el('a', { href: x.baglanti, rel: 'noopener', class: sinif }, x.baglanti_yazi || (/instagram\.com/.test(x.baglanti) ? "Instagram'da gör" : 'Kaynağı gör')) : null;
const mansette = (x) => x.manset && x.hedef === 'herkes' && (!x.manset_bitis || new Date(x.manset_bitis) > new Date());
// Fotoğrafı henüz olmayan haberlerin kapak yazıları: üst satır, büyük yazı, renk (1 kırmızı, 2 lacivert, 3 pembe).
const kapaklar = {
  'mehmet-ata-ozturk': ['Genel Müdürlük ziyareti', 'Eğitim, Araştırma ve Koordinasyon', 2],
  'enes-efendioglu': ['Genel Müdürlük ziyareti', 'Gençlik Hizmetleri', 1],
  'kadinlar-gunu': ['Dünya Kadınlar Günü', '8 Mart', 3],
  'hamza-yerlikaya': ['Bakan Yardımcısı', 'Hamza Yerlikaya', 2],
  'safa-kocoglu-gursoy': ['Bakan Yardımcısı', 'Safa Koçoğlu Gürsoy', 1],
  'enes-eminoglu': ['Bakan Yardımcısı', 'Enes Eminoğlu', 2],
  'veli-ozan-cakir': ['Genel Müdürlük ziyareti', 'Spor Hizmetleri', 3],
  'devlet-denetleme': ['Kurum ziyareti', 'Devlet Denetleme Kurulu', 2],
  'personel-prensipler': ['Cumhurbaşkanlığı ziyareti', 'Personel ve Prensipler', 1],
  'destek-mali': ['Cumhurbaşkanlığı ziyareti', 'Destek ve Mali Hizmetler', 3],
};
function haberKutusu(x) {
  // Fotoğraf gorseller klasörüne eklenince kendiliğinden görünür, yoksa logolu kapak çıkar.
  const k = kapaklar[Object.keys(kapaklar).find((a) => (x.gorsel || '').includes(a))] || (/kuruldu/.test(x.baslik) ? ['Kuruluş', '28 Kasım 2025', 1] : null);
  const bos = () => el('div', { class: 'haber-bos' + (k ? ' yazili r' + k[2] : ''), 'aria-hidden': 'true' }, el('img', { src: 'logo.png', alt: '' }), k ? el('span', {}, k[0]) : null, k ? el('b', {}, k[1]) : null);
  const foto = x.gorsel ? el('img', { src: 'gorseller/' + x.gorsel, alt: '', onerror: (o) => o.target.replaceWith(bos()) }) : bos();
  return el('article', { class: 'haber' }, foto, el('div', { class: 'haber-yazi' },
    el('span', { class: 'tarih' }, haberTarihi(x) + (x.hedef === 'uyeler' ? ', üyelere özel' : '')), el('h3', {}, x.baslik), el('p', {}, x.metin), haberBaglantisi(x, '')));
}
