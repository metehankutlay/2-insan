/* 3B dünya: küçük, gezilebilir bir gezegen (three.js).
   Uzaktan küre gibi döner; yakınlaştıkça kamera yüzeye iner ve ufka bakar.
   Sürükle: döndür/gez · tekerlek, iki parmak ya da +/−: yakınlaş · oklar/WASD: yürü · tıkla: yere uç.
   Yeni yer: veri.js > yerler'e satır, burada NESNE içine aynı adla bir kurucu. */
{
const V = window.VERI;
const R = 10;
const D = Math.PI / 180;
const kac = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

function baslat() {
  const kap = document.getElementById("dunya3d");
  if (!kap || !window.THREE || kap.dataset.hazir) return false;
  const T = window.THREE;
  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return false; }
  kap.dataset.hazir = "1";
  kap.hidden = false;
  document.getElementById("dunya").classList.add("uc-boyut");
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tuval = kap.querySelector(".e3-tuval");
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  tuval.appendChild(renderer.domElement);
  const sahne = new T.Scene();
  const kamera = new T.PerspectiveCamera(45, 1, 0.05, 500);

  /* ---------- yardımcılar ---------- */
  const yon = (lat, lon) => new T.Vector3(Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D));
  const kuzey = (lat, lon) => new T.Vector3(-Math.sin(lat * D) * Math.sin(lon * D), Math.cos(lat * D), -Math.sin(lat * D) * Math.cos(lon * D));
  const yerler = V.yerler.map(y => ({ ...y, d: yon(y.enlem, y.boylam) }));
  // Hayali arazi: birkaç sinüsün toplamı, yerlerin çevresi her zaman kara
  function gurultu(v) {
    const x = v.x * 3, y = v.y * 3, z = v.z * 3;
    let n = Math.sin(1.7 * x + .3) * Math.cos(1.3 * y) + Math.sin(1.1 * z + 2) * Math.cos(.9 * x) + .5 * Math.sin(2.9 * y + 1.7 * z) + .35 * Math.sin(4.1 * x - 2.3 * z);
    for (const p of yerler) { const a = Math.acos(Math.min(1, v.dot(p.d))); n += 1.6 * Math.exp(-(a * a) / .03); }
    return n + .45;
  }
  const yukseklik = n => n > .15 ? R + .08 + Math.min(.7, (n - .15) * .3) : R - .04;
  const yuzey = d => d.clone().multiplyScalar(yukseklik(gurultu(d)));

  /* ---------- gezegen ---------- */
  const geo = new T.IcosahedronGeometry(1, 40);
  const pos = geo.attributes.position;
  const v = new T.Vector3();
  const yuks = [];
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const n = gurultu(v);
    yuks.push(n);
    v.multiplyScalar(yukseklik(n));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const renkler = new Float32Array(pos.count * 3);
  geo.setAttribute("color", new T.BufferAttribute(renkler, 3));
  const gezegen = new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  sahne.add(gezegen);
  const PALET = {
    gun: { deniz: 0x4f9fc4, sig: 0x86c9e2, kum: 0xe6d3a3, cayir: 0x9cc48a, orman: 0x6f9e68, tepe: 0xb9a98a, gok: 0xf6ecd9 },
    gece: { deniz: 0x1f5784, sig: 0x2f73a0, kum: 0x9a8a68, cayir: 0x4f8a5c, orman: 0x3c6e48, tepe: 0x7a6d58, gok: 0x0d1424 }
  };
  function boya(p) {
    const c = new T.Color();
    for (let f = 0; f < pos.count; f += 3) {
      const n = (yuks[f] + yuks[f + 1] + yuks[f + 2]) / 3;
      c.setHex(n < -.05 ? p.deniz : n < .15 ? p.sig : n < .32 ? p.kum : n < 1.3 ? p.cayir : n < 1.9 ? p.orman : p.tepe);
      for (let k = 0; k < 3; k++) c.toArray(renkler, (f + k) * 3);
    }
    geo.attributes.color.needsUpdate = true;
  }

  /* ---------- ışık, gökyüzü ---------- */
  const gokIsik = new T.HemisphereLight(0xfff4e0, 0x3d5a45, .9);
  const gunes = new T.DirectionalLight(0xffd9a8, 1.1);
  gunes.position.set(30, 25, 20);
  sahne.add(gokIsik, gunes);
  const yildizGeo = new T.BufferGeometry();
  const yp = new Float32Array(1500);
  for (let i = 0; i < 1500; i += 3) { const s = new T.Vector3().randomDirection().multiplyScalar(150 + Math.random() * 60); yp[i] = s.x; yp[i + 1] = s.y; yp[i + 2] = s.z; }
  yildizGeo.setAttribute("position", new T.BufferAttribute(yp, 3));
  const yildizlar = new T.Points(yildizGeo, new T.PointsMaterial({ color: 0xffffff, size: .7, sizeAttenuation: true }));
  sahne.add(yildizlar);
  const bulutlar = new T.Group();
  for (let i = 0; i < 9; i++) {
    const b = new T.Group();
    for (let k = 0; k < 3; k++) { const m = new T.Mesh(new T.IcosahedronGeometry(.35 + Math.random() * .2, 0), new T.MeshLambertMaterial({ color: 0xffffff, flatShading: true })); m.position.set(k * .35 - .35, Math.random() * .1, Math.random() * .2); m.scale.y = .6; b.add(m); }
    const d = new T.Vector3().randomDirection();
    b.position.copy(d.multiplyScalar(R + 2.4 + Math.random()));
    b.lookAt(0, 0, 0);
    bulutlar.add(b);
  }
  sahne.add(bulutlar);

  /* ---------- nesneler ---------- */
  const M = c => new T.MeshLambertMaterial({ color: c, flatShading: true });
  const kutu = (w, h, d, c) => new T.Mesh(new T.BoxGeometry(w, h, d), M(c));
  const silindir = (a, b, h, c, s = 8) => new T.Mesh(new T.CylinderGeometry(a, b, h, s), M(c));
  const koni = (r, h, c, s = 8) => new T.Mesh(new T.ConeGeometry(r, h, s), M(c));
  const top = (r, c, d = 0) => new T.Mesh(new T.IcosahedronGeometry(r, d), M(c));
  const yerlestir = (m, x, y, z) => { m.position.set(x, y, z); return m; };
  function zeytin(s = 1) {
    const g = new T.Group();
    g.add(yerlestir(silindir(.035, .06, .3, 0x5b4636, 6), 0, .15, 0));
    g.add(yerlestir(top(.2, 0x7d9a6a), 0, .38, 0)).scale.set(1.3, .75, 1.2);
    g.add(yerlestir(top(.13, 0xa3bf8c), .1, .46, .04));
    g.scale.setScalar(s);
    return g;
  }
  const cam = (s = 1) => { const g = new T.Group(); g.add(yerlestir(silindir(.03, .03, .12, 0x5b4636, 5), 0, .06, 0)); g.add(yerlestir(koni(.14, .42, 0x2c5a3e, 7), 0, .32, 0)); g.scale.setScalar(s); return g; };
  const ateşler = [];
  const NESNE = {
    zeytinlik() {
      const g = new T.Group();
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (i || j) g.add(yerlestir(zeytin(.9 + Math.random() * .3), i * .38, 0, j * .38));
      const ev = new T.Group();
      ev.add(yerlestir(kutu(.28, .2, .22, 0xefe3cf), 0, .1, 0));
      const cati = yerlestir(koni(.24, .14, 0xb3472c, 4), 0, .27, 0); cati.rotation.y = Math.PI / 4; ev.add(cati);
      ev.position.set(.05, 0, .05);
      g.add(ev);
      return g;
    },
    kamp() {
      const g = new T.Group();
      const cadir = yerlestir(koni(.28, .38, 0xe8551d, 4), -.1, .19, 0); cadir.rotation.y = Math.PI / 4; g.add(cadir);
      g.add(yerlestir(kutu(.08, .14, .02, 0x9c3412), -.1, .07, .2));
      const ates = yerlestir(koni(.06, .16, 0xffb347, 6), .25, .08, .15); ates.material.emissive = new T.Color(0xff7a1a); g.add(ates);
      const isik = new T.PointLight(0xff8a3d, 1.2, 2.5); isik.position.set(.25, .25, .15); g.add(isik);
      ateşler.push({ ates, isik });
      for (const [x, z] of [[.5, -.3], [-.5, -.35], [.4, .45], [-.45, .4]]) g.add(yerlestir(cam(1 + Math.random() * .4), x, 0, z));
      return g;
    },
    poligon() {
      const g = new T.Group();
      g.add(yerlestir(kutu(.9, .03, .25, 0x8a6a4a), 0, .3, -.3));
      for (const x of [-.3, 0, .3]) {
        g.add(yerlestir(silindir(.015, .015, .3, 0x5b4636, 4), x, .15, .25));
        const h = new T.Group();
        h.add(yerlestir(silindir(.12, .12, .02, 0xffffff, 16), 0, 0, 0));
        h.add(yerlestir(silindir(.08, .08, .025, 0x2a2f3a, 16), 0, 0, 0));
        h.add(yerlestir(silindir(.035, .035, .03, 0xe8551d, 12), 0, 0, 0));
        h.rotation.x = Math.PI / 2; h.position.set(x, .35, .25); g.add(h);
      }
      g.add(yerlestir(kutu(1, .12, .1, 0x6b5a48), 0, .06, .45));
      return g;
    },
    kosu() {
      const g = new T.Group();
      const pist = new T.Mesh(new T.TorusGeometry(.42, .05, 4, 36), M(0xe3c79a)); pist.rotation.x = Math.PI / 2; pist.position.y = .02; pist.scale.set(1.3, 1, 1); g.add(pist);
      g.add(yerlestir(kutu(.02, .2, .02, 0x555555), .7, .1, 0));
      g.add(yerlestir(kutu(.16, .08, .02, 0x2f5d73), .7, .22, 0));
      for (const [x, z] of [[0, 0], [.15, .1], [-.15, -.05]]) g.add(yerlestir(zeytin(.6), x, 0, z));
      return g;
    },
    padel() {
      const g = new T.Group();
      g.add(yerlestir(kutu(.8, .02, .45, 0x2f6fb3), 0, .01, 0));
      g.add(yerlestir(kutu(.015, .07, .45, 0xffffff), 0, .045, 0));
      const cam = new T.MeshLambertMaterial({ color: 0xcfe6f3, transparent: true, opacity: .35 });
      for (const [x, z, w, d] of [[-.4, 0, .01, .45], [.4, 0, .01, .45], [0, -.225, .8, .01], [0, .225, .8, .01]]) { const m = new T.Mesh(new T.BoxGeometry(w, .18, d), cam); m.position.set(x, .09, z); g.add(m); }
      g.add(yerlestir(top(.02, 0xd7ff3a, 1), .2, .06, .1));
      return g;
    },
    sup() {
      const g = new T.Group();
      g.add(yerlestir(silindir(.6, .6, .02, 0x5fb3d6, 24), 0, .01, 0));
      const tahta = yerlestir(kutu(.4, .02, .09, 0xe8551d), -.1, .03, .1); g.add(tahta);
      g.add(yerlestir(kutu(.08, .03, .4, 0x8a5a3b), .45, .03, -.2));
      for (const [x, z] of [[.75, .2], [-.7, -.2], [.1, -.75]]) g.add(yerlestir(cam(1.1), x, 0, z));
      return g;
    },
    kahve() {
      const g = new T.Group();
      g.add(yerlestir(kutu(.45, .22, .26, 0xefe3cf), -.1, .11, -.1));
      g.add(yerlestir(kutu(.5, .03, .3, 0x8a5a3b), -.1, .235, -.1));
      g.add(yerlestir(kutu(.45, .02, .12, 0xc2410c), -.1, .17, .09));
      for (const x of [-.25, 0]) { g.add(yerlestir(silindir(.06, .06, .015, 0x6b4a33, 10), x, .09, .3)); g.add(yerlestir(silindir(.008, .008, .09, 0x6b4a33, 4), x, .045, .3)); }
      g.add(yerlestir(silindir(.04, .06, .5, 0x5b4636, 6), .35, .25, .15));
      g.add(yerlestir(top(.3, 0x6aa37a), .35, .6, .15));
      return g;
    },
    teleskop() {
      const g = new T.Group();
      g.add(yerlestir(koni(.5, .25, 0x7fae7a, 9), 0, .12, 0));
      const t = new T.Group();
      for (const a of [0, 2.1, 4.2]) { const ayak = yerlestir(silindir(.008, .008, .25, 0x2a2f3a, 4), Math.sin(a) * .05, .12, Math.cos(a) * .05); ayak.rotation.set(Math.cos(a) * .25, 0, -Math.sin(a) * .25); t.add(ayak); }
      const tup = yerlestir(silindir(.035, .035, .26, 0xd9dfe8, 10), 0, .3, 0); tup.rotation.z = -.9; t.add(tup);
      t.position.y = .24; g.add(t);
      return g;
    },
    gokyuzu() {
      const g = new T.Group();
      g.add(yerlestir(kutu(.3, .2, .24, 0xd9c7a8), -.2, .1, -.1));
      const cati = yerlestir(koni(.26, .14, 0xb3472c, 4), -.2, .27, -.1); cati.rotation.y = Math.PI / 4; g.add(cati);
      const pencere = yerlestir(kutu(.06, .06, .01, 0xffd27a), -.2, .1, .021); pencere.material.emissive = new T.Color(0xffb347); g.add(pencere);
      const t = new T.Group();
      for (const a of [0, 2.1, 4.2]) { const ayak = yerlestir(silindir(.008, .008, .25, 0x2a2f3a, 4), Math.sin(a) * .05, .12, Math.cos(a) * .05); ayak.rotation.set(Math.cos(a) * .25, 0, -Math.sin(a) * .25); t.add(ayak); }
      const tup = yerlestir(silindir(.035, .035, .26, 0xd9dfe8, 10), 0, .3, 0); tup.rotation.z = -.9; t.add(tup);
      t.position.set(.25, 0, .15); g.add(t);
      for (const x of [.05, .45]) g.add(yerlestir(kutu(.08, .1, .08, 0x9a5a2b), x, .05, .35));
      g.add(zeytin(.8)).position.set(-.5, 0, .3);
      return g;
    },
    fikir() {
      const g = new T.Group();
      g.add(yerlestir(silindir(.02, .02, .5, 0x8a5a3b, 5), 0, .25, 0));
      g.add(yerlestir(kutu(.4, .18, .03, 0xf3e6cf), 0, .42, 0));
      const amp = yerlestir(top(.09, 0xffd27a, 1), 0, .62, 0); amp.material.emissive = new T.Color(0xffa63d); g.add(amp);
      g.add(yerlestir(kutu(.05, .04, .05, 0x8a8f98), 0, .53, 0));
      for (const [x, z] of [[.4, .2], [-.35, -.25]]) g.add(yerlestir(zeytin(.7), x, 0, z));
      return g;
    },
    kultur() {
      const g = new T.Group();
      g.add(yerlestir(kutu(.5, .18, .3, 0x1f1b18), 0, .09, 0));
      const cati = yerlestir(koni(.33, .12, 0x2b2622, 4), 0, .24, 0); cati.rotation.y = Math.PI / 4; cati.scale.set(1.15, 1, .75); g.add(cati);
      g.add(yerlestir(kutu(.3, .005, .2, 0xb3472c), 0, .005, .32));
      g.add(yerlestir(kutu(.12, .006, .08, 0x2d4a6b), 0, .008, .32));
      return g;
    }
  };

  // Yerleri gezegene koy
  const yasayan = new Set(V.deneyimler.filter(d => d.durum === "yasiyor").map(d => d.id));
  const hedefler = [], halkalar = [], balonlar = [];
  const fikirMi = id => (V.fikirler || []).some(f => f.id === id);
  // Fikir: yarı saydam "hayalet" maket ve üstünde düşünce balonu
  function hayalet(g) {
    g.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .45; o.material.depthWrite = false; } });
  }
  // Spawn: panodan yeni gelen fikir gökten bir ışıkla düşer ve büyür
  const spawnlar = [];
  function spawnla(g, d) {
    const isik = new T.Mesh(new T.CylinderGeometry(.25, .6, 8, 16, 1, true), new T.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: .55, side: T.DoubleSide, depthWrite: false }));
    isik.position.copy(d.clone().multiplyScalar(R + 4)); isik.quaternion.setFromUnitVectors(yukari, d);
    sahne.add(isik);
    const olcek = g.scale.x; g.scale.setScalar(.001);
    spawnlar.push({ g, isik, olcek, bas: null });
  }
  function balon() {
    const b = new T.Group();
    const beyaz = new T.MeshLambertMaterial({ color: 0xffffff, emissive: 0x666666, flatShading: true });
    [[0, .7, .06], [.08, .85, .09], [.2, 1.1, .2]].forEach(([x, y, r]) => { const m = new T.Mesh(new T.IcosahedronGeometry(r, 1), beyaz); m.position.set(x, y, 0); b.add(m); });
    const soru = new T.Mesh(new T.TorusGeometry(.06, .018, 6, 12, Math.PI * 1.4), M(0xe8551d)); soru.position.set(.2, 1.13, .19); soru.rotation.z = -.6; b.add(soru);
    b.add(yerlestir(top(.018, 0xe8551d), .2, 1.02, .19));
    return b;
  }
  const yukari = new T.Vector3(0, 1, 0);
  function yuzeyeKoy(nesne, d) {
    nesne.position.copy(yuzey(d));
    nesne.quaternion.setFromUnitVectors(yukari, d);
    sahne.add(nesne);
  }
  yerler.forEach((y, i) => {
    const g = (NESNE[y.cizim] || NESNE.zeytinlik)();
    g.scale.multiplyScalar(1.15);
    const fk = (V.fikirler || []).find(f => f.id === y.hedef);
    if (fk) { hayalet(g); const b = balon(); g.add(b); balonlar.push(b); }
    yuzeyeKoy(g, y.d);
    if (fk && fk.yeni) spawnla(g, y.d);
    const vurus = new T.Mesh(new T.SphereGeometry(.9, 8, 6), new T.MeshBasicMaterial({ visible: false }));
    vurus.position.copy(y.d.clone().multiplyScalar(R + .4)); vurus.userData.i = i;
    sahne.add(vurus); hedefler.push(vurus);
    if (yasayan.has(y.hedef)) {
      const h = new T.Mesh(new T.RingGeometry(.9, 1, 40), new T.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, side: T.DoubleSide }));
      h.rotation.x = -Math.PI / 2;
      const hg = new T.Group(); hg.add(h); yuzeyeKoy(hg, y.d); hg.position.copy(y.d.clone().multiplyScalar(R + .2));
      halkalar.push(h);
    }
  });
  // Süs: dağınık zeytin ve çam ağaçları
  for (let i = 0; i < 140; i++) {
    const d = new T.Vector3().randomDirection();
    if (gurultu(d) < .5 || yerler.some(y => d.angleTo(y.d) < .12)) continue;
    const a = Math.random() < .5 ? zeytin(.9 + Math.random() * .5) : cam(1 + Math.random() * .6);
    yuzeyeKoy(a, d); a.rotateY(Math.random() * 6);
  }

  /* ---------- ikimiz: iki karakter ---------- */
  function karakter(tip) {
    const g = new T.Group();
    const gomlek = tip === "a" ? 0x1b1b1f : 0x4a4f45;
    g.add(yerlestir(kutu(.05, .12, .05, 0x2b2f38), -.03, .06, 0));
    g.add(yerlestir(kutu(.05, .12, .05, 0x2b2f38), .03, .06, 0));
    g.add(yerlestir(kutu(.14, .15, .08, gomlek), 0, .2, 0));
    g.add(yerlestir(kutu(.1, .12, .05, 0x33302c), 0, .21, -.06));        // sırt çantası
    g.add(yerlestir(kutu(.035, .13, .035, gomlek), -.09, .2, 0));
    g.add(yerlestir(kutu(.035, .13, .035, gomlek), .09, .2, 0));
    g.add(yerlestir(top(.065, 0xe0b08a, 1), 0, .33, 0));
    if (tip === "a") {
      const sapka = yerlestir(new T.Mesh(new T.SphereGeometry(.068, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M(0x111111)), 0, .345, 0); g.add(sapka);
      g.add(yerlestir(kutu(.07, .01, .06, 0x111111), 0, .35, -.07));        // ters siper
      g.add(yerlestir(kutu(.09, .022, .01, 0x050505), 0, .335, .062));      // gözlük
      g.add(yerlestir(kutu(.08, .04, .03, 0x2a1d16), 0, .29, .04));         // sakal
    } else {
      g.add(yerlestir(new T.Mesh(new T.SphereGeometry(.069, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), M(0x3b3a38)), 0, .345, -.005));
    }
    g.scale.setScalar(1.5);
    return g;
  }
  const ikimiz = [karakter("b"), karakter("a")];
  const zy = yerler.find(y => y.id === "zeytinlik") || yerler[0];
  ikimiz.forEach(k => sahne.add(k));
  function ikimiziYerlestir(t) {
    // Zeytinliğin çevresinde ağır ağır yürüyorlar
    const n = kuzey(zy.enlem, zy.boylam), dogu = new T.Vector3().crossVectors(n, zy.d);
    ikimiz.forEach((k, i) => {
      const a = t * .00025 + i * .5;
      const d = zy.d.clone().add(n.clone().multiplyScalar(Math.cos(a) * .085)).add(dogu.clone().multiplyScalar(Math.sin(a) * .085)).normalize();
      k.position.copy(yuzey(d)).add(d.clone().multiplyScalar(Math.abs(Math.sin(t * .008 + i)) * .02));
      const ileri = n.clone().multiplyScalar(-Math.sin(a)).add(dogu.clone().multiplyScalar(Math.cos(a)));
      const m = new T.Matrix4().lookAt(new T.Vector3(), ileri, d);
      k.quaternion.setFromRotationMatrix(m);
      k.rotateY(Math.PI);
    });
  }

  /* ---------- Ay: Podcast uydusu ---------- */
  const podcastlar = (V.fikirler || []).filter(f => f.tur === "podcast");
  const AY_R = 2.1, AY_YOL = 16, AY_EGIM = .38;
  const ay = new T.Group();
  const ayKure = new T.Mesh(new T.IcosahedronGeometry(AY_R, 3), new T.MeshLambertMaterial({ color: 0xeadfc4, flatShading: true }));
  ay.add(ayKure);
  for (let i = 0; i < 9; i++) { const k = new T.Mesh(new T.IcosahedronGeometry(.25 + Math.random() * .25, 1), M(0xe8b07a)); k.position.copy(new T.Vector3().randomDirection().multiplyScalar(AY_R * .93)); k.scale.y = .35; k.lookAt(0, 0, 0); ay.add(k); }
  // Uydu çanağı: ayın kuzeyinde
  const canak = new T.Group();
  canak.add(yerlestir(silindir(.03, .03, .5, 0x8a8f98, 6), 0, .25, 0));
  const tas = new T.Mesh(new T.SphereGeometry(.35, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), new T.MeshLambertMaterial({ color: 0xffffff, side: T.DoubleSide })); tas.position.y = .55; tas.rotation.x = Math.PI; canak.add(tas);
  const sinyal = new T.Mesh(new T.TorusGeometry(.5, .03, 6, 24), new T.MeshBasicMaterial({ color: 0xe8551d, transparent: true }));
  sinyal.rotation.x = Math.PI / 2; sinyal.position.y = .9; canak.add(sinyal);
  canak.position.y = AY_R - .05; ay.add(canak);
  // Podcast fikirleri: ayın yüzeyinde mikrofonlar
  const mikrofon = () => {
    const g = new T.Group();
    g.add(yerlestir(silindir(.025, .025, .3, 0x2a2f3a, 6), 0, .15, 0));
    g.add(yerlestir(new T.Mesh(new T.CapsuleGeometry ? new T.CapsuleGeometry(.09, .12, 4, 8) : new T.CylinderGeometry(.09, .09, .2, 8), M(0x2a2f3a)), 0, .4, 0));
    g.add(yerlestir(silindir(.1, .1, .05, 0xe8551d, 10), 0, .3, 0));
    return g;
  };
  const RAF_RENK = { "Toprak": 0x7a8b3c, "Keşif": 0x2f6f8f, "Hareket": 0xe8551d, "Mesai dışı hayat": 0xc9a227, "Merak": 0x8a5cc4 };
  const konular = ((window.PODCAST_KONULARI || {}).konular || []);
  // Ay'daki her şey: önce gönderilmiş podcast fikirleri, sonra panodaki konu listesi
  const ayListe = [...podcastlar.map(f => ({ tur: "fikir", f, ad: f.baslik })), ...konular.map(k => ({ tur: "konu", k, ad: k.baslik }))];
  const ayHedefler = [];
  ayListe.forEach((o, j) => {
    const n = ayListe.length, y = .8 - (j + .5) / n * 1.72, r = Math.sqrt(1 - y * y), a = j * 2.39996;
    const d = new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).normalize();
    const m = mikrofon(); m.scale.setScalar(o.tur === "fikir" ? 1.15 : .8);
    m.position.copy(d.clone().multiplyScalar(AY_R * .98)); m.quaternion.setFromUnitVectors(yukari, d);
    if (o.tur === "fikir") { hayalet(m); const b = balon(); b.scale.setScalar(.7); m.add(b); balonlar.push(b); }
    else m.children[2].material = M(RAF_RENK[o.k.raf] || 0xe8551d);
    ay.add(m);
    const v = new T.Mesh(new T.SphereGeometry(o.tur === "fikir" ? .45 : .32, 8, 6), new T.MeshBasicMaterial({ visible: false }));
    v.position.copy(d.clone().multiplyScalar(AY_R + .3)); v.userData.ay = j; ay.add(v); ayHedefler.push(v);
    o.yon = d;
    if (o.tur === "fikir" && o.f.yeni) { m.userData.spawn = true; spawnlar.push({ g: m, isik: new T.Mesh(), olcek: m.scale.x, bas: null }); m.scale.setScalar(.001); }
  });
  const ayDurdur = { v: false };
  let ayAci = 1.2;
  function ayKonum() { ay.position.set(Math.cos(ayAci) * AY_YOL, Math.sin(ayAci) * AY_YOL * Math.sin(AY_EGIM), Math.sin(ayAci) * AY_YOL * Math.cos(AY_EGIM)); }
  ayKonum();
  sahne.add(ay);
  hedefler.push(...ayHedefler);
  const ayVurus = new T.Mesh(new T.SphereGeometry(AY_R * 1.1, 8, 6), new T.MeshBasicMaterial({ visible: false })); ayVurus.userData.ayKendisi = true; ay.add(ayVurus);
  hedefler.push(ayVurus);

  /* ---------- etiketler ve kart ---------- */
  const katman = kap.querySelector(".e3-etiketler");
  katman.innerHTML = yerler.map((y, i) => `<button type="button" class="e3-etiket${yasayan.has(y.hedef) ? " yasiyor" : ""}${fikirMi(y.hedef) ? " fikir" : ""}" data-i="${i}">${kac(y.ad)}</button>`).join("");
  katman.insertAdjacentHTML("beforeend", `<button type="button" class="e3-etiket ay-etiket" data-ay="uydu">🎙 Podcast uydusu</button>` +
    ayListe.map((o, j) => `<button type="button" class="e3-etiket ay-fikir${o.tur === "fikir" ? " fikir" : " ay-konu"}" data-ay="${j}"${o.tur === "konu" ? ` style="--raf:#${(RAF_RENK[o.k.raf] || 0xe8551d).toString(16).padStart(6, "0")}"` : ""}>${kac(o.ad)}</button>`).join(""));
  const etiketler = [...katman.querySelectorAll("[data-i]")];
  const ayEtiket = katman.querySelector('[data-ay="uydu"]');
  const ayFikirEtiket = [...katman.querySelectorAll(".ay-fikir")];
  const kart = kap.querySelector(".e3-kart");
  function kartFikir(fk, ad) {
    kart.querySelector(".e3-destek").innerHTML = window.FIKIR ? window.FIKIR.destekHTML(fk, true) : "";
    const img = kart.querySelector("img"), url = window.DUNYA.gorselUrl(fk.tur === "podcast" ? "ay" : fk.gorsel || "fikir");
    img.hidden = !url; if (url) img.src = url;
    kart.querySelector("h3").textContent = ad;
    kart.querySelector(".e3-durum").innerHTML = `<span class="durum fikir">${fk.tur === "podcast" ? "podcast fikri · Ay'da" : "fikir · gerçekleşmeyi bekliyor"}</span>${fk.yeni ? ` <span class="durum yeni">yeni</span>` : ""}`;
    kart.querySelector("p").textContent = fk.ozet;
    const a = kart.querySelector("a"); a.href = "#" + fk.id; a.textContent = "Fikrin sayfası"; a.hidden = false;
    kart.hidden = false;
  }
  function kartKonu(k) {
    const img = kart.querySelector("img"), url = window.DUNYA.gorselUrl("ay"); img.hidden = !url; if (url) img.src = url;
    kart.querySelector("h3").textContent = k.baslik;
    kart.querySelector(".e3-durum").innerHTML = `<span class="durum fikir">podcast konusu · ${kac(k.raf)}</span>${k.sure_dk ? ` <span class="durum">~${kac(k.sure_dk)} dk</span>` : ""}`;
    kart.querySelector("p").textContent = k.tek_cumle;
    kart.querySelector(".e3-destek").innerHTML = window.FIKIR ? window.FIKIR.destekHTML({ id: "konu-" + k.no, destek: 0 }, true) : "";
    kart.querySelector("a").hidden = true;
    kart.hidden = false;
  }
  function kartAc(i) {
    { const f0 = window.FIKIR && window.FIKIR.bul(yerler[i].hedef); if (f0) return kartFikir(f0, yerler[i].ad); }
    const y = yerler[i], d = V.deneyimler.find(x => x.id === y.hedef), ic = V.icerikler.find(x => x.id === y.hedef);
    const yas = d && d.durum === "yasiyor", fk = window.FIKIR && window.FIKIR.bul(y.hedef);
    kart.querySelector(".e3-destek").innerHTML = fk ? window.FIKIR.destekHTML(fk, true) : "";
    { const img = kart.querySelector("img"), url = window.DUNYA.gorselUrl(y.gorsel || y.cizim); img.hidden = !url; if (url) img.src = url; }
    kart.querySelector("h3").textContent = y.ad;
    kart.querySelector(".e3-durum").innerHTML = fk ? `<span class="durum fikir">fikir · gerçekleşmeyi bekliyor</span>` : yas ? `<span class="durum yasiyor">yaşıyor</span>` : d ? `<span class="durum ${d.durum}">vazgeçildi</span>` : "";
    kart.querySelector("p").textContent = fk ? fk.ozet : d ? (yas ? `Şu an: ${(d.bolumler.find(b => b.durum === "suruyor") || d.bolumler[0]).baslik}. ${d.ozet}` : d.ozet) : ic ? ic.ozet : "";
    const a = kart.querySelector("a");
    a.hidden = false; a.href = "#" + y.hedef; a.textContent = fk ? "Fikrin sayfası" : yas ? "Yaşayan deneyime gir" : d ? "Deneyimi aç" : `${V.turler[ic.tur].fiil}`;
    kart.hidden = false;
  }
  kart.querySelector(".e3-kapat").onclick = () => { kart.hidden = true; if (!ayM.aktif) ayDurdur.v = false; };

  /* ---------- kamera ---------- */
  const st = { lat: zy.enlem - 25, lon: zy.boylam + 30, z: 0, hz: 0, bos: 0, ucus: null };
  const yumusak = x => x * x * (3 - 2 * x);
  const gecici = { p: new T.Vector3(), l: new T.Vector3(), u: new T.Vector3() };
  // Ay modu: kamera ayın çevresinde döner (lat/lon), z ile yaklaşır
  const ayM = { aktif: false, k: 0, lat: 15, lon: 0, z: 0, hedef: null };
  const ayP = new T.Vector3(), ayU = new T.Vector3();
  function kameraKur() {
    const z = yumusak(st.z);
    const d = yon(st.lat, st.lon), n = kuzey(st.lat, st.lon);
    const zemin = yuzey(d);
    const uzakP = d.clone().multiplyScalar(R + 32), uzakL = new T.Vector3();
    // Üçüncü şahıs oyun kamerası: noktanın arkasında ve yukarısında, noktaya bakar
    const yakinP = zemin.clone().add(d.clone().multiplyScalar(2.6)).add(n.clone().multiplyScalar(-4.2));
    const yakinL = zemin.clone().add(d.clone().multiplyScalar(.2)).add(n.clone().multiplyScalar(.6));
    kamera.position.lerpVectors(uzakP, yakinP, z);
    gecici.l.lerpVectors(uzakL, yakinL, z);
    gecici.u.lerpVectors(n, d, z).normalize();
    if (ayM.k > 0) {
      const e = yumusak(ayM.k), ad = yon(ayM.lat, ayM.lon);
      ayP.copy(ay.position).add(ad.clone().multiplyScalar(11 - yumusak(ayM.z) * (8.6 - AY_R * .5)));
      ayU.copy(kuzey(ayM.lat, ayM.lon));
      kamera.position.lerp(ayP, e); gecici.l.lerp(ay.position, e); gecici.u.lerp(ayU, e).normalize();
    }
    kamera.up.copy(gecici.u);
    kamera.lookAt(gecici.l);
    kap.dataset.yakin = st.z > .55 && !ayM.aktif ? "1" : "";
    kap.dataset.ay = ayM.aktif ? "1" : "";
  }
  const sinir = x => Math.max(-72, Math.min(72, x));
  function ucus(lat, lon, z) {
    let dl = ((lon - st.lon + 540) % 360) - 180;
    st.ucus = { t0: performance.now(), sure: azHareket ? 1 : 1100, a: { lat: st.lat, lon: st.lon, z: st.z }, b: { lat: sinir(lat), lon: st.lon + dl, z } };
  }

  /* ---------- girdi ---------- */
  const el = renderer.domElement;
  el.tabIndex = 0;
  el.setAttribute("role", "application");
  el.setAttribute("aria-label", "3B dünya. Oklarla gez, artı ve eksiyle yakınlaş, Enter ile en yakın yeri aç.");
  const isaret = new Map();
  let basla = null, iki = 0;
  el.addEventListener("pointerdown", e => {
    el.setPointerCapture(e.pointerId);
    isaret.set(e.pointerId, { x: e.clientX, y: e.clientY });
    basla = { x: e.clientX, y: e.clientY, t: performance.now() };
    st.ucus = null; st.bos = 0; ayM.hedef = null;
  });
  el.addEventListener("pointermove", e => {
    if (!isaret.has(e.pointerId)) return;
    const once = isaret.get(e.pointerId);
    isaret.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (isaret.size === 2) {
      const [a, b] = [...isaret.values()];
      const m = Math.hypot(a.x - b.x, a.y - b.y);
      if (iki) { if (ayM.aktif) ayM.z = Math.max(0, Math.min(1, ayM.z + (m - iki) * .004)); else st.z = Math.max(0, Math.min(1, st.z + (m - iki) * .004)); }
      iki = m; return;
    }
    if (ayM.aktif) {
      const k = (.35 - ayM.z * .2) * (600 / Math.max(300, el.clientWidth));
      ayM.lon -= (e.clientX - once.x) * k; ayM.lat = Math.max(-80, Math.min(80, ayM.lat + (e.clientY - once.y) * k)); return;
    }
    const k = (.28 - st.z * .22) * (600 / Math.max(300, el.clientWidth));
    st.lon -= (e.clientX - once.x) * k / Math.max(.3, Math.cos(st.lat * D));
    st.lat = sinir(st.lat + (e.clientY - once.y) * k);
  });
  const birak = e => {
    isaret.delete(e.pointerId); if (isaret.size < 2) iki = 0;
    if (basla && Math.hypot(e.clientX - basla.x, e.clientY - basla.y) < 6 && performance.now() - basla.t < 400) tikla(e);
    basla = null;
  };
  el.addEventListener("pointerup", birak);
  el.addEventListener("pointercancel", e => { isaret.delete(e.pointerId); iki = 0; basla = null; });
  el.addEventListener("wheel", e => {
    if (ayM.aktif) {
      e.preventDefault(); ayM.hedef = null;
      if (e.deltaY > 0 && ayM.z <= 0) { if (!ayM.cik) { ayM.cik = 1; aydanDon(); } return; }
      ayM.cik = 0; ayM.z = Math.max(0, Math.min(1, ayM.z - e.deltaY * .0012)); return;
    }
    if ((e.deltaY > 0 && st.z <= 0) || (e.deltaY < 0 && st.z >= 1)) return; // sınırda sayfa kaysın
    e.preventDefault(); st.ucus = null; st.z = Math.max(0, Math.min(1, st.z - e.deltaY * .0012));
  }, { passive: false });
  const tuslar = new Set();
  el.addEventListener("keydown", e => {
    const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) { e.preventDefault(); tuslar.add(k); st.ucus = null; }
    if (k === "+" || k === "=") yakinlas(.12);
    if (k === "-") uzaklas(.12);
    if (k === "escape" && ayM.aktif) aydanDon();
    if (k === "enter") { const i = enYakin(); ucus(yerler[i].enlem, yerler[i].boylam, .85); kartAc(i); }
  });
  el.addEventListener("keyup", e => tuslar.delete(e.key.toLowerCase()));
  el.addEventListener("blur", () => tuslar.clear());
  const isin = new T.Raycaster(), fare = new T.Vector2();
  function tikla(e) {
    const r = el.getBoundingClientRect();
    fare.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    isin.setFromCamera(fare, kamera);
    const h = isin.intersectObjects(hedefler)[0];
    if (!h) return;
    const u = h.object.userData;
    if (u.ay != null) ayaGit(u.ay); else if (u.ayKendisi) ayaGit(-1); else if (!ayM.aktif) yereGit(u.i);
  }
  function yereGit(i) { ucus(yerler[i].enlem, yerler[i].boylam, .85); kartAc(i); }
  katman.addEventListener("click", e => {
    const b = e.target.closest(".e3-etiket"); if (!b) return;
    if (b.dataset.ay != null) ayaGit(b.dataset.ay === "uydu" ? -1 : +b.dataset.ay); else yereGit(+b.dataset.i);
  });
  // Aya git: kamera aya yaklaşır, ay durur; sürükleyip döndürülür, yakınlaşılır
  const ipucu = kap.querySelector(".e3-ipucu .el");
  const ayaBak = d => { const w = d.clone().applyQuaternion(ay.quaternion); return { lat: Math.asin(Math.max(-1, Math.min(1, w.y))) / D, lon: Math.atan2(w.x, w.z) / D }; };
  function ayaGit(j) {
    if (!ayM.aktif) {
      const d = kamera.position.clone().sub(ay.position).normalize();
      ayM.lat = Math.asin(d.y) / D; ayM.lon = Math.atan2(d.x, d.z) / D; ayM.z = 0;
      ayM.aktif = true; ayDurdur.v = true; st.ucus = null;
      ipucu.textContent = "Ay'ı sürükle, yakınlaş, bir mikrofona dokun · Esc ile dünyaya dön";
    }
    if (j >= 0) {
      const o = ayListe[j], h = ayaBak(o.yon);
      let dl = ((h.lon - ayM.lon + 540) % 360) - 180;
      ayM.hedef = { lat: Math.max(-80, Math.min(80, h.lat)), lon: ayM.lon + dl, z: .75 };
      if (o.tur === "fikir") kartFikir(o.f, o.f.baslik); else kartKonu(o.k);
    } else {
      ayM.hedef = { lat: ayM.lat, lon: ayM.lon, z: .35 };
      kart.hidden = true;
    }
  }
  function aydanDon() {
    ayM.aktif = false; ayM.hedef = null; ayDurdur.v = false; kart.hidden = true;
    ipucu.textContent = "sürükle, yakınlaş, oklarla yürü, bir yere dokun";
  }
  function yakinlas(m) { st.ucus = null; if (ayM.aktif) { ayM.hedef = null; ayM.z = Math.min(1, ayM.z + m); } else st.z = Math.min(1, st.z + m); }
  function uzaklas(m) { st.ucus = null; if (ayM.aktif) { ayM.hedef = null; if (ayM.z <= 0) aydanDon(); else ayM.z = Math.max(0, ayM.z - m); } else { st.z = Math.max(0, st.z - m); kart.hidden = true; } }
  kap.querySelector(".e3-aydan").onclick = aydanDon;
  const enYakin = () => { const d = yon(st.lat, st.lon); let en = 0; yerler.forEach((y, i) => { if (y.d.dot(d) > yerler[en].d.dot(d)) en = i; }); return en; };
  kap.querySelector(".e3-yakin").onclick = () => yakinlas(.2);
  kap.querySelector(".e3-pano").onclick = () => { kart.hidden = true; document.getElementById("dunya").panoramaAc?.(yerler[enYakin()].id); };
  kap.querySelector(".e3-uzak").onclick = () => uzaklas(.2);

  /* ---------- tema ---------- */
  function tema() {
    const bg = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255];
    const gece = (+bg[0] + +bg[1] + +bg[2]) / 3 < 100;
    const p = gece ? PALET.gece : PALET.gun;
    boya(p);
    yildizlar.visible = gece;
    gokIsik.intensity = gece ? .75 : .95;
    gunes.intensity = gece ? .7 : 1.1;
    gunes.color.setHex(gece ? 0xaab8ff : 0xffd9a8);
    ateşler.forEach(a => a.isik.intensity = gece ? 2 : .8);
  }
  tema();
  const temaGozcu = new MutationObserver(tema);
  temaGozcu.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener("change", tema);

  /* ---------- boyut ve döngü ---------- */
  const boyutGozcu = new ResizeObserver(() => {
    const w = tuval.clientWidth, h = tuval.clientHeight;
    renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix();
  });
  boyutGozcu.observe(tuval);
  const ekran = new T.Vector3();
  let son = performance.now();
  function dongu(t) {
    if (!kap.isConnected) { renderer.dispose(); boyutGozcu.disconnect(); temaGozcu.disconnect(); mq.removeEventListener("change", tema); return; }
    const dt = Math.min(50, t - son); son = t;
    if (st.ucus) {
      const u = st.ucus, p = Math.min(1, (t - u.t0) / u.sure), e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      st.lat = u.a.lat + (u.b.lat - u.a.lat) * e; st.lon = u.a.lon + (u.b.lon - u.a.lon) * e; st.z = u.a.z + (u.b.z - u.a.z) * e;
      if (p >= 1) st.ucus = null;
    }
    ayM.k = Math.max(0, Math.min(1, ayM.k + (ayM.aktif ? 1 : -1) * dt / (azHareket ? 1 : 1100)));
    if (ayM.hedef) {
      const f = Math.min(1, dt * .004), h = ayM.hedef;
      ayM.lat += (h.lat - ayM.lat) * f; ayM.lon += (h.lon - ayM.lon) * f; ayM.z += (h.z - ayM.z) * f;
      if (Math.abs(h.lat - ayM.lat) + Math.abs(h.lon - ayM.lon) + Math.abs(h.z - ayM.z) < .05) ayM.hedef = null;
    }
    if (ayM.aktif && tuslar.size) {
      const h = .06 * dt;
      if (tuslar.has("arrowup") || tuslar.has("w")) ayM.lat = Math.min(80, ayM.lat + h);
      if (tuslar.has("arrowdown") || tuslar.has("s")) ayM.lat = Math.max(-80, ayM.lat - h);
      if (tuslar.has("arrowleft") || tuslar.has("a")) ayM.lon -= h;
      if (tuslar.has("arrowright") || tuslar.has("d")) ayM.lon += h;
    } else
    // yürüme
    if (tuslar.size) {
      const h = (.02 + (1 - st.z) * .06) * dt;
      if (tuslar.has("arrowup") || tuslar.has("w")) st.lat = sinir(st.lat + h);
      if (tuslar.has("arrowdown") || tuslar.has("s")) st.lat = sinir(st.lat - h);
      if (tuslar.has("arrowleft") || tuslar.has("a")) st.lon -= h / Math.max(.3, Math.cos(st.lat * D));
      if (tuslar.has("arrowright") || tuslar.has("d")) st.lon += h / Math.max(.3, Math.cos(st.lat * D));
    }
    st.bos += dt;
    if (!azHareket && !isaret.size && !st.ucus && !tuslar.size && st.bos > 2500 && st.z < .3 && kart.hidden && !ayM.aktif) st.lon += dt * .004;
    kameraKur();
    if (!azHareket) {
      bulutlar.rotation.y += dt * .00003;
      halkalar.forEach(h => { const s = 1 + ((t / 1600) % 1) * .8; h.scale.setScalar(s); h.material.opacity = 1 - ((t / 1600) % 1); });
      ateşler.forEach(a => { const f = .85 + Math.sin(t * .02) * .1 + Math.random() * .08; a.ates.scale.y = f; a.isik.intensity *= .9; a.isik.intensity += .1 * (f * (yildizlar.visible ? 2 : .8)); });
      ikimiziYerlestir(t);
      spawnlar.forEach(sp => {
        sp.bas ??= t + 600;
        const p = Math.max(0, Math.min(1, (t - sp.bas) / 1600));
        const e = 1 - Math.pow(1 - p, 3) + Math.sin(p * Math.PI) * .25;
        sp.g.scale.setScalar(Math.max(.001, sp.olcek * e));
        sp.isik.material.opacity = .55 * (1 - Math.max(0, (t - sp.bas - 1200) / 1500));
        sp.isik.visible = sp.isik.material.opacity > 0;
      });
      balonlar.forEach((b, i) => { b.position.y = Math.sin(t * .002 + i) * .05; b.rotation.y = Math.sin(t * .0007) * .4; });
    } else { ikimiziYerlestir(0); spawnlar.forEach(sp => { sp.g.scale.setScalar(sp.olcek); sp.isik.visible = false; }); }
    // etiketler
    const w = tuval.clientWidth, hgt = tuval.clientHeight;
    yerler.forEach((y, i) => {
      ekran.copy(y.d).multiplyScalar(R + 1.1);
      const bakis = ekran.clone().sub(kamera.position);
      const gorunur = y.d.dot(bakis.clone().normalize()) < -.05 && bakis.length() < 36;
      ekran.project(kamera);
      const e = etiketler[i];
      if (!gorunur || ayDurdur.v || ekran.z > 1) { e.style.display = "none"; return; }
      e.style.display = "";
      e.style.transform = `translate(${((ekran.x + 1) / 2 * w).toFixed(1)}px, ${((1 - ekran.y) / 2 * hgt).toFixed(1)}px) translate(-50%, -100%)`;
    });
    // Ay yörüngede döner, kendi etrafında da yavaşça
    if (!azHareket && !ayDurdur.v) { ayAci += dt * .00006; ayKonum(); }
    if (!azHareket) { if (!ayDurdur.v && ayM.k === 0) ay.rotation.y += dt * .0001; sinyal.scale.setScalar(1 + ((t / 1200) % 1) * 1.5); sinyal.material.opacity = 1 - ((t / 1200) % 1); }
    const etiketKoy = (e, p, goster) => {
      ekran.copy(p).project(kamera);
      if (!goster || ekran.z > 1) { e.style.display = "none"; return; }
      e.style.display = "";
      e.style.transform = `translate(${((ekran.x + 1) / 2 * w).toFixed(1)}px, ${((1 - ekran.y) / 2 * hgt).toFixed(1)}px) translate(-50%, -100%)`;
    };
    const ayOnde = ay.position.clone().sub(kamera.position).length() < kamera.position.length() + 4;
    etiketKoy(ayEtiket, ay.position.clone().add(new T.Vector3(0, AY_R + 1.4, 0)), (ayOnde || st.z < .3) && ayM.k === 0);
    const kamYon = kamera.position.clone().sub(ay.position).normalize();
    ayFikirEtiket.forEach((e, j) => {
      const o = ayListe[j], d = o.yon.clone().applyQuaternion(ay.quaternion);
      const p = d.clone().multiplyScalar(AY_R + (o.tur === "fikir" ? .95 : .55)).add(ay.position);
      // yakınlaştıkça daha geniş bir alanın etiketleri görünür; uzaktayken sadece tam karşıdakiler
      const esik = o.tur === "fikir" ? .25 : .82 - yumusak(ayM.z) * .45;
      etiketKoy(e, p, ayM.k > .9 && d.dot(kamYon) > esik);
    });
    renderer.render(sahne, kamera);
    requestAnimationFrame(dongu);
  }
  requestAnimationFrame(dongu);
  return true;
}

function html() {
  return `<div class="dunya3d" id="dunya3d" hidden>
    <div class="e3-tuval"></div>
    <div class="e3-etiketler"></div>
    <div class="e3-ipucu"><span class="el">sürükle, yakınlaş, oklarla yürü, bir yere dokun</span></div>
    <div class="e3-arac">
      <button type="button" class="yuv-dugme e3-uzak" aria-label="Uzaklaş">−</button>
      <button type="button" class="yuv-dugme e3-yakin" aria-label="Yakınlaş">+</button>
      <button type="button" class="dugme kucuk ikincil e3-pano">Kartlarla gez</button>
      <button type="button" class="dugme kucuk e3-aydan">← Dünyaya dön</button>
    </div>
    <div class="e3-kart" hidden>
      <button type="button" class="e3-kapat" aria-label="Kartı kapat">×</button>
      <img alt="">
      <div class="e3-govde"><div class="e3-durum"></div><h3></h3><p></p><div class="e3-destek"></div><a class="dugme kucuk ikincil" href="#"></a></div>
    </div>
  </div>`;
}

window.DUNYA3D = { baslat, html };
}
