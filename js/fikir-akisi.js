/* Fikir akışı: ortak panoda "Dünyaya gönder" denen fikirler buraya düşer.
   Asıl kaynak Fikir Havuzu: ikiniz de "Dünyaya gönder"i onaylayınca fikir
   https://fikir-havuzu.metehan-kutlay.workers.dev/api/dunya ucunda çıkar; js/yukle.js sayfa açılışında oradan okur.
   Uca ulaşılamazsa yedek: araclar/panodan-oku.py, pano/veri.json > dunyaya_gonderilenler listesini
   js/pano-fikirleri.js'e kopyalar. O liste panoda varsa (boş bile olsa) aşağıdaki örnekler yerine o kullanılır;
   yoksa örnekler görünür. Panodaki her kayıt aşağıdaki alanları taşır.
   Her fikir dünyada "spawn" olur: deneyim fikirleri gezegende, podcast fikirleri Ay'da (Podcast uydusu).

   Alanlar:
     id          adres olarak da kullanılır (#id), küçük harf, tire
     tur         "deneyim" (gezegene düşer) ya da "podcast" (Ay'a, Podcast uydusu'na düşer)
     baslik, ozet, konu
     gonderildi  "YYYY-AA-GG": panoda Dünyaya gönder'e basılan gün. Son 14 gün içindeyse dünyada "yeni" diye parlar.
     destek      "Kesin yapın!" sayısı (şimdilik örnek). Eşik yok: hangi fikre geçileceğine ikimiz karar veririz.
     neden, plan, tahmin  isteğe bağlı; fikir sayfasında görünür
     cizim, gorsel  isteğe bağlı: 3B maket adı ve görsel adı (img/yer/<gorsel>.webp). Yoksa genel "fikir" maketi.
     enlem, boylam  isteğe bağlı; yoksa id'den sabit bir yer hesaplanır
   Fikir gerçekleşince buradan silinir, veri.js > deneyimler'e durum "yasiyor" ile eklenir. */
window.FIKIR_AKISI = {
  guncelleme: "2026-12-18",
  fikirler: [
    { id: "gokyuzu-gecesi", tur: "deneyim", baslik: "Köyde teleskopla bir gece", konu: "Merak", gonderildi: "2026-12-18",
      ozet: "Bir teleskop kiralayıp ışık kirliliği az bir köyde bir gece geçirmek: amatör gökyüzü gözlemi, termosta çay, sabaha kadar yıldız.",
      neden: "Şehirde Samanyolu'nu hiç görmedik. Teleskop almadan önce kiralayıp bir gece denemek, bu merakın gerçek olup olmadığını gösterir.",
      plan: ["Kiralık teleskop bulmak ve fiyat sormak", "Işık kirliliği haritasından köy seçmek", "Ay'ın ince olduğu bir hafta sonu seçmek", "Köyde bir gece kalacak yer ayarlamak", "Gece gözlemi: Satürn, Jüpiter, Samanyolu"],
      tahmin: { maliyet: "≈ ₺2.500", zaman: "1 gece", zorluk: 2 },
      cizim: "gokyuzu", gorsel: "gokyuzu", enlem: 52, boylam: -30, destek: 37 },
    { id: "masadan-topraga", tur: "podcast", baslik: "Masa başından toprağa", konu: "Toprak", gonderildi: "2026-12-16",
      ozet: "Bir beyaz yakalı neden zeytinlik ister? İlk araştırmada çıkan sürprizler ve karar vermeden önce sorulacak sorular.",
      tahmin: { maliyet: "₺0", zaman: "55 dk", zorluk: 1 }, destek: 21 },
    { id: "uc-mesai-hikayesi", tur: "podcast", baslik: "Mesaiden sonra ne kalıyor?", konu: "Sohbet", gonderildi: "2026-12-10",
      ozet: "İş çıkışı enerjisi, hafta sonu yorgunluğu ve hobiye ayrılan gerçek saat: kendi takvimlerimizi açıp konuşuyoruz.",
      tahmin: { maliyet: "₺0", zaman: "45 dk", zorluk: 1 }, destek: 12 }
  ]
};

/* Akışı siteye bağla: fikirleri ve gezegendeki yerlerini ekle */
{
  // Kaynak sırası: Fikir Havuzu ucu (js/yukle.js) → pano (js/pano-fikirleri.js) → bu dosyadaki örnekler
  const V = window.VERI, H = window.HAVUZ_FIKIRLERI, P = window.PANO_FIKIRLERI;
  const A = H && H.bagli ? H : P && P.bagli ? P : window.FIKIR_AKISI;
  const kare = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const uzak = (a, b) => Math.acos(Math.max(-1, Math.min(1,
    Math.sin(a.enlem * Math.PI / 180) * Math.sin(b.enlem * Math.PI / 180) +
    Math.cos(a.enlem * Math.PI / 180) * Math.cos(b.enlem * Math.PI / 180) * Math.cos((a.boylam - b.boylam) * Math.PI / 180))));
  const bugun = Date.now();
  for (const f of (A && A.fikirler) || []) {
    if (V.deneyimler.some(d => d.id === f.id) || V.fikirler.some(x => x.id === f.id)) continue;
    const fk = { destek: 0, plan: [], neden: "", tahmin: { maliyet: "?", zaman: "?", zorluk: 1 }, ...f };
    fk.yeni = f.gonderildi && (bugun - Date.parse(f.gonderildi)) < 14 * 864e5;
    fk.yer = fk.tur === "podcast" ? null : "f-" + f.id;
    V.fikirler.push(fk);
    if (fk.tur === "podcast") continue;
    let enlem = f.enlem, boylam = f.boylam;
    if (enlem == null) {
      // id'den sabit, diğer yerlerden uzak bir nokta
      let h = kare(f.id);
      for (let i = 0; i < 40; i++) {
        enlem = (h % 110) - 55; boylam = ((h >>> 8) % 360) - 180;
        if (V.yerler.every(y => uzak(y, { enlem, boylam }) > .45)) break;
        h = kare(h + "x");
      }
    }
    V.yerler.push({ id: fk.yer, ad: f.baslik, cizim: f.cizim || "fikir", gorsel: f.gorsel, enlem, boylam, hedef: f.id });
  }
}
