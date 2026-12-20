/* Açılış: önce Fikir Havuzu'ndan dünyaya gönderilen fikirleri al, sonra dünyayı ve sayfayı kur.
   Fikir Havuzu'nda ikiniz de "Dünyaya gönder"i onaylayınca fikir bu uçta çıkar; site yeniden yüklenmeden dünyada belirir.
   Uca 2,5 saniyede ulaşılamazsa sıradaki kaynak kullanılır: js/pano-fikirleri.js, o da yoksa fikir-akisi.js içindeki örnekler. */
(async () => {
  const UC = "https://fikir-havuzu.metehan-kutlay.workers.dev/api/dunya";
  const SURUM = "15";
  const IZINLI = ["id", "tur", "baslik", "ozet", "konu", "gonderildi", "destek", "neden", "plan", "tahmin", "cizim", "gorsel", "enlem", "boylam"];
  const uygun = x => x && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.id || "") && (x.tur === "deneyim" || x.tur === "podcast") && String(x.baslik || "").trim();
  try {
    const dur = new AbortController(), t = setTimeout(() => dur.abort(), 2500);
    const r = await fetch(UC, { signal: dur.signal, cache: "no-cache" });
    clearTimeout(t);
    if (r.ok) {
      const d = await r.json();
      if (Array.isArray(d.dunyaya_gonderilenler)) {
        const goruldu = new Set();
        const fikirler = d.dunyaya_gonderilenler.filter(x => uygun(x) && !goruldu.has(x.id) && goruldu.add(x.id))
          .map(x => Object.fromEntries(IZINLI.filter(k => x[k] != null).map(k => [k, x[k]])))
          .map(x => ({ ...x, destek: Number(x.destek) || 0 }));
        window.HAVUZ_FIKIRLERI = { bagli: true, guncelleme: d.guncelleme || "", fikirler };
      }
    }
  } catch (e) { /* ulaşılamadı: yedek kaynaklar */ }
  const yukle = src => new Promise((tamam, hata) => {
    const s = document.createElement("script");
    s.src = src; s.async = false; s.onload = tamam; s.onerror = hata;
    document.body.appendChild(s);
  });
  for (const ad of ["fikir-akisi", "podcast-konulari", "vendor/three.min", "dunya3d", "dunya", "site"])
    await yukle("js/" + ad + ".js?v=" + (ad === "vendor/three.min" ? "147" : SURUM));
})();
