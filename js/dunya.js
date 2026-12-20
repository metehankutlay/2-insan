/* Dünya: döndürülebilir küre, yakınlaşınca panorama gezgini, yaşayan deneyimlerin seviye sahneleri.
   Bağımlılık yok; her şey SVG. Yeni bir yer için: veri.js > yerler'e satır ekle, burada YER içine çizimini yaz. */
{
const V = window.VERI;
const kac = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const RAD = Math.PI / 180;

/* ---------- Ortak çizim parçaları ---------- */
// Basit insan figürü. x,y ayak hizası; s ölçek; poz: "ayakta" | "oturan".
function adam(x, y, s = 1, poz = "ayakta", renk = "#2f5d73", ek = "") {
  const ten = "#e8b48a";
  const govde = poz === "oturan"
    ? `<path d="M-14 -46 h28 v30 h-28z" fill="${renk}" rx="6"/><path d="M-12 -16 h34 v8 h-34z M16 -16 v16 h8 v-16z" fill="#33414d"/>`
    : `<rect x="-14" y="-62" width="28" height="36" rx="10" fill="${renk}"/><path d="M-10 -28 l-2 28 h9 l3 -22 l3 22 h9 l-2 -28z" fill="#33414d"/>`;
  const bas = poz === "oturan" ? -60 : -76;
  return `<g transform="translate(${x} ${y}) scale(${s})">${govde}<circle cx="0" cy="${bas}" r="13" fill="${ten}"/><path d="M-13 ${bas - 2} q13 -18 26 0 q-6 -6 -13 -6 q-7 0 -13 6z" fill="#3a2a20"/>${ek}</g>`;
}
const zemin = (gok = "gun") => gok === "gece"
  ? `<rect width="400" height="260" fill="#14213d"/>${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 71) % 400}" cy="${(i * 37) % 150}" r="${i % 4 ? 1.2 : 2}" fill="#fff" class="an-pirilti" style="animation-delay:${(i % 5) * .4}s"/>`).join("")}<path d="M0 210 Q200 180 400 205 V260 H0Z" fill="#1d3326"/>`
  : `<rect width="400" height="260" fill="var(--gok1)"/><rect y="120" width="400" height="140" fill="var(--gok2)" opacity=".6"/><path d="M0 200 Q120 170 230 192 T400 185 V260 H0Z" fill="var(--tepe1)"/><path d="M0 228 Q200 205 400 226 V260 H0Z" fill="var(--tepe2)"/>`;
const zeytinAgaci = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C3 -20 -6 -30 2 -48 M2 -34 C10 -42 18 -44 24 -54" stroke="#5b4636" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-6" cy="-56" rx="26" ry="15" fill="#7d9a6a"/><ellipse cx="20" cy="-60" rx="22" ry="13" fill="#6f9160"/><ellipse cx="6" cy="-72" rx="20" ry="11" fill="#a3bf8c"/></g>`;

/* ---------- Dünya yerleri: panorama sahneleri (400x260) ve küre simgeleri ---------- */
const YER = {
  zeytinlik: () => `${zemin()}<circle cx="330" cy="50" r="22" fill="#ffc46b"/>${[60, 150, 240].map((x, i) => zeytinAgaci(x, 210 - i * 4, 1.1)).join("")}${[105, 195, 285].map(x => zeytinAgaci(x, 232, .8)).join("")}<g transform="translate(300 150)"><rect width="60" height="44" fill="#efe3cf"/><path d="M-6 0 L30 -24 L66 0Z" fill="#b3472c"/><rect x="24" y="18" width="14" height="26" fill="#6b4a33"/></g>`,
  kamp: () => `${zemin("gece")}<g transform="translate(150 120)"><path d="M0 92 L60 0 L120 92Z" fill="#e8551d"/><path d="M60 0 L78 92 L42 92Z" fill="#9c3412"/><path d="M52 92 L60 56 L68 92Z" fill="#ffd28a"/></g><g transform="translate(300 210)"><path d="M-18 0 l36 -8 M-18 -8 l36 8" stroke="#6b4a33" stroke-width="6" stroke-linecap="round"/><path class="an-alev" d="M0 -8 C-14 -24 -4 -38 0 -50 C4 -38 14 -24 0 -8Z" fill="#ffb347"/><path class="an-alev" style="animation-delay:.2s" d="M0 -8 C-7 -18 -2 -26 0 -32 C2 -26 7 -18 0 -8Z" fill="#fff1c1"/></g>${[40, 360].map(x => `<path d="M${x} 210 l-22 0 l22 -70 l22 70z" fill="#173022"/>`).join("")}`,
  poligon: () => `${zemin()}<rect x="0" y="150" width="400" height="12" fill="#6b5a48"/>${[90, 200, 310].map(x => `<g transform="translate(${x} 110)"><rect x="-3" y="20" width="6" height="50" fill="#6b4a33"/><circle r="30" fill="#fff"/><circle r="22" fill="#2a2f3a"/><circle r="14" fill="#fff"/><circle r="6" fill="#e8551d"/></g>`).join("")}${adam(60, 240, .9, "ayakta", "#556b2f", `<path d="M-15 -84 a15 15 0 0 1 30 0" stroke="#222" stroke-width="5" fill="none"/><rect x="-19" y="-84" width="8" height="12" rx="3" fill="#e8551d"/><rect x="11" y="-84" width="8" height="12" rx="3" fill="#e8551d"/>`)}<text x="200" y="250" text-anchor="middle" font-size="13" fill="#15201a" font-family="Figtree,sans-serif">eğitmen eşliğinde, lisanslı poligon</text>`,
  kosu: () => `${zemin()}<circle cx="70" cy="60" r="26" fill="#ffb347"/><path d="M0 260 C120 220 160 210 220 214 S340 220 400 196" stroke="#f3e2c8" stroke-width="26" fill="none"/><path d="M0 260 C120 220 160 210 220 214 S340 220 400 196" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" fill="none"/><g class="an-zipla">${adam(220, 206, .8, "ayakta", "#e8551d")}</g><g transform="translate(330 150)"><rect x="-2" y="0" width="4" height="50" fill="#555"/><rect x="-22" y="-20" width="44" height="22" rx="4" fill="#2f5d73"/><text x="0" y="-4" fill="#fff" font-size="13" text-anchor="middle" font-family="Figtree,sans-serif">5 km</text></g>`,
  padel: () => `${zemin()}<g transform="translate(60 110)"><path d="M0 110 L60 0 H220 L280 110Z" fill="#2f6fb3"/><path d="M140 0 V110" stroke="#fff" stroke-width="3"/><path d="M20 74 H260 M40 38 H240" stroke="#fff" stroke-width="2"/><path d="M30 56 H250" stroke="#222" stroke-width="5"/><path d="M0 110 L60 0 V-30 L0 80Z M280 110 L220 0 V-30 L280 80Z" fill="#cfe6f3" opacity=".55"/></g><circle class="an-top" cx="190" cy="130" r="7" fill="#d7ff3a"/>`,
  sup: () => `${zemin()}<rect y="170" width="400" height="90" fill="#5fb3d6"/><path class="an-dalga" d="M0 190 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/><g class="an-salla"><ellipse cx="200" cy="200" rx="80" ry="8" fill="#e8551d"/>${adam(200, 196, .75, "ayakta", "#2f5d73", `<path d="M20 -60 L46 20" stroke="#3a2a20" stroke-width="4"/>`)}</g>`,
  kahve: () => `${zemin()}<g transform="translate(40 110)"><rect width="200" height="100" fill="#efe3cf"/><path d="M-10 0 H210 L190 -30 H10Z" fill="#8a5a3b"/><path d="M0 26 H200 L190 40 H10Z" fill="#c2410c"/><rect x="80" y="50" width="40" height="50" fill="#6b4a33"/><rect x="20" y="50" width="40" height="30" fill="#bfe3f0"/><rect x="140" y="50" width="40" height="30" fill="#bfe3f0"/></g><g transform="translate(290 220)"><rect x="-40" y="-26" width="80" height="6" fill="#6b4a33"/><rect x="-36" y="-20" width="4" height="20" fill="#6b4a33"/><rect x="32" y="-20" width="4" height="20" fill="#6b4a33"/><path d="M-20 -44 h10 l-2 18 h-6z M10 -44 h10 l-2 18 h-6z" fill="#c2410c" opacity=".85"/><path class="an-buhar" d="M-15 -50 q4 -8 0 -16 M15 -50 q4 -8 0 -16" stroke="#fff" stroke-width="2" fill="none"/></g><g transform="translate(360 210)"><path d="M0 0 C2 -30 -4 -50 4 -80" stroke="#5b4636" stroke-width="8"/><circle cx="0" cy="-96" r="34" fill="#6aa37a"/></g>`,
  teleskop: () => `${zemin("gece")}<circle cx="320" cy="60" r="18" fill="#e9d9a6"/><ellipse cx="320" cy="60" rx="34" ry="8" fill="none" stroke="#f4efd8" stroke-width="3" transform="rotate(-18 320 60)"/><g transform="translate(170 140)" stroke="#cbd3ea" stroke-width="5" stroke-linecap="round"><path d="M20 70 L40 20 L60 70 M40 20 V70"/><rect x="0" y="-8" width="90" height="22" rx="6" fill="#d9dfe8" stroke="none" transform="rotate(-30 40 10)"/></g>`,
  kultur: () => `${zemin()}<g transform="translate(80 120)"><path d="M0 90 L30 10 H210 L240 90Z" fill="#2b2622"/><path d="M30 10 L120 -10 L210 10Z" fill="#3a332d"/><rect x="95" y="40" width="50" height="50" fill="#b3472c"/>${[0, 1, 2].map(i => `<path d="M${120} ${48 + i * 14} l7 7 l-7 7 l-7 -7z" fill="#f6e3d3"/>`).join("")}</g><g transform="translate(40 228)">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 20} 0 l8 8 l-8 8 l-8 -8z" fill="${i % 2 ? "#2d4a6b" : "#b3472c"}"/>`).join("")}</g>`
};
// Küre üzerindeki küçük simgeler (merkez 0,0, yaklaşık 36 birim).
const SIMGE = {
  zeytinlik: `<path d="M0 14 C1 4 -3 -2 1 -8" stroke="#5b4636" stroke-width="3" fill="none"/><ellipse cx="-4" cy="-10" rx="11" ry="7" fill="#7d9a6a"/><ellipse cx="6" cy="-13" rx="9" ry="6" fill="#a3bf8c"/>`,
  kamp: `<path d="M-14 12 L0 -12 L14 12Z" fill="#e8551d"/><path d="M0 -12 L4 12 L-4 12Z" fill="#9c3412"/>`,
  poligon: `<circle r="12" fill="#fff"/><circle r="8" fill="#2a2f3a"/><circle r="4" fill="#e8551d"/>`,
  kosu: `<path d="M-12 10 C-4 -2 4 4 12 -8" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="4 3"/><circle cx="10" cy="-10" r="4" fill="#e8551d"/>`,
  padel: `<path d="M-14 10 L-8 -8 H8 L14 10Z" fill="#2f6fb3"/><path d="M-11 2 H11" stroke="#fff" stroke-width="2"/>`,
  sup: `<ellipse rx="14" ry="5" fill="#5fb3d6"/><ellipse cy="-2" rx="11" ry="3" fill="#e8551d"/><path d="M0 -4 V-16" stroke="#2f5d73" stroke-width="3"/>`,
  kahve: `<path d="M-6 -10 H6 L4 10 H-4Z" fill="#fff"/><path d="M-5 -2 H5 L4 10 H-4Z" fill="#c2410c"/>`,
  teleskop: `<rect x="-12" y="-6" width="22" height="8" rx="3" fill="#d9dfe8" transform="rotate(-30)"/><path d="M-4 12 L0 0 L4 12" stroke="#cbd3ea" stroke-width="2" fill="none"/>`,
  kultur: `<path d="M-14 10 L-10 -6 H10 L14 10Z" fill="#2b2622"/><path d="M0 -2 l4 4 l-4 4 l-4 -4z" fill="#b3472c"/>`
};

/* ---------- Seviye sahneleri (yaşayan deneyim) ---------- */
const bulut = icerik => `<g class="an-sallan"><circle cx="248" cy="138" r="5" fill="#fff"/><circle cx="262" cy="118" r="8" fill="#fff"/><path d="M270 96 c-10 -24 20 -40 36 -26 c10 -22 50 -16 50 10 c24 0 26 34 4 40 c0 22 -36 26 -46 10 c-14 14 -44 8 -44 -12 c-12 -4 -12 -18 0 -22z" fill="#fff" stroke="#d5dde3" stroke-width="2"/><g transform="translate(320 92)">${icerik}</g></g>`;
const SAHNE = {
  dusunce: () => `${zemin()}<rect x="70" y="182" width="110" height="10" rx="3" fill="#8a5a3b"/><rect x="80" y="190" width="6" height="22" fill="#6b4a33"/><rect x="164" y="190" width="6" height="22" fill="#6b4a33"/>${adam(130, 196, 1, "oturan")}${bulut(`<path d="M-18 14 C-6 4 6 -4 22 -12" stroke="#5b4636" stroke-width="3" fill="none"/><ellipse cx="-8" cy="6" rx="8" ry="5" fill="#6f9160" transform="rotate(-30 -8 6)"/><ellipse cx="6" cy="-4" rx="8" ry="5" fill="#7d9a6a" transform="rotate(-30 6 -4)"/><ellipse cx="0" cy="14" rx="6" ry="8" fill="#3d5a35"/><ellipse cx="14" cy="4" rx="5" ry="7" fill="#556b2f"/>`)}`,
  hedef: () => `${zemin()}<rect x="70" y="182" width="110" height="10" rx="3" fill="#8a5a3b"/>${adam(130, 196, 1, "oturan")}${bulut(`<circle r="18" fill="#fff" stroke="#2a2f3a" stroke-width="3"/><circle r="11" fill="#2a2f3a"/><circle r="5" fill="#e8551d"/>`)}`,
  ilan: () => `${zemin()}${adam(140, 236, 1.1, "ayakta", "#2f5d73", `<path d="M10 -52 l16 -10" stroke="#e8b48a" stroke-width="7" stroke-linecap="round"/>`)}<g transform="translate(200 60)"><rect width="110" height="180" rx="16" fill="#1f2d3a"/><rect x="8" y="16" width="94" height="148" rx="6" fill="#fff"/><clipPath id="ekran"><rect x="8" y="16" width="94" height="148" rx="6"/></clipPath><g clip-path="url(#ekran)"><g class="an-kaydir">${Array.from({ length: 8 }, (_, i) => `<g transform="translate(14 ${22 + i * 44})"><rect width="82" height="38" rx="5" fill="${i % 3 === 1 ? "#ffe1cc" : "#eef4ea"}"/><rect x="4" y="4" width="26" height="30" rx="3" fill="#7d9a6a"/><rect x="36" y="8" width="40" height="6" rx="3" fill="#526058"/><rect x="36" y="20" width="28" height="6" rx="3" fill="#e8551d"/></g>`).join("")}</g></g></g>`,
  arastirma: () => `${zemin()}<rect x="40" y="176" width="320" height="12" fill="#8a5a3b"/><rect x="56" y="188" width="8" height="50" fill="#6b4a33"/><rect x="336" y="188" width="8" height="50" fill="#6b4a33"/>${adam(110, 236, 1, "ayakta", "#2f5d73")}<g transform="translate(150 120)"><rect width="90" height="56" rx="4" fill="#33414d"/><rect x="6" y="6" width="78" height="42" fill="#bfe3f0"/><path d="M-6 56 h102 l-8 8 h-86z" fill="#526058"/></g><g transform="translate(260 118)"><rect width="80" height="58" fill="#f3e9da"/><path d="M8 40 C24 20 40 46 56 20 S72 30 76 16" stroke="#7d9a6a" stroke-width="3" fill="none"/><circle cx="30" cy="28" r="4" fill="#e8551d"/><g class="an-buyutec"><circle cx="40" cy="26" r="12" fill="#ffffff55" stroke="#2a2f3a" stroke-width="3"/><path d="M49 35 l12 12" stroke="#2a2f3a" stroke-width="5" stroke-linecap="round"/></g></g>${[0, 1, 2].map(i => `<rect x="${60 + i * 4}" y="${164 - i * 10}" width="50" height="10" fill="${["#b3472c", "#2d4a6b", "#7d9a6a"][i]}"/>`).join("")}`,
  gezi: () => `<rect width="400" height="260" fill="var(--gok1)"/><g class="an-arka">${[0, 1].map(k => `<g transform="translate(${k * 400} 0)"><path d="M0 170 Q100 120 200 160 T400 150 V260 H0Z" fill="var(--tepe1)"/>${[40, 140, 260, 340].map(x => zeytinAgaci(x, 186, .7)).join("")}</g>`).join("")}</g><rect y="200" width="400" height="60" fill="#55606b"/><path d="M0 230 H400" stroke="#fff" stroke-width="4" stroke-dasharray="20 16" class="an-serit"/><g transform="translate(150 178)" class="an-sars"><rect x="0" y="10" width="110" height="32" rx="10" fill="#e8551d"/><path d="M18 10 L34 -10 H80 L96 10Z" fill="#e8551d"/><path d="M26 8 L38 -6 H56 V8Z M62 8 V-6 H78 L90 8Z" fill="#bfe3f0"/><circle cx="26" cy="44" r="11" fill="#222"/><circle cx="86" cy="44" r="11" fill="#222"/></g>`,
  pazarlik: () => `${zemin()}${adam(140, 236, 1.05, "ayakta", "#2f5d73", `<path d="M12 -52 l30 8" stroke="#e8b48a" stroke-width="7" stroke-linecap="round"/>`)}${adam(260, 236, 1.05, "ayakta", "#8a5a3b", `<path d="M-12 -52 l-30 8" stroke="#e8b48a" stroke-width="7" stroke-linecap="round"/>`)}<g class="an-konus"><rect x="70" y="40" width="90" height="40" rx="12" fill="#fff"/><text x="115" y="67" text-anchor="middle" font-size="18" font-family="Figtree,sans-serif" fill="#15201a">₺ ?</text></g><g class="an-konus" style="animation-delay:1.2s"><rect x="240" y="40" width="90" height="40" rx="12" fill="#fff"/><text x="285" y="67" text-anchor="middle" font-size="18" font-family="Figtree,sans-serif" fill="#15201a">₺ !</text></g>`,
  tapu: () => `${zemin()}<rect x="70" y="170" width="260" height="12" fill="#8a5a3b"/><g transform="translate(150 120)"><rect width="100" height="50" fill="#fff" stroke="#d5dde3"/><rect x="10" y="10" width="60" height="5" fill="#526058"/><rect x="10" y="22" width="80" height="5" fill="#aab4ad"/><circle class="an-muhur-iz" cx="74" cy="36" r="9" fill="none" stroke="#b3472c" stroke-width="3"/></g><g class="an-muhur" transform="translate(224 70)"><rect x="-6" y="0" width="12" height="40" rx="4" fill="#6b4a33"/><rect x="-14" y="38" width="28" height="12" rx="3" fill="#b3472c"/></g>`,
  budama: () => `${zemin()}${zeytinAgaci(200, 230, 2)}<g transform="translate(250 120)" class="an-makas"><path d="M0 0 l26 -10 M0 0 l26 10" stroke="#555" stroke-width="5" stroke-linecap="round"/><circle cx="-8" cy="-6" r="7" fill="none" stroke="#e8551d" stroke-width="4"/><circle cx="-8" cy="6" r="7" fill="none" stroke="#e8551d" stroke-width="4"/></g>`,
  hasat: () => `${zemin()}<path d="M60 236 L340 236 L320 246 L80 246Z" fill="#2f5d73" opacity=".6"/>${zeytinAgaci(200, 236, 2)}${[0, 1, 2, 3, 4].map(i => `<circle class="an-dus" style="animation-delay:${i * .5}s" cx="${170 + i * 16}" cy="120" r="5" fill="#3d5a35"/>`).join("")}`,
  fabrika: () => `${zemin()}<g transform="translate(70 120)"><rect width="140" height="90" fill="#aab4ad"/><path d="M0 0 L35 -24 V0 L70 -24 V0 L105 -24 V0 L140 -24 V0Z" fill="#8c958f"/><rect x="110" y="-60" width="18" height="60" fill="#6b5a48"/><circle class="an-duman" cx="119" cy="-66" r="10" fill="#e6ebe8"/><circle class="an-duman" style="animation-delay:1s" cx="119" cy="-66" r="10" fill="#e6ebe8"/></g><g transform="translate(270 140)"><path d="M10 0 h20 v12 l10 14 v58 h-40 v-58 l10 -14z" fill="#cfe6c2" stroke="#7d9a6a" stroke-width="2"/><rect x="2" y="50" width="36" height="34" fill="#c9b23a"/></g><path class="an-damla" d="M290 110 q-6 10 0 14 q6 -4 0 -14z" fill="#c9b23a"/>`,
  poligon: () => YER.poligon(),
  sonraki: () => `<rect width="400" height="260" fill="var(--kart)"/><g fill="none" stroke="var(--soluk)" stroke-width="3" stroke-dasharray="8 8">${adam(200, 220, 1.2, "ayakta", "transparent").replace(/fill="[^"]+"/g, 'fill="none"')}</g><text x="200" y="120" text-anchor="middle" font-size="64" font-family="Fraunces,serif" fill="var(--soluk)">?</text>`
};

/* ---------- Küre ---------- */
// Hayali kıtalar: merkez (enlem, boylam), yarıçap (derece), şekil tohumu.
const KITA = [[18, -20, 20, 1], [-8, 40, 18, 2], [40, 30, 13, 3], [5, 95, 17, 4], [-30, 120, 15, 5], [30, 160, 15, 6], [-20, -150, 17, 7], [35, -100, 16, 8], [-35, -60, 15, 9], [-62, 10, 12, 10], [64, -50, 11, 11]];
const kitaNoktalari = KITA.map(([la, lo, r, t]) => Array.from({ length: 36 }, (_, i) => {
  const a = i / 36 * Math.PI * 2, rr = r * (1 + .22 * Math.sin(3 * a + t) + .12 * Math.sin(5 * a + 2 * t));
  const lat = la + rr * Math.sin(a);
  return [lat, lo + rr * Math.cos(a) / Math.max(.3, Math.cos(lat * RAD))];
}));

// Panodan gelen fikirler için genel çizim: tepede ampullü bir tabela
YER.fikir = () => `${zemin()}<g transform="translate(200 120)"><path d="M-4 90 V10 M4 90 V10" stroke="#8a5a3b" stroke-width="6"/><rect x="-60" y="-30" width="120" height="44" rx="8" fill="#f3e6cf" stroke="#8a5a3b" stroke-width="4" stroke-dasharray="8 6"/><circle cx="0" cy="-62" r="20" fill="#ffd27a" class="an-nabiz"/><rect x="-8" y="-44" width="16" height="10" fill="#8a8f98"/><text x="0" y="0" text-anchor="middle" font-size="26" font-weight="800" fill="#7a5bb5">?</text></g>`;
YER.gokyuzu = YER.gokyuzu || YER.teleskop;
SIMGE.fikir = `<circle r="12" fill="#ffd27a" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/><text y="5" text-anchor="middle" font-size="15" font-weight="800" fill="#7a5bb5">?</text>`;
SIMGE.gokyuzu = SIMGE.gokyuzu || SIMGE.teleskop;
const fikirMi = id => (V.fikirler || []).some(f => f.id === id);

/* HF ile üretilen görseller (img/yer, img/sahne). Olmayan için SVG çizim kullanılır. */
const GORSEL = {
  yer: new Set(["gokyuzu","ay","zeytinlik","kamp","poligon","kosu","padel","sup","kahve","teleskop","kultur"]),
  sahne: new Set(["dusunce","ilan","arastirma","gezi","pazarlik","tapu","budama","hasat","fabrika","hedef","poligon"])
};
function resim(tur, ad, svg) {
  return GORSEL[tur].has(ad)
    ? `<span class="gorsel"><img src="img/${tur}/${ad}.webp" alt="" loading="lazy" decoding="async" width="1248" height="832"></span>`
    : `<svg viewBox="0 0 400 260" aria-hidden="true">${svg()}</svg>`;
}

function kureHTML() {
  const yasayanlar = new Set(V.deneyimler.filter(d => d.durum === "yasiyor").map(d => d.id));
  return `<div class="dunya" id="dunya" data-kip="kure">
    <div class="kure-sahne">
      <svg class="kure" id="kure" viewBox="0 0 600 600" role="img" aria-label="Denediklerimizin dünyası. Sürükleyerek döndür, bir yere tıklayarak yakınlaş.">
        <defs>
          <radialGradient id="kOkyanus" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="var(--okyanus1)"/><stop offset="1" stop-color="var(--okyanus2)"/></radialGradient>
          <radialGradient id="kIsik" cx="32%" cy="28%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
          ${Object.entries(SIMGE).map(([k, v]) => `<symbol id="s-${k}" viewBox="-20 -20 40 40" overflow="visible">${v}</symbol>`).join("")}
        </defs>
        <circle id="kAtmosfer" cx="300" cy="300" r="262" fill="none" stroke="var(--atmosfer)" stroke-width="14" opacity=".5"/>
        <circle id="kDeniz" cx="300" cy="300" r="250" fill="url(#kOkyanus)"/>
        <g id="kKitalar">${KITA.map(() => `<path fill="var(--kara)" stroke="var(--kara-kenar)" stroke-width="2"/>`).join("")}</g>
        <circle id="kGolge" cx="300" cy="300" r="250" fill="url(#kIsik)" pointer-events="none"/>
        <g id="kYerler">${V.yerler.map(y => `<g class="k-yer${yasayanlar.has(y.hedef) ? " yasiyor" : ""}${fikirMi(y.hedef) ? " fikir" : ""}" data-yer="${kac(y.id)}" tabindex="0" role="button" aria-label="${kac(y.ad)}${yasayanlar.has(y.hedef) ? ", yaşayan deneyim" : ""}${fikirMi(y.hedef) ? ", fikir, gerçekleşmeyi bekliyor" : ""}">
          ${yasayanlar.has(y.hedef) ? `<circle class="nabiz" r="20"/>` : ""}<circle r="22" class="k-taban"/><use href="#s-${y.cizim}" x="-18" y="-18" width="36" height="36"/>
          <text y="38" text-anchor="middle">${kac(y.ad)}</text></g>`).join("")}</g>
      </svg>
      <div class="kure-arac">
        <button type="button" class="yuv-dugme" id="kUzak" aria-label="Uzaklaş">−</button>
        <button type="button" class="yuv-dugme" id="kYakin" aria-label="Yakınlaş">+</button>
        <button type="button" class="dugme kucuk" id="kPanorama">Yakından gez</button>
      </div>
      <p class="kure-ipucu el">sürükle, döndür, bir yere dokun</p>
    </div>
    ${window.DUNYA3D ? window.DUNYA3D.html() : ""}
    <div class="panorama" id="panorama" hidden>
      <div class="pano-ust">
        <button type="button" class="dugme kucuk ikincil" id="pKure">Küreye dön</button>
        <span class="soluk" id="pSayac" aria-live="polite"></span>
        <span class="pano-oklar"><button type="button" class="yuv-dugme" id="pGeri" aria-label="Önceki yer">‹</button><button type="button" class="yuv-dugme" id="pIleri" aria-label="Sonraki yer">›</button></span>
      </div>
      <div class="pano-serit" id="pSerit" tabindex="0" aria-label="Yerler, yana kaydır">
        ${V.yerler.map(y => {
          const d = V.deneyimler.find(x => x.id === y.hedef), yas = d && d.durum === "yasiyor", fk = fikirMi(y.hedef);
          return `<a class="pano-yer${yas ? " yasiyor" : ""}${fk ? " fikir" : ""}" href="#${kac(y.hedef)}" data-yer="${kac(y.id)}">
            ${resim("yer", y.gorsel || y.cizim, YER[y.cizim] || YER.fikir)}
            <span class="pano-alt"><b>${kac(y.ad)}</b>${yas ? `<span class="durum yasiyor">yaşıyor</span>` : fk ? `<span class="durum fikir">fikir · gerçekleşmeyi bekliyor</span>` : d && d.durum === "vazgecildi" ? `<span class="durum">vazgeçildi</span>` : ""}<span class="soluk">${yas ? "Yaşayan deneyime git" : fk ? "Fikre bak, destek ver" : "İçeriğe git"} →</span></span></a>`;
        }).join("")}
      </div>
    </div>
  </div>`;
}

function kureBaslat() {
  const svg = document.getElementById("kure");
  if (!svg) return;
  const ucBoyut = window.DUNYA3D ? window.DUNYA3D.baslat() : false;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const k = { lon: 10, lat: 18, olcek: 1, hiz: azHareket ? 0 : .08, surukle: null, son: 0, vx: 0, vy: 0 };
  const yollar = [...svg.querySelectorAll("#kKitalar path")];
  const yerler = [...svg.querySelectorAll(".k-yer")];
  const yerVeri = yerler.map(g => V.yerler.find(y => y.id === g.dataset.yer));
  const deniz = svg.querySelector("#kDeniz"), golge = svg.querySelector("#kGolge"), atm = svg.querySelector("#kAtmosfer");

  function izdus(lat, lon) {
    const f = lat * RAD, l = (lon - k.lon) * RAD, f0 = k.lat * RAD;
    const x = Math.cos(f) * Math.sin(l);
    const y = Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(l);
    const z = Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(l);
    return [x, y, z];
  }
  function ciz() {
    const R = 250 * k.olcek;
    [deniz, golge].forEach(c => c.setAttribute("r", R));
    atm.setAttribute("r", R + 12);
    kitaNoktalari.forEach((pts, i) => {
      let gorunur = 0;
      const d = pts.map(([la, lo], j) => {
        let [x, y, z] = izdus(la, lo);
        if (z > 0) gorunur++; else { const h = Math.hypot(x, y) || 1; x /= h; y /= h; }
        return (j ? "L" : "M") + (300 + R * x).toFixed(1) + " " + (300 - R * y).toFixed(1);
      }).join("") + "Z";
      yollar[i].setAttribute("d", gorunur ? d : "");
    });
    yerler.forEach((g, i) => {
      const [x, y, z] = izdus(yerVeri[i].enlem, yerVeri[i].boylam);
      const s = (.55 + .65 * z) * Math.min(1.5, k.olcek);
      g.setAttribute("transform", `translate(${(300 + R * x).toFixed(1)} ${(300 - R * y).toFixed(1)}) scale(${s.toFixed(3)})`);
      g.style.display = z > .08 ? "" : "none";
      g.style.opacity = Math.min(1, z * 2.4).toFixed(2);
    });
  }
  function dongu(t) {
    if (!svg.isConnected) return;
    const dt = Math.min(50, t - (k.son || t)); k.son = t;
    if (!k.surukle) {
      k.lon -= (k.hiz + k.vx) * dt / 16;
      k.lat = Math.max(-60, Math.min(60, k.lat + k.vy * dt / 16));
      k.vx *= .94; k.vy *= .94;
    }
    ciz();
    requestAnimationFrame(dongu);
  }
  svg.addEventListener("pointerdown", e => {
    if (e.target.closest(".k-yer")) return;
    k.surukle = { x: e.clientX, y: e.clientY }; k.vx = k.vy = 0;
    svg.setPointerCapture(e.pointerId); svg.classList.add("tutuldu");
  });
  svg.addEventListener("pointermove", e => {
    if (!k.surukle) return;
    const olc = 180 / (svg.clientWidth * k.olcek);
    const dx = (e.clientX - k.surukle.x) * olc, dy = (e.clientY - k.surukle.y) * olc;
    k.lon -= dx; k.lat = Math.max(-60, Math.min(60, k.lat + dy));
    k.vx = dx * .3; k.vy = dy * .3; k.surukle = { x: e.clientX, y: e.clientY };
  });
  const birak = () => { k.surukle = null; svg.classList.remove("tutuldu"); };
  svg.addEventListener("pointerup", birak); svg.addEventListener("pointercancel", birak);
  svg.addEventListener("keydown", e => {
    const m = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key];
    if (m && !e.target.closest(".k-yer")) { e.preventDefault(); k.lon += m[0]; k.lat = Math.max(-60, Math.min(60, k.lat + m[1])); }
  });
  svg.tabIndex = 0;

  // Yakınlaşma: düğmeler, ctrl+tekerlek ya da iki parmak. Belli bir eşikten sonra panoramaya geçer.
  const dunya = document.getElementById("dunya");
  const olcekle = f => {
    k.olcek = Math.max(.75, Math.min(1.6, k.olcek * f));
    if (k.olcek >= 1.6) panoramaAc(onYer());
  };
  const onYer = () => {
    let en = 0, ez = -2;
    yerVeri.forEach((y, i) => { const z = izdus(y.enlem, y.boylam)[2]; if (z > ez) { ez = z; en = i; } });
    return yerVeri[en].id;
  };
  document.getElementById("kYakin").onclick = () => olcekle(1.18);
  document.getElementById("kUzak").onclick = () => olcekle(1 / 1.18);
  document.getElementById("kPanorama").onclick = () => panoramaAc(onYer());
  svg.addEventListener("wheel", e => { if (!e.ctrlKey) return; e.preventDefault(); olcekle(e.deltaY < 0 ? 1.06 : 1 / 1.06); }, { passive: false });
  let ilkMesafe = 0;
  svg.addEventListener("touchmove", e => {
    if (e.touches.length !== 2) return;
    const m = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    if (ilkMesafe) olcekle(m / ilkMesafe);
    ilkMesafe = m; e.preventDefault();
  }, { passive: false });
  svg.addEventListener("touchend", () => { ilkMesafe = 0; });

  // Yere tıklama: o yere döner, yakınlaşır, panoramada o yer açılır.
  const yereGit = id => {
    const y = V.yerler.find(v => v.id === id);
    const hedefLon = y.boylam, hedefLat = Math.max(-60, Math.min(60, y.enlem));
    const bas = { lon: k.lon, lat: k.lat, o: k.olcek }, t0 = performance.now();
    let fark = ((hedefLon - bas.lon + 540) % 360) - 180;
    k.hiz = 0;
    const adim = t => {
      const p = Math.min(1, (t - t0) / (azHareket ? 1 : 700)), e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      k.lon = bas.lon + fark * e; k.lat = bas.lat + (hedefLat - bas.lat) * e; k.olcek = bas.o + (1.6 - bas.o) * e;
      if (p < 1) requestAnimationFrame(adim); else panoramaAc(id);
    };
    requestAnimationFrame(adim);
  };
  yerler.forEach(g => {
    g.addEventListener("click", () => yereGit(g.dataset.yer));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); yereGit(g.dataset.yer); } });
  });

  // Panorama
  const pano = document.getElementById("panorama"), serit = document.getElementById("pSerit");
  const kartlar = [...serit.children];
  function panoramaAc(id) {
    dunya.dataset.kip = "panorama";
    pano.hidden = false;
    const i = Math.max(0, kartlar.findIndex(c => c.dataset.yer === id));
    serit.scrollTo({ left: kartlar[i].offsetLeft - serit.offsetLeft - 16, behavior: "instant" });
    sayac();
    serit.focus({ preventScroll: true });
  }
  function kureyeDon() {
    dunya.dataset.kip = "kure"; pano.hidden = true;
    k.olcek = 1; k.hiz = azHareket ? 0 : .08; svg.focus({ preventScroll: true });
  }
  const aktif = () => { const x = serit.scrollLeft + 20; let i = 0; kartlar.forEach((c, j) => { if (c.offsetLeft - serit.offsetLeft <= x) i = j; }); return i; };
  const sayac = () => { document.getElementById("pSayac").textContent = `${aktif() + 1} / ${kartlar.length} · ${V.yerler[aktif()].ad}`; };
  let pHedef = null, pSure;
  const kaydir = d => { const i = Math.max(0, Math.min(kartlar.length - 1, (pHedef ?? aktif()) + d)); pHedef = i; serit.scrollTo({ left: kartlar[i].offsetLeft - serit.offsetLeft - 16, behavior: azHareket ? "instant" : "smooth" }); };
  serit.addEventListener("scroll", () => { requestAnimationFrame(sayac); clearTimeout(pSure); pSure = setTimeout(() => pHedef = null, 150); });
  serit.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); kaydir(1); } if (e.key === "ArrowLeft") { e.preventDefault(); kaydir(-1); } if (e.key === "Escape") kureyeDon(); });
  serit.addEventListener("wheel", e => { if (e.ctrlKey && e.deltaY > 0) { e.preventDefault(); kureyeDon(); } }, { passive: false });
  document.getElementById("pKure").onclick = kureyeDon;
  document.getElementById("pGeri").onclick = () => kaydir(-1);
  document.getElementById("pIleri").onclick = () => kaydir(1);

  dunya.panoramaAc = panoramaAc;
  ciz();
  if (!ucBoyut) requestAnimationFrame(dongu);
}

/* ---------- Yaşayan deneyim: seviye şeridi ---------- */
function seviyeHTML(d) {
  const tur = t => V.turler[t].ad.toLowerCase();
  const etiket = { tamam: "geçildi", suruyor: "şu an burada", sirada: "sırada" };
  return `<div class="seviyeler" id="seviyeler">
    <div class="pano-ust">
      <span class="soluk" id="sSayac" aria-live="polite"></span>
      <span class="pano-oklar"><button type="button" class="yuv-dugme" id="sGeri" aria-label="Önceki seviye">‹</button><button type="button" class="yuv-dugme" id="sIleri" aria-label="Sonraki seviye">›</button></span>
    </div>
    <div class="seviye-serit" id="sSerit" tabindex="0" aria-label="Seviyeler, yana kaydır">
      ${d.bolumler.map((b, i) => `<article class="seviye ${b.durum}" id="${kac(d.id)}-s${i + 1}">
        ${resim("sahne", b.sahne, SAHNE[b.sahne] || SAHNE.sonraki)}
        <div class="seviye-alt">
          <p class="seviye-no">Seviye ${i + 1} <span class="durum ${b.durum}">${etiket[b.durum]}</span></p>
          <h3>${b.icerik ? `<a href="#${kac(b.icerik)}">${kac(b.baslik)}</a>` : kac(b.baslik)}</h3>
          <p class="soluk">${tur(b.tur)} · ${kac(b.ozet)}</p>
        </div></article>`).join("")}
      ${d.durum === "yasiyor" ? `<article class="seviye sirada sonraki"><svg viewBox="0 0 400 260" aria-hidden="true">${SAHNE.sonraki()}</svg>
        <div class="seviye-alt"><p class="seviye-no">Seviye ${d.bolumler.length + 1}</p><h3>Sıradaki seviye</h3><p class="soluk">Bu deneyim yaşıyor. Yeni bir adım attıkça buraya eklenir.</p></div></article>` : ""}
    </div>
  </div>`;
}
function seviyeBaslat(secili) {
  const serit = document.getElementById("sSerit");
  if (!serit) return;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const kartlar = [...serit.children];
  const aktif = () => { const x = serit.scrollLeft + 20; let i = 0; kartlar.forEach((c, j) => { if (c.offsetLeft - serit.offsetLeft <= x) i = j; }); return i; };
  const sayac = () => { document.getElementById("sSayac").textContent = `${aktif() + 1} / ${kartlar.length}`; };
  let hedef = null, sure;
  const git = (i, anlik) => { i = Math.max(0, Math.min(kartlar.length - 1, i)); hedef = i; serit.scrollTo({ left: kartlar[i].offsetLeft - serit.offsetLeft - 16, behavior: anlik || azHareket ? "instant" : "smooth" }); };
  const sira = () => hedef ?? aktif();
  serit.addEventListener("scroll", () => { requestAnimationFrame(sayac); clearTimeout(sure); sure = setTimeout(() => hedef = null, 150); });
  serit.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); git(sira() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); git(sira() - 1); } });
  document.getElementById("sGeri").onclick = () => git(sira() - 1);
  document.getElementById("sIleri").onclick = () => git(sira() + 1);
  // Açılışta şu anki seviyeye (ya da adresteki seviyeye) git
  const su = secili ?? kartlar.findIndex(k => k.classList.contains("suruyor"));
  git(su < 0 ? 0 : su, true);
  if (secili != null) kartlar[secili]?.classList.add("vurgu");
  sayac();
}

window.DUNYA = { kureHTML, kureBaslat, seviyeHTML, seviyeBaslat, sahne: c => (SAHNE[c] || SAHNE.sonraki)(), gorsel: c => resim("sahne", c, SAHNE[c] || SAHNE.sonraki), gorselYer: c => resim("yer", c, YER[c] || YER.fikir), gorselUrl: c => GORSEL.yer.has(c) ? `img/yer/${c}.webp` : "" };
}
