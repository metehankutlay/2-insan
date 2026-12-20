/* Görünümler, #ad yönlendirme, çizim kapaklar, formlar, oynatıcı, tema. */
{
const V = window.VERI;
const $ = s => document.querySelector(s);
const kac = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const tl = n => "₺" + n.toLocaleString("tr-TR");
const icerik = id => V.icerikler.find(x => x.id === id);
const deneyim = id => V.deneyimler.find(x => x.id === id);
const fikir = id => (V.fikirler || []).find(x => x.id === id);

/* "Kesin yapın!" desteği. Taslakta yalnızca bu tarayıcıda sayılır, hiçbir yere gönderilmez. */
const destekVerdi = id => { try { return localStorage.getItem("destek:" + id) === "1"; } catch (e) { return false; } };
const destekSayi = f => f.destek + (destekVerdi(f.id) ? 1 : 0);
function destekHTML(f, kucuk) {
  const n = destekSayi(f), v = destekVerdi(f.id);
  return `<div class="destek${kucuk ? " kucuk" : ""}" data-destek-kutu="${kac(f.id)}">
    <p class="destek-sayi"><b>${n}</b> kişi “kesin yapın” dedi</p>
    <button type="button" class="dugme destek-dugme" data-destek="${kac(f.id)}" aria-pressed="${v}">${v ? "Desteğin alındı ✓" : "Kesin yapın!"}</button>
    ${kucuk ? "" : `<p class="soluk destek-not">Taslak: destek sadece bu tarayıcıda sayılıyor, hiçbir yere gönderilmiyor.</p>`}
  </div>`;
}
window.FIKIR = { bul: fikir, destekHTML };

/* Site adı */
document.querySelectorAll("[data-site-adi]").forEach(e => e.textContent = V.site.ad);

/* ---------- Çizimler ---------- */
const RENK = {
  Toprak:  ["#e9efd9", "#7d9a6a", "#3f6b3f"],
  Hareket: ["#ffe1cc", "#f08a4b", "#2f5d73"],
  Doğa:    ["#d7ecf5", "#6aa37a", "#2c5a3e"],
  Merak:   ["#1b2540", "#e9d9a6", "#6d7fb8"],
  Kültür:  ["#f6e3d3", "#b3472c", "#2d4a6b"],
  Sohbet:  ["#f3e9da", "#8a5a3b", "#c2410c"]
};
function kapak(konu, uid) {
  const [z, a, b] = RENK[konu] || RENK.Doğa;
  const g = `<defs><linearGradient id="g${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${z}"/><stop offset="1" stop-color="#ffffff" stop-opacity=".35"/></linearGradient></defs><rect width="320" height="180" fill="${z}"/><rect width="320" height="180" fill="url(#g${uid})"/>`;
  const sahne = {
    Toprak: `<circle cx="250" cy="50" r="22" fill="#ffc46b"/><path d="M0 140 Q90 105 180 130 T320 120 V180 H0Z" fill="${a}"/><path d="M0 160 Q120 140 320 158 V180 H0Z" fill="${b}"/><path d="M120 150 q4 -30 -2 -48 M120 120 q14 -10 22 -26" stroke="#5b4636" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="108" cy="92" rx="34" ry="20" fill="#8fae7a"/><ellipse cx="140" cy="84" rx="30" ry="18" fill="#6f9160"/><ellipse cx="124" cy="72" rx="26" ry="14" fill="#a3bf8c"/><g fill="#3d5a35"><circle cx="100" cy="96" r="3"/><circle cx="134" cy="88" r="3"/><circle cx="148" cy="94" r="3"/></g>`,
    Hareket: `<circle cx="80" cy="60" r="30" fill="#ffb347"/><path d="M0 120 L80 80 L150 112 L230 70 L320 110 V180 H0Z" fill="${b}" opacity=".55"/><path d="M0 180 C80 150 120 140 160 140 S260 150 320 128 V180Z" fill="${a}"/><path d="M150 180 C170 160 190 150 230 146" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" fill="none"/><g transform="translate(206 98)" fill="#1f2d3a"><circle cx="10" cy="0" r="7"/><path d="M8 8 l-6 22 l-12 14 M2 30 l14 12 M6 14 l14 8 M6 14 l-14 4" stroke="#1f2d3a" stroke-width="5" stroke-linecap="round" fill="none"/></g>`,
    Doğa: `<path d="M0 130 L70 50 L120 100 L170 40 L250 120 L320 80 V180 H0Z" fill="${b}" opacity=".45"/><path d="M150 52 l20 -12 l18 18 l-14 -4 l-8 8 z" fill="#fff" opacity=".85"/><path d="M0 150 Q160 120 320 148 V180 H0Z" fill="${a}"/><path d="M110 150 L150 96 L190 150 Z" fill="#e8551d"/><path d="M150 96 L162 150 L138 150 Z" fill="#9c3412"/><path d="M146 150 L150 128 L154 150Z" fill="#ffcf8a"/><g fill="${b}"><path d="M240 150 l12 -40 l12 40z"/><path d="M262 152 l10 -30 l10 30z"/></g>`,
    Merak: `<g fill="#fff">${[[30,30],[80,20],[140,40],[200,18],[290,34],[60,70],[250,70],[180,80],[20,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6"/>`).join("")}</g><circle cx="240" cy="48" r="16" fill="${a}"/><ellipse cx="240" cy="48" rx="30" ry="7" fill="none" stroke="#f4efd8" stroke-width="3" transform="rotate(-18 240 48)"/><path d="M0 150 Q160 130 320 150 V180 H0Z" fill="#101827"/><g stroke="#cbd3ea" stroke-width="4" stroke-linecap="round"><path d="M110 150 L130 118 L150 150 M130 118 L130 150"/></g><rect x="104" y="92" width="62" height="16" rx="5" fill="${b}" transform="rotate(-28 130 110)"/>`,
    Kültür: `<g fill="${a}"><path d="M160 30 l30 30 l-30 30 l-30 -30z"/></g><g fill="${z}"><path d="M160 46 l14 14 l-14 14 l-14 -14z"/></g><g fill="${b}">${[40,100,220,280].map(x=>`<path d="M${x} 50 l12 12 l-12 12 l-12 -12z"/>`).join("")}</g><rect y="110" width="320" height="16" fill="${a}"/><g fill="${z}">${Array.from({length:16},(_,i)=>`<path d="M${i*20+10} 112 l6 6 l-6 6 l-6 -6z"/>`).join("")}</g><rect y="134" width="320" height="46" fill="${b}"/>`,
    Sohbet: `<rect y="128" width="320" height="52" fill="${a}"/><g transform="translate(120 52)"><path d="M6 0 H42 L36 76 H12 Z" fill="#fff" opacity=".85"/><path d="M10 24 H38 L35 72 H13 Z" fill="${b}"/><ellipse cx="24" cy="80" rx="30" ry="6" fill="#d9c3a5"/></g><g transform="translate(196 70)"><path d="M0 0 H34 L30 58 H4 Z" fill="#fff" opacity=".85"/><path d="M3 18 H31 L29 54 H5 Z" fill="${b}" opacity=".8"/><ellipse cx="17" cy="62" rx="24" ry="5" fill="#d9c3a5"/></g><path d="M150 40 q6 -10 0 -20 M160 38 q6 -10 0 -20" stroke="#8a5a3b" stroke-width="3" fill="none" opacity=".6"/>`
  }[konu] || "";
  return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}${sahne}</svg>`;
}

/* ---------- Parçalar ---------- */
const zorluk = n => `<span class="zorluk" aria-label="Zorluk ${n}/5">${"●".repeat(n)}<span class="bos">${"●".repeat(5 - n)}</span></span>`;

function kart(x) {
  const t = V.turler[x.tur];
  return `<a class="kart" href="#${kac(x.id)}">
    <span class="kapak">${kapak(x.konu, x.id)}<span class="tur-rozet"><i></i>${t.ad}</span></span>
    <span class="govde">
      <span class="konu">${kac(x.konu)}</span>
      <h3>${kac(x.baslik)}</h3>
      <p>${kac(x.ozet)}</p>
      <span class="kunye">
        <div><span>Süre</span><b>${kac(x.sure)}</b></div>
        <div><span>Maliyet</span><b>${kac(x.maliyet)}</b></div>
        <div><span>Zaman</span><b>${kac(x.zaman)}</b></div>
        <div><span>Zorluk</span>${zorluk(x.zorluk)}</div>
      </span>
    </span></a>`;
}

const sekmeHTML = (ad, secenekler, secili) =>
  `<div class="sekmeler ${ad}" role="group" aria-label="${ad === "konu" ? "Konu" : "Tür"} süzgeci">${secenekler.map(([d, e]) =>
    `<button type="button" data-${ad}="${kac(d)}" aria-pressed="${d === secili}">${kac(e)}</button>`).join("")}</div>`;
const turSecenek = [["", "Tümü"], ...Object.entries(V.turler).map(([k, t]) => [k, t.ad])];

function bulten(id) {
  return `<section class="band cam" aria-labelledby="${id}B"><div class="ic bulten">
    <div><h2 id="${id}B">Ayda bir mektup</h2>
      <p>Ayın denemeleri, harcadığımız para ve süre, bir sonraki çağrı. Reklam yok, satış yok. İstediğin an ayrılırsın.</p></div>
    <form id="${id}" novalidate>
      <label for="${id}Ad">Adın (isteğe bağlı)</label><input id="${id}Ad" name="ad" autocomplete="given-name">
      <label for="${id}Eposta">E-posta adresin</label><input id="${id}Eposta" name="eposta" type="email" autocomplete="email" required placeholder="ad@ornek.com">
      <label for="${id}Ilgi">En çok neyi merak ediyorsun?</label>
      <select id="${id}Ilgi"><option>Hepsi</option>${V.konular.map(k => `<option>${k}</option>`).join("")}</select>
      <p style="margin-top:16px"><button class="dugme" type="submit">Bültene yazıl</button></p>
      <p class="form-durum" role="status"></p>
    </form></div></section>`;
}

/* ---------- Görünümler ---------- */
function anasayfa() {
  return `
  <section class="acilis"><div class="acilis-ic">
    <div class="metin">
      <h1>${kac(V.site.slogan)}</h1>
      <p>${kac(V.site.tanim)}</p>
      <div class="dugmeler"><a class="dugme" href="#basla">Buradan başla</a><a class="dugme ikincil" href="#yasayan">Yaşayan deneyimler</a></div>
    </div>
    ${window.DUNYA.kureHTML()}
  </div></section>

  <section class="band cam" id="basla" aria-labelledby="baslaB"><div class="ic">
    <h2 id="baslaB">Yeni geldiysen buradan başla</h2>
    <p>Üç adımda neyi neden yaptığımızı anlarsın. Hepsi bir akşama sığar.</p>
    <div class="basla">
      <a href="#ilk-kayit"><span class="el">önce dinle</span><h3>İlk kez podcast kaydediyoruz</h3><p>Kimiz, neden mesaiden sonra, burada ne var. 38 dakika.</p></a>
      <a href="#zeytinlik-101"><span class="el">sonra izle</span><h3>Zeytinlik 101</h3><p>Hâlâ süren bir deneyim: seviye seviye, her kuruşu ve her hafta sonuyla.</p></a>
      <a href="#cagrilar"><span class="el">en son katıl</span><h3>Sen de anlat</h3><p>Şiir gönder, ilk denemeni yaz, köyünü öner.</p></a>
    </div>
  </div></section>

  <section class="band" aria-labelledby="sonB"><div class="ic">
    <div class="bas-satir"><h2 id="sonB">Son eklenenler</h2>${sekmeHTML("tur", turSecenek, "")}</div>
    <div class="kartlar" id="sonKartlar"></div>
    <p class="ornek-notu">Örnek içerik: başlıklar plandan, süre ve maliyetler tasarımı göstermek için yazıldı.</p>
    <p><a class="dugme ikincil" href="#arsiv">Tüm arşiv</a></p>
  </div></section>

  <section class="band kart-zemin" aria-labelledby="zB"><div class="ic">
    <div class="bas-satir"><h2 id="zB">Yaşayan deneyimler</h2><a href="#yasayan">Hepsini gör</a></div>
    <p>Vazgeçmediğimiz sürece süren deneyimler. Her yeni adım yeni bir seviye olur.</p>
    <div class="yasayan-kartlar">${yasayanlar().map(yasayanKart).join("")}</div>
  </div></section>
  ${fikirBand()}

  <section class="band gok" aria-labelledby="cB"><div class="ic">
    <div class="bas-satir"><h2 id="cB">Topluluk çağrıları</h2><a href="#cagrilar">Hepsini gör</a></div>
    <div class="cagrilar">${V.cagrilar.map(cagriKart).join("")}</div>
  </div></section>

  ${bulten("anaBulten")}`;
}

function buyukKunye(d) {
  const k = d.kunye;
  return `<div class="buyuk-kunye">
    <div><b>${kac(k.sure)}</b><span>${d.kunyeNot ? "süredir" : "toplam süre"}</span></div>
    <div><b>${k.haftasonu}</b><span>hafta sonu${d.kunyeNot ? " " + kac(d.kunyeNot) : ""}</span></div>
    <div><b>${kac(k.maliyet)}</b><span>maliyet${d.kunyeNot ? " " + kac(d.kunyeNot) : ""}</span></div>
    <div><b>${k.zorluk}/5</b><span>zorluk</span></div>
  </div>`;
}

const yasayanlar = () => V.deneyimler.filter(d => d.durum === "yasiyor");
const DURUM_AD = { yasiyor: "yaşıyor", tamamlandi: "tamamlandı", vazgecildi: "vazgeçildi" };
function yasayanKart(d) {
  const i = Math.max(0, d.bolumler.findIndex(b => b.durum === "suruyor"));
  const b = d.bolumler[i];
  return `<a class="yasayan-kart" href="#${kac(d.id)}">
    ${window.DUNYA.gorsel(b.sahne)}
    <span class="govde"><span class="durum yasiyor">yaşıyor</span>
      <h3>${kac(d.baslik)}</h3>
      <span class="soluk">Şu an seviye ${i + 1}: ${kac(b.baslik)} · ${d.bolumler.length} seviye</span></span></a>`;
}
function fikirKart(f) {
  return `<article class="fikir-kart">
    <a class="resim" href="#${kac(f.id)}" aria-label="${kac(f.baslik)}">${window.DUNYA.gorselYer(f.tur === "podcast" ? "ay" : f.gorsel || "fikir")}</a>
    <div class="govde"><span class="durum fikir">${f.tur === "podcast" ? "podcast fikri · Ay'da" : "fikir · gerçekleşmeyi bekliyor"}</span>${f.yeni ? ` <span class="durum yeni">yeni</span>` : ""}
      <h3><a href="#${kac(f.id)}">${kac(f.baslik)}</a></h3>
      <p class="soluk">${kac(f.ozet)}</p>
      ${destekHTML(f, true)}</div></article>`;
}
function fikirBand() {
  const l = V.fikirler || [];
  return l.length ? `<section class="band" aria-labelledby="fikirB"><div class="ic">
    <h2 id="fikirB">Fikir aşamasında</h2>
    <p>Ortak panomuzdan “dünyaya gönder” dediğimiz, henüz denemediğimiz fikirler. Deneyim fikirleri gezegende, podcast fikirleri Ay'da, Podcast uydusunda duruyor. “Kesin yapın” desteğine bakıyoruz ama hangisine geçeceğimize ikimiz karar veriyoruz.</p>
    <div class="fikir-kartlar">${l.map(fikirKart).join("")}</div>
  </div></section>` : "";
}
function fikirSayfa(f) {
  return `
  <section class="sayfa-bas"><div class="ic">
    <p><a href="#yasayan">Yaşayan deneyimler</a> / Fikirler / ${kac(f.konu)}</p>
    <h1>${kac(f.baslik)} <span class="durum fikir">${f.tur === "podcast" ? "podcast fikri · Ay'da" : "fikir · gerçekleşmeyi bekliyor"}</span></h1><p>${kac(f.ozet)}</p>
  </div></section>
  <section class="band" style="padding-top:0"><div class="ic iki-kolon">
    <div>
      <div class="medya fikir-medya">${window.DUNYA.gorselYer(f.tur === "podcast" ? "ay" : f.gorsel || "fikir")}</div>
      ${f.neden ? `<h2 style="margin-top:32px">Neden aklımızda</h2><p>${kac(f.neden)}</p>` : ""}
      <h2 style="margin-top:40px">Yaparsak böyle olacak</h2>
      <ol class="cizgi">${f.plan.map((p, i) => `<li class="sirada"><span class="nokta"></span><h3>Seviye ${i + 1}: ${kac(p)}</h3></li>`).join("")}</ol>
      <p class="soluk">Bunlar plan. Fikir gerçekleşince her adım bir seviye olur ve bu sayfa yaşayan deneyime dönüşür.</p>
    </div>
    <aside class="yan">
      <div class="kutu destek-yan"><h3>Bunu yapalım mı?</h3>${destekHTML(f)}</div>
      <div class="kutu"><h3>Tahmini künye</h3><ul class="duz"><li>Maliyet: ${kac(f.tahmin.maliyet)}</li><li>Süre: ${kac(f.tahmin.zaman)}</li><li>Zorluk: ${"●".repeat(f.tahmin.zorluk)}${"○".repeat(5 - f.tahmin.zorluk)}</li></ul></div>
    </aside>
  </div></section>`;
}

function yasayanSayfa() {
  return `
  <section class="sayfa-bas"><div class="ic">
    <h1>Yaşayan deneyimler</h1>
    <p>Bir deneyim, biz vazgeçmediğimiz ya da bitirmediğimiz sürece yaşar. Her yeni adım yeni bir seviye olarak eklenir; seviyeleri sağa kaydırarak gezebilirsin.</p>
  </div></section>
  <section class="band"><div class="ic yasayan-kartlar">${yasayanlar().map(yasayanKart).join("")}</div></section>
  ${fikirBand()}`;
}

function cagriKart(c) {
  const d = { acik: "açık", yakinda: "yakında", kapandi: "kapandı" }[c.durum];
  return `<article class="cagri">
    <div class="ust-satir"><span class="el">çağrı</span><span class="durum ${c.durum}">${d}</span></div>
    <h3>${kac(c.baslik)}</h3><p>${kac(c.ozet)}</p>
    <a class="dugme ${c.durum === "acik" ? "" : "ikincil"}" href="#cagrilar">${c.durum === "acik" ? "Katıl" : "Açılınca haber ver"}</a>
  </article>`;
}

function arsiv() {
  return `
  <section class="sayfa-bas"><div class="ic">
    <h1>Arşiv</h1>
    <p>Podcast, video ve yazılar tek yerde. Her kartta ne kadar sürdüğü, kaça mal olduğu ve ne kadar zor olduğu yazar.</p>
  </div></section>
  <section class="band"><div class="ic">
    <div class="arsiv-arac">
      <div class="arama"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="2"/></svg>
        <label for="aramaKutu" class="gizli" style="position:absolute;left:-999px">Arşivde ara</label>
        <input id="aramaKutu" type="search" placeholder="Ara: zeytin, koşu, teleskop…"></div>
      ${sekmeHTML("tur", turSecenek, "")}
      ${sekmeHTML("konu", [["", "Tüm konular"], ...V.konular.map(k => [k, k])], "")}
      <p class="sayac" id="sayac" aria-live="polite"></p>
    </div>
    <div class="kartlar" id="arsivKartlar"></div>
    <p class="ornek-notu">Örnek içerik: başlıklar plandan, süre ve maliyetler tasarımı göstermek için yazıldı.</p>
  </div></section>`;
}

function denedik() {
  return `
  <section class="sayfa-bas"><div class="ic">
    <h1>Denediklerimiz</h1>
    <p>Biten ve vazgeçtiğimiz deneyimler. Her biri kararla başlar, ilk adımla biter; arada ne harcadıysak yazar. Süren deneyimler <a href="#yasayan">yaşayan deneyimler</a> sayfasında.</p>
  </div></section>
  <section class="band"><div class="ic" style="display:grid;gap:48px">
    ${V.deneyimler.filter(d => d.durum !== "yasiyor").map(d => `<article class="one-cikan">
      <a class="resim" href="#${d.id}" aria-label="${kac(d.baslik)}">${kapak(d.konu, "d" + d.id)}</a>
      <div><p><span class="durum ${d.durum}">${DURUM_AD[d.durum]}</span></p><h2>${kac(d.baslik)}</h2><p>${kac(d.ozet)}</p>${buyukKunye(d)}
      <a class="dugme" href="#${d.id}">Deneyimi aç</a></div></article>`).join("")}
    <p class="ornek-notu">Örnek içerik: süre, hafta sonu ve maliyet değerleri tasarımı göstermek için yazıldı.</p>
  </div></section>`;
}

function deneyimSayfa(d) {
  const top = d.harcama.reduce((s, h) => s + h.tutar, 0);
  const max = Math.max(...d.harcama.map(h => h.tutar));
  const tur = t => V.turler[t].ad.toLowerCase();
  return `
  <section class="sayfa-bas"><div class="ic">
    <p><a href="#${d.durum === "yasiyor" ? "yasayan" : "denedik"}">${d.durum === "yasiyor" ? "Yaşayan deneyimler" : "Denediklerimiz"}</a> / ${kac(d.konu)}</p>
    <h1>${kac(d.baslik)} <span class="durum ${d.durum}">${DURUM_AD[d.durum]}</span></h1><p>${kac(d.ozet)}</p>
    ${d.vazgecisNotu ? `<p class="kutu"><b>Neden vazgeçtik:</b> ${kac(d.vazgecisNotu)}</p>` : ""}
  </div></section>
  ${d.bolumler.some(b => b.sahne) ? `<section class="seviye-band">${window.DUNYA.seviyeHTML(d)}</section>` : ""}
  <section class="band" style="padding-bottom:0"><div class="ic">${buyukKunye(d)}</div></section>
  <section class="band"><div class="ic iki-kolon">
    <div>
      <h2>Neden denedik</h2><p>${kac(d.neden)}</p>
      <h2 style="margin-top:40px">Adım adım</h2>
      <ol class="cizgi">${d.bolumler.map((b, i) => `<li class="${b.durum}"><span class="nokta"></span>
        <h3>${d.bolumler.some(x => x.sahne) ? `<a href="#${d.id}-s${i + 1}">Seviye ${i + 1}: ${kac(b.baslik)}</a>` : b.icerik ? `<a href="#${b.icerik}">${kac(b.baslik)}</a>` : kac(b.baslik)}</h3>
        <p>${tur(b.tur)} · ${kac(b.ozet)} ${b.icerik ? `<a href="#${b.icerik}">${V.turler[icerik(b.icerik).tur].fiil}</a> ` : ""}<span class="durum ${b.durum}">${{ tamam: "geçildi", suruyor: "şu an burada", sirada: "sırada" }[b.durum]}</span></p></li>`).join("")}</ol>
      <h2 style="margin-top:40px">Para nereye gitti</h2>
      <div class="cubuklar">${d.harcama.map(h => `<div class="cubuk-satir"><span>${kac(h.kalem)}</span><span class="yol"><i style="width:${(h.tutar / max * 100).toFixed(1)}%"></i></span><b>${tl(h.tutar)}</b></div>`).join("")}</div>
      <p style="margin-top:14px"><b>${d.kunyeNot ? "Şimdiye kadar" : "Toplam"} ${tl(top)}</b> <span class="soluk">· örnek değerler</span></p>
      ${yorumlar(d.id)}
    </div>
    <aside class="yan">
      <div class="ilk-adim"><span class="el">sen de yapabilirsin</span><p>${kac(d.ilkAdim)}</p></div>
      <div class="kutu"><h3>Kaynaklar</h3><ul class="duz">${d.kaynaklar.map(k => `<li>${kac(k)}</li>`).join("")}</ul></div>
      <div class="kutu"><h3>Düzeltmeler</h3><p class="soluk" style="margin:0">Henüz düzeltme yok. Hata bulursak buraya tarihiyle yazarız, metni silmeyiz.</p></div>
    </aside>
  </div></section>`;
}

function icerikSayfa(x) {
  const t = V.turler[x.tur];
  const d = x.deneyim && deneyim(x.deneyim);
  const medya = x.tur === "blog" ? `<div class="medya" style="aspect-ratio:21/9">${kapak(x.konu, "m" + x.id)}</div>` :
    `<div class="medya">${kapak(x.konu, "m" + x.id)}<div class="ust-yazi">
      <button class="yuvarlak" type="button" ${x.tur === "podcast" ? `data-dinle="${kac(x.id)}"` : "disabled"} aria-label="${t.fiil}: ${kac(x.baslik)}"><svg viewBox="0 0 24 24"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
      <span>${x.tur === "video" ? "YouTube videosu burada gömülü olacak" : "Bölümü dinle · " + kac(x.sure)}</span></div></div>`;
  const ilgili = V.icerikler.filter(y => y.id !== x.id && (y.konu === x.konu || (d && y.deneyim === d.id))).slice(0, 3);
  return `
  <section class="sayfa-bas"><div class="ic">
    <p><a href="#arsiv">Arşiv</a> / ${t.ad} / ${kac(x.konu)}</p>
    <h1>${kac(x.baslik)}</h1><p>${kac(x.ozet)}</p>
  </div></section>
  <section class="band"><div class="ic iki-kolon">
    <div>
      ${medya}
      <div class="kunye" style="font-size:16px;margin:18px 0 28px">
        <div><span>Süre</span><b>${kac(x.sure)}</b></div><div><span>Maliyet</span><b>${kac(x.maliyet)}</b></div>
        <div><span>Zaman</span><b>${kac(x.zaman)}</b></div><div><span>Zorluk</span>${zorluk(x.zorluk)}</div></div>
      ${d ? `<p class="kutu">Bu içerik <a href="#${d.id}"><b>${kac(d.baslik)}</b></a> deneyiminin bir bölümü.</p>` : ""}
      <h2>${x.tur === "podcast" ? "Bölüm notları" : x.tur === "video" ? "Video notları" : "Yazı"}</h2>
      <p class="soluk">Metin kayıttan sonra yazılacak. Burada ${x.tur === "podcast" ? "dakika işaretli bölüm notları ve transkript" : x.tur === "video" ? "videonun özeti ve geçen rakamlar" : "yazının kendisi"} yer alacak.</p>
      ${yorumlar(x.id)}
    </div>
    <aside class="yan">
      <div class="ilk-adim"><span class="el">bu hafta dene</span><p>${kac(x.ilkAdim)}</p></div>
      <div class="kutu"><h3>Kaynakça</h3>${x.kaynaklar ? `<ul class="duz">${x.kaynaklar.map(k => `<li>${kac(k)}</li>`).join("")}</ul>` : `<p class="soluk" style="margin:0">Bölümde geçen kitap, makale ve bağlantılar yayınla birlikte eklenecek.</p>`}</div>
      ${ilgili.length ? `<div class="kutu"><h3>İlgili</h3><ul class="duz">${ilgili.map(y => `<li><a href="#${y.id}">${kac(y.baslik)}</a></li>`).join("")}</ul></div>` : ""}
    </aside>
  </div></section>`;
}

function yorumlar(id) {
  return `<section class="yorumlar" aria-labelledby="yB" style="margin-top:48px">
    <h2 id="yB">Yorumlar</h2>
    <div class="bos-durum">Henüz yorum yok. Sen denediysen ya da soracağın bir şey varsa ilk sen yaz.</div>
    <form id="yorumForm" novalidate>
      <label for="yorumAd">Adın</label><input id="yorumAd" autocomplete="nickname">
      <label for="yorumMetin">Yorumun</label><textarea id="yorumMetin"></textarea>
      <p class="soluk" style="font-size:14px;margin:8px 0 0">Yorum yapmak için üye girişi gerekir. Yorumlar yayından önce okunur.</p>
      <p style="margin-top:14px"><button class="dugme" type="submit">Gönder</button></p>
      <p class="form-durum" role="status"></p>
    </form></section>`;
}

function cagrilar() {
  return `
  <section class="sayfa-bas"><div class="ic">
    <h1>Topluluk çağrıları</h1>
    <p>Bu platform yalnızca ikimizin değil. Şiirini, ilk denemeni ya da bilinmeyen bir köyü gönder; seçtiklerimizi podcastte, videoda ya da yazıda senin izninle kullanırız.</p>
  </div></section>
  <section class="band"><div class="ic">
    <div class="cagrilar">${V.cagrilar.map(c => `<article class="cagri">
      <div class="ust-satir"><span class="el">çağrı</span><span class="durum ${c.durum}">${c.durum === "acik" ? "açık" : "yakında"}</span></div>
      <h2 style="font-size:26px">${kac(c.baslik)}</h2><p>${kac(c.ozet)}</p>
      <ul class="duz">${c.nasil.map(n => `<li>${kac(n)}</li>`).join("")}</ul></article>`).join("")}</div>
  </div></section>
  <section class="band kart-zemin" aria-labelledby="gB"><div class="ic iki-kolon">
    <form id="cagriForm" novalidate>
      <h2 id="gB">Gönder</h2>
      <label for="cagriSec">Hangi çağrı?</label>
      <select id="cagriSec">${V.cagrilar.filter(c => c.durum === "acik").map(c => `<option>${kac(c.baslik)}</option>`).join("")}</select>
      <label for="cagriAd">Adın ya da takma adın</label><input id="cagriAd" autocomplete="nickname">
      <label for="cagriEposta">E-posta adresin</label><input id="cagriEposta" type="email" autocomplete="email">
      <label for="cagriMetin">Metnin</label><textarea id="cagriMetin" placeholder="Şiirin ya da deneyimin: ne, kaç lira, kaç hafta sonu…"></textarea>
      <label for="cagriDosya">Fotoğraf ya da ses (isteğe bağlı)</label><input id="cagriDosya" type="file" accept="image/*,audio/*">
      <label class="secenek"><input type="checkbox" id="cagriAdsiz"> Okunurken adım geçmesin</label>
      <label class="secenek"><input type="checkbox" id="cagriIzin"> Metnimin podcastte, videoda ve sitede kullanılmasına izin veriyorum</label>
      <p style="margin-top:14px"><button class="dugme" type="submit">Gönder</button></p>
      <p class="form-durum" role="status"></p>
    </form>
    <aside class="yan"><div class="kutu"><h3>Göndermeden önce</h3><ul class="duz">
      <li>Başkasının yüzü, adı ya da adresi olmasın.</li><li>Çocuk fotoğrafı göndermeyin.</li><li>İstediğin zaman yazıp kaldırmamızı isteyebilirsin.</li></ul></div></aside>
  </div></section>`;
}

function hakkimizda() {
  return `
  <section class="sayfa-bas"><div class="ic">
    <h1>Biz kimiz</h1>
    <p>İki arkadaşız. İkimiz de sabah dokuzda masada, akşam yedide yoldayız. Uzman değiliz, ünlü değiliz; bir gün yıllardır ertelediğimiz şeyleri saydık, liste uzundu, yapılan yoktu. Yapmaya ve yaptığımızı kaydetmeye karar verdik.</p>
  </div></section>
  <section class="band"><div class="ic iki-kolon">
    <div>
      <h2>Ne göreceksin</h2>
      <p>Bitmiş hâli değil, yolu. Güzel bir hasat fotoğrafı yerine hasada kadar geçen ayları, kaç lira verdiğimizi, kaç hafta sonu gittiğimizi. Olmayan denemeleri de.</p>
      <h2 style="margin-top:40px">Sana sözümüz</h2>
      <ol class="kural">${V.sozler.map(m => `<li>${kac(m)}</li>`).join("")}</ol>
    </div>
    <aside class="yan"><div class="kutu sss"><h3>Sık sorulanlar</h3>${V.sss.map(q => `<details><summary>${kac(q.s)}</summary><p>${kac(q.c)}</p></details>`).join("")}</div></aside>
  </div></section>`;
}

function iletisim() {
  return `
  <section class="sayfa-bas"><div class="ic">
    <h1>İletişim ve bülten</h1>
    <p>Soru, öneri, düzeltme ya da birlikte denemek istediğin bir şey. Her mesajı ikimiz de okuyoruz; cevap birkaç gün sürebilir, mesaimiz var.</p>
  </div></section>
  <section class="band"><div class="ic iki-kolon">
    <form id="iletisimForm" novalidate>
      <h2>Bize yaz</h2>
      <label for="ilAd">Adın</label><input id="ilAd" autocomplete="name">
      <label for="ilEposta">E-posta adresin</label><input id="ilEposta" type="email" autocomplete="email">
      <label for="ilKonu">Konu</label><select id="ilKonu"><option>Soru</option><option>Öneri</option><option>Düzeltme</option><option>İş birliği</option></select>
      <label for="ilMetin">Mesajın</label><textarea id="ilMetin"></textarea>
      <p style="margin-top:14px"><button class="dugme" type="submit">Gönder</button></p>
      <p class="form-durum" role="status"></p>
    </form>
    <aside class="yan"><div class="kutu"><h3>Bizi bul</h3>
      <p style="margin:0">YouTube, Spotify ve Instagram hesapları isim kesinleşince açılacak. E-posta adresi de alan adıyla birlikte gelecek.</p></div>
      <div class="kutu"><h3>İş birliği</h3><p style="margin:0">Ücretli iş birliği ve hediye ürünü her zaman içeriğin başında etiketleriz. Önce sözlerimize bak.</p></div></aside>
  </div></section>
  ${bulten("ilBulten")}`;
}

/* ---------- Yönlendirme ---------- */
const SAYFALAR = { anasayfa, arsiv, denedik, yasayan: yasayanSayfa, cagrilar, hakkimizda, iletisim };
const BASLIK = { anasayfa: "", yasayan: "Yaşayan deneyimler", arsiv: "Arşiv", denedik: "Denediklerimiz", cagrilar: "Çağrılar", hakkimizda: "Hakkımızda", iletisim: "İletişim" };
const durum = { tur: "", konu: "", q: "" };
let ilk = true;

function goster() {
  const h = decodeURIComponent(location.hash.slice(1)) || "anasayfa";
  if (h === "basla" && $("#basla")) { $("#basla").scrollIntoView(); return; }
  let html, ad, menu = h;
  if (SAYFALAR[h]) { html = SAYFALAR[h](); ad = BASLIK[h]; }
  const sv = h.match(/^(.+)-s(\d+)$/);
  let seviye = null, dh = h;
  if (sv && deneyim(sv[1])) { dh = sv[1]; seviye = +sv[2] - 1; }
  if (SAYFALAR[h]) {}
  else if (deneyim(dh)) { const d = deneyim(dh); html = deneyimSayfa(d); ad = d.baslik; menu = d.durum === "yasiyor" ? "yasayan" : "denedik"; }
  else if (fikir(h)) { html = fikirSayfa(fikir(h)); ad = fikir(h).baslik; menu = "yasayan"; }
  else if (icerik(h)) { html = icerikSayfa(icerik(h)); ad = icerik(h).baslik; menu = "arsiv"; }
  else if (h === "basla") { html = anasayfa(); ad = ""; menu = "anasayfa"; }
  else { html = `<section class="sayfa-bas"><div class="ic"><h1>Bu sayfa yok</h1><p><a href="#anasayfa">Ana sayfaya dön</a></p></div></section>`; ad = "Bulunamadı"; }
  const main = $("#sayfa");
  main.innerHTML = html;
  document.title = (ad ? ad + " · " : "") + V.site.ad;
  document.querySelectorAll(".ana-menu a").forEach(a => a.getAttribute("href") === "#" + menu ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("#anaMenu").classList.remove("acik"); $("#menuDugme").setAttribute("aria-expanded", "false");
  durum.tur = ""; durum.konu = ""; durum.q = "";
  listele();
  window.DUNYA.kureBaslat();
  window.DUNYA.seviyeBaslat(seviye);
  if (h === "basla") $("#basla").scrollIntoView();
  else if (seviye != null && $("#seviyeler")) $("#seviyeler").scrollIntoView();
  else window.scrollTo(0, 0);
  if (!ilk) { const t = main.querySelector("h1,h2"); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } }
  ilk = false;
}

function suz() {
  const q = durum.q.toLocaleLowerCase("tr");
  return V.icerikler.filter(x => (!durum.tur || x.tur === durum.tur) && (!durum.konu || x.konu === durum.konu) &&
    (!q || [x.baslik, x.ozet, x.konu, V.turler[x.tur].ad].join(" ").toLocaleLowerCase("tr").includes(q)));
}
function listele() {
  const son = $("#sonKartlar"), ar = $("#arsivKartlar");
  if (son) son.innerHTML = suz().slice(0, 6).map(kart).join("");
  if (ar) {
    const l = suz();
    ar.innerHTML = l.length ? l.map(kart).join("") : `<div class="bos-durum">Bu süzgeçle bir şey çıkmadı. Başka bir konu dene ya da aramayı temizle.</div>`;
    $("#sayac").textContent = `${l.length} içerik`;
  }
}

/* ---------- Olaylar ---------- */
addEventListener("hashchange", goster);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-tur],[data-konu]");
  if (b) {
    const ad = "tur" in b.dataset ? "tur" : "konu";
    durum[ad] = b.dataset[ad];
    b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    listele();
  }
  const ds = e.target.closest("[data-destek]");
  if (ds) {
    const f = fikir(ds.dataset.destek);
    if (f && !destekVerdi(f.id)) {
      try { localStorage.setItem("destek:" + f.id, "1"); } catch (err) {}
      document.querySelectorAll(`[data-destek-kutu="${f.id}"]`).forEach(k => k.outerHTML = destekHTML(f, k.classList.contains("kucuk")));
      document.querySelector(`[data-destek-kutu="${f.id}"] .destek-dugme`)?.classList.add("yeni");
    }
  }
  const d = e.target.closest("[data-dinle]");
  if (d) oynatAc(icerik(d.dataset.dinle));
});
document.addEventListener("input", e => { if (e.target.id === "aramaKutu") { durum.q = e.target.value; listele(); } });
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, m = f.querySelector(".form-durum");
  const ep = f.querySelector("input[type=email]");
  if (ep && ep.required && !/^\S+@\S+\.\S+$/.test(ep.value)) { m.className = "form-durum"; m.textContent = "Geçerli bir e-posta adresi yaz."; ep.focus(); return; }
  m.className = "form-durum tamam";
  m.textContent = "Teşekkürler. Bu taslakta gönderim kapalı; hiçbir bilgi bir yere gönderilmedi.";
  f.reset();
});

/* Yaşayan deneyimler alt menüsü */
$("#yasayanListe").innerHTML = yasayanlar().map(d => `<a href="#${kac(d.id)}">${kac(d.baslik)}</a>`).join("");
$("#acilirOk").addEventListener("click", () => {
  const a = $("#acilirOk").getAttribute("aria-expanded") !== "true";
  $("#acilirOk").setAttribute("aria-expanded", a);
  $("#acilir").classList.toggle("acik", a);
});
addEventListener("hashchange", () => { $("#acilir").classList.remove("acik"); $("#acilirOk").setAttribute("aria-expanded", "false"); });

/* Menü */
$("#menuDugme").addEventListener("click", () => {
  const acik = $("#anaMenu").classList.toggle("acik");
  $("#menuDugme").setAttribute("aria-expanded", acik);
});
addEventListener("keydown", e => { if (e.key === "Escape" && $("#anaMenu").classList.contains("acik")) { $("#anaMenu").classList.remove("acik"); $("#menuDugme").setAttribute("aria-expanded", "false"); $("#menuDugme").focus(); } });

/* Tema */
$("#temaDugme").addEventListener("click", () => {
  const r = document.documentElement;
  const simdi = r.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  r.dataset.theme = simdi === "dark" ? "light" : "dark";
  try { localStorage.setItem("tema", r.dataset.theme); } catch (err) {}
});

/* Yapışkan oynatıcı: önizleme, ses dosyası yok */
let oy = { sn: 0, top: 0, t: null };
const dk = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function oynatAc(x) {
  if (!x) return;
  clearInterval(oy.t);
  oy = { sn: 0, top: (parseInt(x.sure) || 20) * 60, t: null };
  $("#oyBaslik").textContent = `${V.turler[x.tur].ad} · ${x.baslik}`;
  $("#oyToplam").textContent = dk(oy.top);
  $("#oynatici").hidden = false;
  calDurdur(true);
}
function ciz() { $("#oyGecen").textContent = dk(oy.sn); $("#oyDolu").style.width = (oy.sn / oy.top * 100) + "%"; }
function calDurdur(cal) {
  clearInterval(oy.t); oy.t = null;
  if (cal) oy.t = setInterval(() => { oy.sn = Math.min(oy.top, oy.sn + 1); ciz(); if (oy.sn >= oy.top) calDurdur(false); }, 1000);
  $("#oynatSekil").setAttribute("d", cal ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M7 5v14l12-7z");
  $("#oynatDugme").setAttribute("aria-label", cal ? "Duraklat" : "Oynat");
  ciz();
}
$("#oynatDugme").addEventListener("click", () => calDurdur(!oy.t));
$("#oyKapat").addEventListener("click", () => { calDurdur(false); $("#oynatici").hidden = true; });

/* Radyo: akış adresi yoksa podcast bölümlerini sırayla çalan önizleme */
$("#radyoDugme").addEventListener("click", () => {
  const sira = V.icerikler.filter(x => x.tur === "podcast");
  const x = sira[Math.floor(Math.random() * sira.length)];
  oynatAc(x);
  $("#oyBaslik").textContent = `${V.radyo.ad} · şimdi: ${x.baslik}`;
});

/* Dışa aktarma: arşivin tamamı */
addEventListener("claude:export", e => {
  if ($("#arsivKartlar")) e.detail.setRows("#arsivKartlar", V.icerikler.map(x => ({
    "Başlık": x.baslik, "Tür": V.turler[x.tur].ad, "Konu": x.konu, "Süre": x.sure, "Maliyet": x.maliyet, "Zaman": x.zaman, "Zorluk": x.zorluk + "/5", "Adres": "#" + x.id })));
});

goster();
}
