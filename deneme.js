'use strict';
// Herkese açık örnek hesaplar. Veritabanına hiç bağlanmaz: tüm veriler uydurmadır,
// değişiklikler yalnızca açık sekmede durur ve sekme kapanınca silinir.
const DENEME = (() => {
  const HESAP = { deneme: { id: 'k-deneme', parola: 'deneme' }, admin: { id: 'k-admin', parola: 'admin' } };
  const oku = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } };
  const yaz = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* gizli pencere */ } };
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const iki = (n) => String(n).padStart(2, '0');
  const bugun = () => { const d = new Date(); return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); };
  const aylik = (y, tutar, ilk) => AY.map((ad, i) => ({ id: ilk + i, yil: y, ad, bas: y + '-' + iki(i + 1) + '-01', bitis: y + '-' + iki(i + 1) + '-' + new Date(y, i + 1, 0).getDate(), tutar }));

  function ilkVeri() {
    const kisi = [['Deneme Üye', 'Gençlik Hizmetleri', 10], ['Ada Taslak', 'Spor Hizmetleri', 12], ['Umut Deneme', 'Personel', 12], ['Ege Misal', 'Yatırım ve İşletmeler', 6], ['Bahar Numune', 'Uluslararası Organizasyonlar', 12], ['Çınar Şablon', 'Strateji Geliştirme', 11], ['Işık Varsayım', 'Gençlik Hizmetleri', 12], ['Rüzgâr Temsil', 'Eğitim ve Araştırma', 9]];
    const v = { no: 1000, uyeler: [], odemeler: [], aidat_donemleri: aylik(2026, 100, 1) };
    kisi.forEach(([ad, birim, ay], i) => {
      v.uyeler.push({ id: 'u' + i, kullanici_id: i ? null : 'k-deneme', ad, birim, eposta: 'uye' + (i + 1) + '@ornek.test', telefon: '0555 555 00 0' + (i + 1), uyelik_tarihi: '2026-01-01' });
      for (let a = 0; a < ay; a++) v.odemeler.push({ id: ++v.no, uye_id: 'u' + i, donem_id: a + 1, tutar: 100, tarih: '2026-' + iki(a + 1) + '-10', yontem: 'Havale' });
    });
    v.basvurular = [['Güneş Prova', 'Spor Hizmetleri'], ['Nehir Kurgu', 'Gençlik Hizmetleri']].map(([ad, birim], i) => ({ id: i + 1, ad, birim, eposta: 'basvuru' + (i + 1) + '@ornek.test', telefon: '', durum: 'bekliyor' }));
    v.duyurular = [
      ["Derneğimiz kuruldu", "Gençlik ve Spor Kariyer Uzmanları Derneği, 06-160-140 kütük numarasıyla Ankara Çankaya'da kuruldu.", "herkes", "2025-11-28", true, null, "https://dernekgucu.com/dernek/genclik-ve-spor-kariyer-uzmanlari-dernegi"],
      ["Devlet Denetleme Kurulu Başkanını ziyaret ettik", "Devlet Denetleme Kurulu Başkanı Sayın Salih Tanrıkulu'nu makamında ziyaret ettik.", "herkes", "2025-12-01", false, "2025-12-devlet-denetleme.jpg", "https://www.instagram.com/p/DVRXh7yCGUgNIztuvqqJThNMIcYAcTFXKCS14U0/"],
      ["Cumhurbaşkanlığı Personel ve Prensipler Genel Müdürünü ziyaret ettik", "Cumhurbaşkanlığı Personel ve Prensipler Genel Müdürü Sayın Bilal Şentürk'ü makamında ziyaret ettik.", "herkes", "2025-12-01", false, "2025-12-personel-prensipler.jpg", "https://www.instagram.com/p/DVRXxWeiFME5WmmG3REe69EjF8uuVMPLRJI75o0/"],
      ["Cumhurbaşkanlığı Destek ve Mali Hizmetler Genel Müdürünü ziyaret ettik", "Cumhurbaşkanlığı Destek ve Mali Hizmetler Genel Müdürü Sayın Mehmet Tuncer'i makamında ziyaret ettik.", "herkes", "2025-12-01", false, "2025-12-destek-mali.jpg", "https://www.instagram.com/p/DVRX6cGCPP_vMr2gOxkg2fpzMvNpP0zF6PHQ3g0/"],
      ["Bakan Yardımcısı Safa Koçoğlu Gürsoy'u ziyaret ettik", "Gençlik ve Spor Bakan Yardımcısı Sayın Doç. Dr. Safa Koçoğlu Gürsoy'u makamında ziyaret ettik.", "herkes", "2026-02-01", false, "2026-02-safa-kocoglu-gursoy.jpg", "https://www.instagram.com/p/DVRYoGlCNoQckufqO4PrI45jI_PZTctjnDK1ak0/"],
      ["Bakan Yardımcısı Enes Eminoğlu'nu ziyaret ettik", "Gençlik ve Spor Bakan Yardımcısı Sayın Dr. Enes Eminoğlu'nu makamında ziyaret ettik.", "herkes", "2026-02-01", false, "2026-02-enes-eminoglu.jpg", "https://www.instagram.com/p/DVRYuEuiG8WkwCLbYdb2vn2PQ3BFNlZDlKqgC80/"],
      ["Spor Hizmetleri Genel Müdürünü ziyaret ettik", "Spor Hizmetleri Genel Müdürü Sayın Prof. Dr. Veli Ozan Çakır'ı makamında ziyaret ettik.", "herkes", "2026-02-01", false, "2026-02-veli-ozan-cakir.jpg", "https://www.instagram.com/p/DVRZFUNCIWWZ7gLd0wh0Y8DU1lZy4aVGmiXGwg0/"],
      ["Kariyer Söyleşileri: Kariyer mesleklerin dünü, bugünü ve yarını", "Derneğimizin kuruluşu kapsamında üyelerimizle buluştuk. Konuğumuz, Ankara Sosyal Bilimler Üniversitesi Rektör Yardımcısı Prof. Dr. Yasin Söyler'di.", "herkes", "2026-02-12", true, "2026-02-12-kariyer-soylesileri.jpg", "https://www.instagram.com/reel/DUqV6jKiDl3QIgQNzb2NtNM4U-hfePOAFt7aUQ0/"],
      ["Bakan Yardımcısı Hamza Yerlikaya ile görüştük", "Dernek Başkanımız Ümran Başar ve gençlik ve spor uzmanları, Gençlik ve Spor Bakan Yardımcısı Sayın Hamza Yerlikaya ile Bakanlıkta bir araya geldi. Görüşmede gençlik politikaları, kurumsal kapasite ve nitelikli insan kaynağı ele alındı.", "herkes", "2026-02-18", true, "2026-02-18-hamza-yerlikaya.jpg", "https://www.instagram.com/p/DU5ZzZOgof5/"],
      ["8 Mart Dünya Kadınlar Günü kutlu olsun", "Emeği ve bilgisiyle derneğimize değer katan kadın üyelerimizin ve tüm kadınların 8 Mart Dünya Kadınlar Günü'nü kutluyoruz.", "herkes", "2026-03-06", true, "2026-03-06-kadinlar-gunu.jpg", "https://www.instagram.com/p/DVjoBwJDANvnENLftx_ICXLSGAWkBq8Hj_cREo0/"],
      ["İlk genel kurulumuzu gerçekleştirdik", "GESKUDER İlk Genel Kurul Toplantısı, üyelerimizin katılımıyla 15 Mayıs 2026'da yapıldı.", "herkes", "2026-05-15", true, "2026-05-15-genel-kurul.jpg", "https://www.instagram.com/reel/DYZIHXzI_Rf7ivi4y0IwUMFNi3b978zJ-jFDAE0/"],
      ["Gençlik Hizmetleri Genel Müdürünü ziyaret ettik", "Yeni Yönetim Kurulu üyelerimizle Gençlik Hizmetleri Genel Müdürü Sayın Dr. Enes Efendioğlu'nu makamında ziyaret ettik. Görüşmede kariyer mesleğinin gelişimi ve güçlendirilmesi konuşuldu.", "herkes", "2026-06-04", true, "2026-06-04-enes-efendioglu.jpg", "https://www.instagram.com/p/DZLFqsoCD_IUufeRNQqB7V9Eyknle_p9DhNAYk0/"],
      ["Gölbaşı Gençlik Evi'nde kahvaltıda buluştuk", "Meslektaşlarımızla mevcut durumu, karşılaştığımız sorunları ve çözüm önerilerini istişare ettik.", "herkes", "2026-06-08", true, "2026-06-08-golbasi-kahvalti.jpg", "https://www.instagram.com/reel/DZUtwOIIxOfALFwvO2sFhBNvHBt3fxDU2TXRn80/"],
      ["Eğitim, Araştırma ve Koordinasyon Genel Müdürünü ziyaret ettik", "Yönetim Kurulu üyelerimizle Eğitim, Araştırma ve Koordinasyon Genel Müdürü Sayın Dr. Mehmet Ata Öztürk'ü makamında ziyaret ettik. Ziyarette derneğimizin çalışmaları ve kariyer mesleğinin gelişimi ele alındı.", "herkes", "2026-08-01", false, "2026-08-mehmet-ata-ozturk.jpg", "https://www.instagram.com/p/DdBf2YxCAZgXtjYo_U0143QpnCWsivZDFKegLE0/"],
      ['Örnek: 2027 aidatı hakkında bilgilendirme', 'Genel kurulda belirlenen tutar ve ödeme takvimi burada paylaşılır.', 'uyeler', '2026-12-29', true, null, null]
    ].map(([baslik, metin, hedef, tarih, gun_belli, gorsel, baglanti], i) => ({ id: i + 1, baslik, metin, hedef, tarih, gun_belli, gorsel, baglanti }));
    v.duyurular.push({ id: 99, baslik: "2027 KA151 Gençlik Çalışanları Hareketliliği başvuruları başladı", metin: "Uluslararası Projeler Dairesi koordinasyonunda 2027 yılında Strazburg (Mart), Viyana (Mayıs) ve Lizbon'da (Ekim) gerçekleştirilmesi planlanan Erasmus+ KA151 eğitimleri için katılımcı başvuruları açıldı.\n\nKimler başvurabilir: Yalnızca Gençlik ve Spor Bakanlığı bünyesindeki profesyonel gençlik çalışanları\nSon başvuru: 30 Aralık 2026, saat 17.00\n\nKaynak: Instagram, @gsbglobal", hedef: 'herkes', tarih: '2026-12-22', gun_belli: true, gorsel: "2026-12-22-ka151.jpg", baglanti: "https://forms.gle/WGiW8RE222hCNLc38", baglanti_yazi: "Başvuru formunu aç" });
    v.duyurular.forEach((x) => { x.manset = /ka151|genel-kurul|golbasi|soylesileri/.test(x.gorsel || ''); x.manset_bitis = /ka151/.test(x.gorsel || '') ? '2026-12-30T14:00:00Z' : null; });
    v.belgeler = ['Dernek tüzüğü', 'Genel kurul gündemi', 'Vekâlet formu', 'Anlaşma protokolleri'].map((ad, i) => ({ id: i + 1, ad, baglanti: null }));
    return v;
  }
  let v = oku('geskuder-veri-6') || ilkVeri();
  const kaydet = () => yaz('geskuder-veri-6', v);
  const kim = () => oku('geskuder-oturum');
  const yon = () => kim() === 'k-admin';
  const hata = (m) => { throw new Error(m); };
  const donemler = (u, y) => v.aidat_donemleri.filter((d) => (!y || d.yil === y) && d.bitis >= u.uyelik_tarihi);

  function tablo(ad) {
    const ben = v.uyeler.find((u) => u.kullanici_id === kim());
    if (ad === 'aidat_ozet') return v.uyeler.flatMap((u) => [...new Set(donemler(u).map((d) => d.yil))].map((yil) => {
      const ds = donemler(u, yil), os = v.odemeler.filter((o) => o.uye_id === u.id && ds.some((d) => d.id === o.donem_id));
      return { uye_id: u.id, yil, donem_sayisi: ds.length, odenen_sayisi: os.length, odenen: os.reduce((t, o) => t + o.tutar, 0), kalan: ds.filter((d) => !os.some((o) => o.donem_id === d.id)).reduce((t, d) => t + d.tutar, 0) };
    }));
    if (yon()) return v[ad];
    if (ad === 'uyeler') return ben ? [ben] : [];
    if (ad === 'odemeler') return ben ? v.odemeler.filter((o) => o.uye_id === ben.id) : [];
    if (ad === 'duyurular' && !ben) return v.duyurular.filter((d) => d.hedef === 'herkes');
    return v[ad];
  }
  const uyeEkle = (o) => {
    if (v.uyeler.some((u) => u.eposta.toLowerCase() === o.eposta.toLowerCase())) hata('duplicate key');
    v.uyeler.push({ id: 'u' + ++v.no, kullanici_id: null, telefon: '', uyelik_tarihi: bugun(), ...o });
  };
  const islev = {
    yonetici_mi: () => yon(),
    profil_guncelle: ({ p_birim, p_telefon }) => { const u = v.uyeler.find((x) => x.kullanici_id === kim()); if (u) { u.birim = p_birim.trim(); u.telefon = p_telefon.trim(); } },
    odeme_isle: ({ p_uye, p_yil }) => {
      const u = v.uyeler.find((x) => x.id === p_uye), d = donemler(u, p_yil).find((x) => !v.odemeler.some((o) => o.uye_id === p_uye && o.donem_id === x.id));
      if (!d) hata('Ödenmemiş dönem yok');
      v.odemeler.push({ id: ++v.no, uye_id: p_uye, donem_id: d.id, tutar: d.tutar, tarih: bugun(), yontem: 'Havale' }); return v.no;
    },
    basvuru_sonuclandir: ({ p_no, p_kabul }) => {
      const b = v.basvurular.find((x) => x.id === p_no && x.durum === 'bekliyor'); if (!b) hata('Başvuru bulunamadı');
      if (p_kabul) uyeEkle({ ad: b.ad, birim: b.birim, eposta: b.eposta, telefon: b.telefon });
      b.durum = p_kabul ? 'kabul' : 'ret';
    },
    aidat_tanimla: ({ p_yil, p_aylik, p_tutar }) => {
      if (v.aidat_donemleri.some((d) => d.yil === p_yil)) hata('Bu yılın aidatı zaten tanımlı');
      const ilk = v.no + 1; v.no += 12;
      v.aidat_donemleri.push(...(p_aylik ? aylik(p_yil, p_tutar, ilk) : [{ id: ilk, yil: p_yil, ad: p_yil + ' yılı', bas: p_yil + '-01-01', bitis: p_yil + '-12-31', tutar: p_tutar }]));
    }
  };
  const cevap = async (is) => { try { const data = is(); kaydet(); return { data: data === undefined ? null : JSON.parse(JSON.stringify(data)), error: null }; } catch (error) { return { data: null, error }; } };

  // Sitenin kullandığı kadar Supabase benzeri arayüz
  function from(ad) {
    let islem = 'oku', kayit, sira, artan = true, sinir; const kosul = [];
    const s = {
      select: () => s, eq: (k, d) => { kosul.push([k, d]); return s; },
      order: (k, o) => { sira = k; artan = !(o && o.ascending === false); return s; }, limit: (n) => { sinir = n; return s; },
      insert: (o) => { islem = 'ekle'; kayit = o; return s; }, delete: () => { islem = 'sil'; return s; }, update: (o) => { islem = 'degistir'; kayit = o; return s; },
      then: (tamam, ret) => cevap(() => {
        const uyar = (r) => kosul.every(([k, d]) => String(r[k]) === String(d));
        if (islem === 'oku') { let r = tablo(ad).filter(uyar); if (sira) r = [...r].sort((a, b) => (typeof a[sira] === 'number' ? a[sira] - b[sira] : String(a[sira]).localeCompare(String(b[sira]), 'tr')) * (artan ? 1 : -1)); return sinir ? r.slice(0, sinir) : r; }
        if (ad === 'basvurular' && islem === 'ekle') { v.basvurular.push({ id: ++v.no, durum: 'bekliyor', ...kayit }); return; }
        if (!yon()) hata('Yetkiniz yok');
        if (islem === 'degistir') return v[ad].filter(uyar).forEach((r) => Object.assign(r, kayit));
        if (islem === 'sil') v[ad] = v[ad].filter((r) => !uyar(r));
        else if (ad === 'uyeler') uyeEkle(kayit);
        else v[ad].push({ id: ++v.no, tarih: bugun(), gun_belli: true, manset: false, manset_bitis: null, ...kayit });
      }).then(tamam, ret)
    };
    return s;
  }
  return {
    acik: () => !!kim(),
    gir: (ad, parola) => { const h = Object.hasOwn(HESAP, ad.trim().toLowerCase()) ? HESAP[ad.trim().toLowerCase()] : null; if (!h || h.parola !== parola) return false; yaz('geskuder-oturum', h.id); return kim() === h.id; },
    db: {
      from, rpc: (ad, p) => cevap(() => islev[ad](p || {})),
      auth: {
        getSession: async () => ({ data: { session: kim() ? { user: { id: kim() } } : null } }),
        signInWithPassword: async () => ({ data: null, error: new Error('invalid login') }),
        signOut: async () => { sessionStorage.removeItem('geskuder-oturum'); return { error: null }; },
        onAuthStateChange: () => {}
      }
    }
  };
})();
