// 유물 3D 모델 (단순화한 모형)
export function makeModels(THREE, tex, mat, SERIF) {
const GOLD = { color: "#d8ac4a", metalness: .85, roughness: .3 };
const BRONZE = { color: "#8f6a3a", metalness: .7, roughness: .45 };
  function lathe(pts, m, seg = 48) { return new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), m); }
const MODELS = {
  toki() {
    const t = tex(512, 256, (g, w, h) => { g.fillStyle = "#8a5a3b"; g.fillRect(0, 0, w, h); g.strokeStyle = "#4b2d1a"; g.lineWidth = 3;
      for (let row = 0; row < 7; row++) for (let x = 0; x < w; x += 14) { const y = 20 + row * 32, d = row % 2 ? 1 : -1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + d * 14); g.stroke(); } });
    const m = lathe([[0, 0], [.05, .02], [.16, .16], [.24, .42], [.27, .66], [.26, .8], [.25, .82]], mat("#ffffff", { map: t, roughness: .95, side: THREE.DoubleSide }));
    m.position.y = .12; const g = new THREE.Group(); g.add(m);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 8, 24), mat("#3a2a1c")); ring.rotation.x = Math.PI / 2; ring.position.y = .08; g.add(ring);
    return g;
  },
  dolmen() {
    const g = new THREE.Group(), s = mat("#8d8a82", { roughness: 1 });
    [-.3, .3].forEach(x => { const b = new THREE.Mesh(new THREE.BoxGeometry(.14, .45, .5), s); b.position.set(x, .225, 0); b.rotation.y = x * .3; g.add(b); });
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.0, .13, .72), mat("#9a978e", { roughness: 1 })); top.position.y = .51; top.rotation.z = .04; g.add(top);
    return g;
  },
  sword() {
    const sh = new THREE.Shape();
    sh.moveTo(0, .95); sh.quadraticCurveTo(.05, .8, .055, .62); sh.quadraticCurveTo(.13, .5, .1, .36); sh.quadraticCurveTo(.06, .24, .05, .12);
    sh.lineTo(-.05, .12); sh.quadraticCurveTo(-.06, .24, -.1, .36); sh.quadraticCurveTo(-.13, .5, -.055, .62); sh.quadraticCurveTo(-.05, .8, 0, .95);
    const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .006 }), mat(BRONZE.color, BRONZE));
    const g = new THREE.Group(); blade.position.z = -.01; g.add(blade);
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(.02, .025, .14, 12), mat("#5a4123", { metalness: .5 })); hilt.position.y = .05; g.add(hilt);
    g.position.y = .02; return g;
  },
  censer() {
    const g = new THREE.Group(), m = mat(GOLD.color, GOLD);
    const stand = lathe([[0, 0], [.16, 0], [.14, .03], [.04, .1], [.035, .3], [0, .3]], m); g.add(stand);
    const bowl = lathe([[0, .3], [.08, .3], [.17, .36], [.2, .44], [0, .44]], m); g.add(bowl);
    const lid = lathe([[0, .44], [.2, .44], [.18, .52], [.12, .62], [.05, .68], [0, .7]], m); g.add(lid);
    for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.ConeGeometry(.035, .08, 6), m); const a = i / 10 * Math.PI * 2, r = .12 + (i % 2) * .04; p.position.set(Math.cos(a) * r, .58 - (i % 2) * .05, Math.sin(a) * r); g.add(p); }
    const bird = new THREE.Mesh(new THREE.SphereGeometry(.04, 16, 12), m); bird.position.y = .74; g.add(bird);
    const wing = new THREE.Mesh(new THREE.ConeGeometry(.05, .12, 4), m); wing.position.y = .8; wing.rotation.z = .3; g.add(wing);
    return g;
  },
  crown() {
    const g = new THREE.Group(), m = mat(GOLD.color, { ...GOLD, side: THREE.DoubleSide });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .07, 48, 1, true), m); band.position.y = .3; g.add(band);
    const jade = mat("#3f9b6b", { roughness: .3 });
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2, x = Math.cos(a) * .26, z = Math.sin(a) * .26;
      const up = new THREE.Group(); up.position.set(x, .33, z); up.lookAt(0, .33, 0);
      const main = new THREE.Mesh(new THREE.BoxGeometry(.035, .36, .006), m); main.position.y = .18; up.add(main);
      [.1, .2, .3].forEach(h => [-1, 1].forEach(s => { const br = new THREE.Mesh(new THREE.BoxGeometry(.07, .02, .006), m); br.position.set(s * .045, h, 0); up.add(br); const tip = new THREE.Mesh(new THREE.BoxGeometry(.02, .06, .006), m); tip.position.set(s * .075, h + .03, 0); up.add(tip); }));
      g.add(up);
      const gem = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), jade); gem.position.set(x * 1.03, .22, z * 1.03); g.add(gem);
    }
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const d = new THREE.Mesh(new THREE.CircleGeometry(.012, 10), m); d.position.set(Math.cos(a) * .262, .25, Math.sin(a) * .262); d.lookAt(0, .25, 0); g.add(d); }
    return g;
  },
  cheom() {
    const t = tex(256, 256, (g, w, h) => { g.fillStyle = "#c9b99a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#8d7d60"; g.lineWidth = 2;
      for (let y = 0; y < h; y += 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 14) % 2 ? 0 : 12; x < w; x += 24) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 14); g.stroke(); } } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2);
    const g = new THREE.Group(), s = mat("#ffffff", { map: t, roughness: 1 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(.66, .08, .66), mat("#b4a585")); base.position.y = .04; g.add(base);
    g.add(lathe([[0, .08], [.27, .08], [.27, .14], [.25, .35], [.2, .6], [.15, .82], [.14, .9], [0, .9]], s));
    const win = new THREE.Mesh(new THREE.BoxGeometry(.09, .09, .02), mat("#1a140c")); win.position.set(0, .46, .225); win.rotation.x = -.18; g.add(win);
    [[0, .19], [0, -.19], [.19, 0], [-.19, 0]].forEach(([x, z]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(x ? .05 : .43, .06, z ? .05 : .43), mat("#bcae8f")); b.position.set(x, .93, z); g.add(b); });
    return g;
  },
  celadon() {
    const t = tex(512, 256, (g, w, h) => { g.fillStyle = "#86b9a6"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { const x = 30 + i * 56, y = 70 + (i % 2) * 70; g.strokeStyle = "#f3f6ef"; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.stroke();
        g.fillStyle = "#f3f6ef"; g.beginPath(); g.ellipse(x, y, 8, 3, .6, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#2a2a2a"; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 5, y - 2); g.lineTo(x + 12, y - 9); g.stroke(); } });
    const m = lathe([[0, 0], [.1, 0], [.11, .03], [.18, .3], [.23, .52], [.2, .66], [.09, .76], [.055, .79], [.075, .83], [.07, .85], [0, .85]], mat("#ffffff", { map: t, roughness: .2, metalness: .05 }));
    return m;
  },
  tripitaka() {
    const g = new THREE.Group(), wood = mat("#6b4a2c", { roughness: .9 }), end = mat("#2c1d10");
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(.9, .05, .4), wood); shelf.position.y = .02; g.add(shelf);
    for (let i = 0; i < 9; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(.06, .3, .34), mat("#8a6a45", { roughness: 1 })); b.position.set(-.36 + i * .09, .2, 0); g.add(b);
      [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.BoxGeometry(.07, .32, .03), end); e.position.set(-.36 + i * .09, .2, s * .17); g.add(e); });
    }
    const one = new THREE.Mesh(new THREE.BoxGeometry(.6, .04, .28), mat("#9b7a52")); one.position.set(0, .45, 0); one.rotation.x = -.5; g.add(one);
    return g;
  },
  jikji() {
    const g = new THREE.Group();
    const cover = tex(256, 360, (c, w, h) => { c.fillStyle = "#6d4e2d"; c.fillRect(0, 0, w, h); c.fillStyle = "#f1e4c4"; c.fillRect(150, 40, 60, 220); c.fillStyle = "#3b2612"; c.font = `700 44px ${SERIF}`; c.textAlign = "center"; "直指".split("").forEach((k, i) => c.fillText(k, 180, 110 + i * 70)); });
    const book = new THREE.Mesh(new THREE.BoxGeometry(.36, .05, .5), [mat("#e8dcc0"), mat("#e8dcc0"), mat("#ffffff", { map: cover }), mat("#6d4e2d"), mat("#e8dcc0"), mat("#e8dcc0")]);
    book.position.set(-.12, .03, 0); book.rotation.y = .2; g.add(book);
    const metal = mat("#7a7f84", { metalness: .8, roughness: .35 });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.045, .05, .045), metal); c.position.set(.2 + i * .055, .025, -.08 + j * .055); g.add(c); }
    return g;
  },
  hunmin() {
    const g = new THREE.Group();
    const page = (txt) => tex(300, 420, (c, w, h) => { c.fillStyle = "#efe3c2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 3; c.strokeRect(14, 14, w - 28, h - 28);
      for (let x = 50; x < w - 20; x += 46) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x, h - 20); c.strokeStyle = "#c9b48a"; c.lineWidth = 1; c.stroke(); }
      c.fillStyle = "#2a1c0c"; c.font = `700 40px ${SERIF}`; c.textAlign = "center"; txt.forEach((col, i) => col.split("").forEach((k, j) => c.fillText(k, w - 50 - i * 46, 70 + j * 50))); });
    const L = new THREE.Mesh(new THREE.PlaneGeometry(.32, .45), mat("#ffffff", { map: page(["ㄱㄴㄷㄹㅁ", "ㅂㅅㅇㅈㅊ", "ㅋㅌㅍㅎ"]), side: THREE.DoubleSide }));
    const R = new THREE.Mesh(new THREE.PlaneGeometry(.32, .45), mat("#ffffff", { map: page(["ㆍㅡㅣㅗ", "ㅏㅜㅓㅛ", "訓民正音"]), side: THREE.DoubleSide }));
    L.position.set(-.16, .1, 0); L.rotation.set(-Math.PI / 2 + .45, 0, .12); R.position.set(.16, .1, 0); R.rotation.set(-Math.PI / 2 + .45, 0, -.12);
    g.add(L, R);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(.7, .06, .4), mat("#4a3220")); stand.position.y = .02; g.add(stand);
    return g;
  },
  sundial() {
    const g = new THREE.Group(), m = mat(BRONZE.color, { ...BRONZE, side: THREE.DoubleSide });
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(.28, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m); bowl.position.y = .46; g.add(bowl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.285, .015, 8, 48), m); rim.rotation.x = Math.PI / 2; rim.position.y = .46; g.add(rim);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; const leg = new THREE.Mesh(new THREE.CylinderGeometry(.02, .03, .3, 8), m); leg.position.set(Math.cos(a) * .2, .15, Math.sin(a) * .2); g.add(leg); }
    const gn = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .38, 6), mat("#d8c79a", { metalness: .8 })); gn.position.set(0, .34, .05); gn.rotation.x = .65; g.add(gn);
    for (let i = 0; i < 13; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.004, .004, .2), mat("#e6d3a0")); const a = -Math.PI / 2 + i / 12 * Math.PI; l.position.set(Math.cos(a) * .2, .3, Math.sin(a) * .2 * .1); g.add(l); }
    return g;
  },
  turtle() {
    const g = new THREE.Group(), wood = mat("#5b3a22", { roughness: .9 });
    const hs = new THREE.Shape(); hs.moveTo(-.5, .12); hs.lineTo(.5, .12); hs.quadraticCurveTo(.48, 0, .36, -.04); hs.lineTo(-.4, -.04); hs.quadraticCurveTo(-.5, 0, -.5, .12);
    const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: .3, bevelEnabled: false }), wood); hull.position.set(0, .1, -.15); g.add(hull);
    const roofM = mat("#3d3f36", { roughness: .8 });
    // 반원 지붕을 위로 향하게
    const roofG = new THREE.Group(); const half = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .86, 24, 1, false, Math.PI / 2, Math.PI), roofM); half.rotation.z = Math.PI / 2; roofG.add(half); roofG.position.y = .22; g.add(roofG);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const a = Math.PI * (j + 1) / 6; const s = new THREE.Mesh(new THREE.ConeGeometry(.01, .05, 5), mat("#bfc3c7", { metalness: .8 })); s.position.set(-.38 + i * .095, .22 + Math.sin(a) * .17, Math.cos(a) * .17); s.lookAt(-.38 + i * .095, .22 + Math.sin(a) * .5, Math.cos(a) * .5); s.rotateX(Math.PI / 2); g.add(s); }
    const head = new THREE.Mesh(new THREE.BoxGeometry(.14, .1, .09), mat("#b8402f")); head.position.set(.55, .26, 0); g.add(head);
    const jaw = new THREE.Mesh(new THREE.ConeGeometry(.045, .1, 6), mat("#d4a23a")); jaw.rotation.z = -Math.PI / 2; jaw.position.set(.65, .26, 0); g.add(jaw);
    for (let i = 0; i < 5; i++) { const o = new THREE.Mesh(new THREE.BoxGeometry(.015, .015, .3), mat("#3a2816")); o.position.set(-.3 + i * .14, .06, .26); o.rotation.x = .7; g.add(o); const o2 = o.clone(); o2.position.z = -.26; o2.rotation.x = -.7; g.add(o2); }
    g.scale.setScalar(.95); return g;
  }
};


  // 고구려: 장군총(계단식 돌무지무덤)
  MODELS.tomb = () => {
    const g = new THREE.Group(), s = mat("#a39f95", { roughness: 1 });
    for (let i = 0; i < 7; i++) { const w = .9 - i * .11; const b = new THREE.Mesh(new THREE.BoxGeometry(w, .1, w), s); b.position.y = .05 + i * .1; g.add(b); }
    const top = new THREE.Mesh(new THREE.BoxGeometry(.18, .05, .18), mat("#8c887e")); top.position.y = .73; g.add(top);
    [[.47, 0], [-.47, 0], [0, .47], [0, -.47]].forEach(([x, z]) => { const st = new THREE.Mesh(new THREE.BoxGeometry(x ? .06 : .3, .26, z ? .06 : .3), s); st.position.set(x, .13, z); st.rotation.z = x ? (x > 0 ? -.35 : .35) : 0; st.rotation.x = z ? (z > 0 ? .35 : -.35) : 0; g.add(st); });
    return g;
  };
  // 고구려: 광개토대왕릉비
  MODELS.stele = () => {
    const t = tex(256, 640, (c, w, h) => { c.fillStyle = "#8f8a7e"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${Math.random() * .12})`; c.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
      c.fillStyle = "#3d3a33"; c.font = `700 30px ${SERIF}`; c.textAlign = "center";
      const txt = "惟昔始祖鄒牟王之創基也出自北夫餘天帝之子"; for (let col = 0; col < 5; col++) for (let r = 0; r < 15; r++) c.fillText(txt[(col * 15 + r) % txt.length], w - 30 - col * 46, 50 + r * 39); });
    const g = new THREE.Group(); const sideM = mat("#8a8579", { roughness: 1 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(.32, 1.05, .28), [sideM, sideM, sideM, sideM, mat("#ffffff", { map: t, roughness: 1 }), sideM]);
    b.position.y = .53; b.rotation.z = .02; g.add(b);
    const base = new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .44), mat("#6f6b62")); base.position.y = .03; g.add(base);
    return g;
  };
  return MODELS;
}
