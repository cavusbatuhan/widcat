// Ev Kedisi: poz günün saatinden, laf yarım saatte bir değişir. Çizimler 100x80'lik kutuda, "x y,x y" çiftleriyle yazılır.
const toPath = s => s.match(/[MLCQZ][^MLCQZ]*/g).map(c => [c[0], ...c.slice(1).split(/[ ,]+/).filter(Boolean).map((v, i) => Math.round(v / (i % 2 ? 80 : 100) * 1000) / 1000)]);
const put = (s, x, y, r) => s.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => (x + a * r).toFixed(1) + " " + (y + b * r).toFixed(1));
// Kafa iki türlü: PLAIN kilit ekranı için sade, FLUFFY ana ekran için tüylü yanaklar ve perçem.
const EAR = "C-1 -.15,-.98 -.6,-.9 -.92C-.87 -1.04,-.76 -1.05,-.67 -.97L-.38 -.7", EAR2 = "L.67 -.97C.76 -1.05,.87 -1.04,.9 -.92C.98 -.6,1 -.15,1 .12";
const PLAIN = "M-1 .12" + EAR + "C-.14 -.76,.14 -.76,.38 -.7" + EAR2 + "C1 .6,.55 .8,0 .8C-.55 .8,-1 .6,-1 .12Z";
const FLUFFY = "M-1 .12" + EAR + "C-.28 -.73,-.2 -.745,-.13 -.75L-.09 -.93L.01 -.79L.1 -.9L.14 -.75C.22 -.74,.3 -.72,.38 -.7" + EAR2 + "L1.09 .27L.97 .33L1.02 .49L.87 .51C.68 .72,.4 .8,0 .8C-.4 .8,-.68 .72,-.87 .51L-1.02 .49L-.97 .33L-1.09 .27Z";
const WHISKERS = "M-.84 .22L-1.28 .12M-.82 .4L-1.26 .44M.84 .22L1.28 .12M.82 .4L1.26 .44", MOUTH = "M-.15 .38Q-.08 .49,0 .39Q.08 .49,.15 .38", STRIPES = "M0 -.62L0 -.4M-.2 -.6L-.17 -.44M.2 -.6L.17 -.44M-.9 -.02L-.72 0M.9 -.02L.72 0";
const dot = (x, y, rx, ry = rx) => `M${x - rx} ${y}C${x - rx} ${y - ry * 1.33},${x + rx} ${y - ry * 1.33},${x + rx} ${y}C${x + rx} ${y + ry * 1.33},${x - rx} ${y + ry * 1.33},${x - rx} ${y}Z`;
const SHUT = "M-.64 .12Q-.48 .28,-.32 .12", eyes = r => dot(-0.48, 0.13, r, r * 1.15) + dot(0.48, 0.13, r, r * 1.15), glint = dot(-0.44, 0.07, 0.04) + dot(0.52, 0.07, 0.04);
// Yüz: çizgiyle kapalı gözler, noktayla açık gözler, gözdeki ışık
const FACES = { open: ["", eyes(0.11), glint], wide: ["", eyes(0.16), glint], shut: [SHUT + "M.64 .12Q.48 .28,.32 .12", "", ""], happy: ["M-.64 .2Q-.48 .02,-.32 .2M.64 .2Q.48 .02,.32 .2", "", ""], one: [SHUT, dot(0.48, 0.13, 0.11, 0.13), dot(0.52, 0.07, 0.04)] };
const INNER = "M-.82 -.8L-.78 -.46L-.52 -.64ZM.82 -.8L.78 -.46L.52 -.64Z", BLUSH = dot(-0.7, 0.36, 0.13, 0.08) + dot(0.7, 0.36, 0.13, 0.08);
const pose = (x, y, r, look, { body = "", rest = "", prop = "", tail = "", tip = "", front = false, stripes = "", cream = "" }) => {
  const on = t => put(t, x, y, r), [lines, dots, light] = FACES[look] ?? ["", "", ""], face = look ? on(lines + MOUTH) : "", hair = look ? on(WHISKERS) : "", nose = look ? on(dot(0, 0.33, 0.09, 0.06)) : "", d = t => t && toPath(t);
  return {
    front, prop: d(prop), tail: d(tail), tip: d(tip), fur: d(body + on(FLUFFY)), cream: d(cream + (look ? on(dot(0, 0.44, 0.33, 0.24)) : "")), marks: d(stripes + on(STRIPES)), pink: look && d(on(INNER + BLUSH) + nose),
    line: d(body + on(FLUFFY) + rest + hair), face: d(face), dots: d(dots && on(dots)), lockDots: d(look && on(dots) + nose), light: d(light && on(light)),
    lock: d(body + on(PLAIN) + rest + tail + hair + face),
  };
};
const CURL = { body: "M49 42C59 28,92 30,93 57C94 71,85 76,70 76L27 76C17 76,14 70,18 65", tail: "M89 63C84 74,66 65,49 71", tip: "M57 69.5C54 69.5,51 70,49 71", front: true, stripes: "M61 37L64 47M71 34L73 45M81 37L80 47M88 47L84 53" };
const BOX = "M14 46L86 46L80 76L20 76Z", BOWL = "M69 65L97 65L93 76L73 76Z", PANE = "M12 67L12 5L88 5L88 67Z";
const SIDES = "M31 57L36 59M30.5 64L35.5 65.5M64 57L59 59M65 64L60 65.5", BIB = "M38 50C36 60,42 66,47 66C52 66,58 60,56 50Z", CHEST = "M41 53L44 57L47 53.5L50 57L53 53";
const POSES = {
  sleep: pose(32, 52, 20, "shut", { ...CURL, rest: "M58 15L65 15L58 23L65 23M72 4L77 4L72 10L77 10" }),
  awake: pose(32, 52, 20, "one", CURL),
  stretch: pose(26, 45, 18, "happy", { body: "M43 41C56 46,62 26,77 26C89 26,92 38,91 50L91 71C91 78,80 78,80 71L78 57C66 57,60 76,46 76L11 76C4 76,4 67,11 67L34 67", tail: "M85 31C92 21,83 14,91 6", tip: "M87.5 11C88.5 9,90 7.5,91 6", stripes: "M63 35L66 44M71 29.5L73 40M80 29L80 39M89 43L83 45", cream: dot(11, 71.5, 4.5, 3.4) + dot(85.5, 73, 4, 2.6) }),
  window: pose(50, 35, 18, "", { body: "M36 46C28 54,30 67,35 67L65 67C70 67,72 54,64 46", rest: PANE.replace("Z", "") + "M4 67L96 67M72 20Q75 15,78 20Q81 15,84 20M20 17Q23 12,26 17Q29 12,32 17", prop: PANE, tail: "M57 64C58 75,67 70,70 76", tip: "M65.5 72.5C67.5 73,69 74,70 76", front: true, stripes: "M50 52L50 61M43 54L43 61M57 54L57 60" }),
  hungry: pose(40, 30, 22, "wide", { body: "M27 45C19 56,19 76,29 76L53 76C63 76,62 55,53 45", rest: put("M35 76L35 67M46 76L46 67" + CHEST.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => a - 7 + " " + b), 0, 0, 1) + BOWL, prop: BOWL, tail: "M26 72C9 75,5 64,11 57", tip: "M8 63.5C8.5 61,9.5 59,11 57", stripes: put(SIDES, -6.5, 0, 1), cream: put(BIB, -7, 0, 1) }),
  full: pose(50, 30, 22, "happy", { body: "M36 46C21 54,18 76,34 76L66 76C82 76,79 54,64 46", rest: "M38 59C43 66,48 63,46.5 56M62 59C57 66,52 63,53.5 56M30 76C30 70,42 70,42 76M58 76C58 70,70 70,70 76", tail: "M73 71C90 75,95 62,87 55", tip: "M91 61.5C90.5 59,89 57,87 55", stripes: "M28 57L33 59M26 64L31 65.5M72 57L67 59M74 64L69 65.5", cream: dot(50, 62, 14, 9.5) + dot(36, 74, 4.5, 2) + dot(64, 74, 4.5, 2) }),
  loaf: pose(36, 42, 21, "happy", { body: "M54 32C74 27,93 40,93 59C93 71,88 76,79 76L26 76C17 76,16 66,22 57", rest: "M30 76C30 69,41 69,42 76", tail: "M90 65C89 75,76 69,66 72", tip: "M73 71C70.5 71,68 71.5,66 72", front: true, stripes: "M64 34L66 44M74 34.5L75 45M84 41L81 50M90 53L84 57", cream: dot(36, 74, 4.6, 2) }),
  box: pose(50, 29, 22, "open", { rest: BOX + "M14 46L5 57M86 46L95 57M33 46C33 54,43 54,43 46M57 46C57 54,67 54,67 46M50 71C46 67,44.5 65.5,44.5 63C44.5 60.5,48.5 60,50 63C51.5 60,55.5 60.5,55.5 63C55.5 65.5,54 67,50 71Z", prop: BOX }),
  sit: pose(47, 30, 22, "open", { body: "M34 45C26 56,26 76,36 76L60 76C70 76,69 55,60 45", rest: "M42 76L42 67M53 76L53 67" + CHEST, tail: "M66 72C84 76,91 64,83 57", tip: "M87 64C87 61,85.5 59,83 57", stripes: SIDES, cream: BIB }),
};
// Günün planı: başlangıç saati, poz, ne yaptığı, lafları
const DAY = [
  { h: 0, pose: "sleep", does: "uyuyor", says: ["Şşş. Rüyamda ton balığı var.", "Beş dakika daha.", "Yanına kıvrıldım.", "Uyuyorum. Sen de uyu."], up: ["Sen niye ayaktasın?", "Telefonu bırak, yat.", "Gel, biraz uyuyalım.", "Bu saatte mama mı var?"] },
  { h: 5, pose: "hungry", does: "kahvaltı bekliyor", says: ["Kalk. Kap boş.", "Alarmın benim. Miyav.", "Kap boş. Ben üzgün.", "Erken kalkan mama verir."] },
  { h: 7, pose: "stretch", does: "geriniyor", says: ["Önce esne, sonra dünya.", "Günaydın. Çok yoruldum.", "Sporu yaptım. Yatıyorum.", "Bugün güzel geçecek."] },
  { h: 9, pose: "window", does: "camda nöbette", says: ["O güvercin bana baktı.", "Kuşlarla toplantım var.", "Mahalle bana emanet.", "Karşı kedi yine orada."] },
  { h: 12, pose: "hungry", does: "öğle maması ister", says: ["Öğle arası. Mama arası.", "Ne yiyorsun? Bana da.", "Bir lokma paylaşsak?", "Ellerini yıka, yiyelim."] },
  { h: 13, pose: "full", does: "karnı tok, mutlu", says: ["Karnım doydu. Mutluyum.", "Mırrr. Teşekkürler.", "Şimdi biraz mırlayayım.", "En iyi mama buydu."] },
  { h: 14, pose: "loaf", does: "somun ekmek oldu", says: ["Şu an somun ekmeğim.", "Mola ver. Beni sev.", "Bugünlük bu kadar iş yeter.", "Güneş nereye, ben oraya."] },
  { h: 17, pose: "box", does: "kutuda", says: ["Kargo geldi: ben.", "Kutu benim. İçi de benim.", "Hoş geldin. Özledim.", "Sığıyorsam otururum."] },
  { h: 19, pose: "hungry", does: "akşam maması ister", says: ["Akşam yemeği. Hemen.", "Hiç yemedim. Yemin ederim.", "Kap yarı dolu değil, boş.", "Miyav. Lütfen."] },
  { h: 20, pose: "full", does: "karnı tok, mırlıyor", says: ["Karnım tok, sırtım pek.", "Mırrr. Teşekkürler.", "Şimdi biraz mırlayayım.", "Eline sağlık."] },
  { h: 21, pose: "sit", does: "seni izliyor", says: ["Bir bölüm daha. Buradayım.", "Kucağın boş mu?", "Bardağı ittim. Pardon.", "Bugün iyi iş çıkardın."] },
  { h: 23, pose: "sleep", does: "uyuyor", says: ["Işığı kapat.", "Yatağın ortası benim.", "İyi geceler. Buradayım.", "Yarın yine oynarız."] },
];
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const HALF = 1800000;
const nowIn = ms => {
  const d = new Date(ms), h = d.getHours(), i = DAY.findLastIndex(p => p.h <= h), part = DAY[i], turn = h * 2 + Math.floor(d.getMinutes() / 30), day = Math.floor((ms - d.getTimezoneOffset() * 60000) / 86400000), week = d.getDay(), date = (d.getMonth() + 1) * 100 + d.getDate();
  const list = part.up && turn % 2 ? part.up : part.says;
  let says = list[(day + Math.floor(turn / (part.up ? 2 : 1))) % list.length];
  if (turn % 2 === 0) {
    if (date === 1231 && h >= 19) says = "Yeni yıl, aynı kap.";
    else if (date === 101 && h < 12) says = "Yılın ilk uykusu benim.";
    else if (week === 1 && h === 7) says = "Pazartesi mi? Geri yat.";
    else if (week === 5 && h === 17) says = "Cuma mı? Bana her gün cuma.";
    else if ((week === 6 || !week) && h === 7) says = "Hafta sonu yok. Mama var.";
  }
  return { i, part, says, pose: POSES[list === part.up ? "awake" : part.pose], does: list === part.up ? "tek gözü açık" : part.does, night: h < 5 || h >= 21 };
};
const both = (light, dark) => ({ light, dark });
// Zemin: açık mod, koyu mod ve gece ayrı.
const SUN = { ground: both("#CFE8DF", "#12302A"), ink: both("#2E1C10", "#FFFFFF"), soft: both("#2E1C10CC", "#FFFFFFB3"), prop: both("#FFF6E3", "#2A584E") };
const MOON = { ground: "#1B2140", ink: "#FFFFFF", soft: "#FFFFFFB3", prop: "#33407A" };
// Kedi renkleri: her renk [açık mod, koyu mod ve gece]. "lock": kilit ekranında gövdenin doluluğu (orada renk yok, yalnız parlaklık var).
const COATS = {
  Turuncu: { edge: ["#3B2212", "#FFE6CC"], face: ["#2E1C10", "#241206"], eye: ["#2E1C10", "#241206"], fur: ["#F6A55C", "#D98139"], dark: ["#D0752B", "#A9561A"], cream: ["#FFF0DC", "#FFDDB8"], pink: ["#F48F8A", "#E8736B"], lock: "40" },
  Siyah: { edge: ["#15151B", "#D9D9EA"], face: ["#F1F1F8", "#F1F1F8"], eye: ["#FFC93C", "#FFC93C"], fur: ["#3F3F4B", "#363642"], dark: ["#5B5B6B", "#555566"], cream: ["#565664", "#4D4D5C"], pink: ["#E58F93", "#D9838A"], lock: "0D" },
  Gri: { edge: ["#2B2F36", "#EEF1F5"], face: ["#23262C", "#15181D"], eye: ["#23262C", "#15181D"], fur: ["#A9B0BA", "#8D96A3"], dark: ["#7C8592", "#5F6875"], cream: ["#F4F5F7", "#E3E7EC"], pink: ["#F0A0A0", "#E08A8A"], lock: "33" },
  Beyaz: { edge: ["#5A4E44", "#A89C8E"], face: ["#3A302A", "#2A211C"], eye: ["#3A302A", "#2A211C"], fur: ["#FFFFFF", "#F2EFEA"], dark: ["#DDD6CC", "#CFC8BE"], cream: ["#FFF6EA", "#FFFFFF"], pink: ["#F7A8A8", "#EE9C9C"], lock: "59" },
  Kahverengi: { edge: ["#33200F", "#FFE9D2"], face: ["#26150A", "#1C0F06"], eye: ["#26150A", "#1C0F06"], fur: ["#A9754F", "#95633F"], dark: ["#7D5235", "#6E4629"], cream: ["#F3DFC9", "#E8CDB0"], pink: ["#EE9A92", "#DE857C"], lock: "26" },
};
const coatOf = ctx => COATS[settingsOf(ctx).option] ?? COATS.Turuncu;
const colorsOf = (coat, night) => ({ ...(night ? MOON : SUN), ...Object.fromEntries(Object.entries(coat).filter(([k]) => k !== "lock").map(([k, [light, dark]]) => [k, night ? dark : both(light, dark)])) });
const cat = (now, width, c, lock = "", o = {}) => {
  const p = now.pose, height = width * 0.8, u = width / 100, fill = (d, color) => d && Path({ d, fill: color, width, height }), line = (d, color, w) => d && Path({ d, stroke: color, lineWidth: w * u, lineCap: "round", width, height }), box = { width, height, label: "Kedi " + now.does, ...o };
  if (!c) return ZStack(box, fill(p.fur, "#FFFFFF" + lock), line(p.marks, "#FFFFFF99", 2.2), line(p.lock, "white", 2.8), fill(p.lockDots, "white"));
  const tail = [line(p.tail, c.edge, 9.4), line(p.tail, c.fur, 5.6), line(p.tip, c.cream, 5.6)];
  return ZStack(box, fill(p.prop, c.prop), !p.front && tail, fill(p.fur, c.fur), fill(p.cream, c.cream), line(p.marks, c.dark, 2.4), fill(p.pink, c.pink), line(p.line, c.edge, 2), p.front && tail, line(p.face, c.face, 2), fill(p.dots, c.eye), fill(p.light, "#FFFFFF"));
};
const time = h => String(h).padStart(2, "0") + ".00";
const rows = (now, n, height, c) => Array.from({ length: n }, (_, k) => { const p = DAY[(now.i + k) % DAY.length], on = !k; return HStack({ height, spacing: 12, maxWidth: "infinity" }, Text(on ? "Şimdi" : time(p.h), { font: 15, weight: on ? "bold" : "regular", color: on ? c.ink : c.soft, monospacedDigit: true, width: 48, frameAlign: "leading", lineLimit: 1 }), Text(on ? now.does : p.does, { font: 15, weight: on ? "bold" : "regular", color: on ? c.ink : c.soft, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" })); });
widget = {
  layout: 2,
  initialState: {},
  settings: { title: { title: "Kedinin adı", type: "text", default: "Kedi" }, option: { title: "Kedi rengi", type: "list", choices: Object.keys(COATS), default: "Turuncu" } },
  refreshMinutes: 240,
  timeline(ctx) { const first = Math.floor(ctx.now / HALF) + 1; return Array.from({ length: 24 }, (_, i) => ({ at: (first + i) * HALF, state: {} })); },
  render(ctx) {
    const f = ctx.family, now = nowIn(ctx.now), c = colorsOf(coatOf(ctx), now.night), name = settingsOf(ctx).title.trim() || "Kedi", root = { maxWidth: "infinity", maxHeight: "infinity", padding: 4, spacing: 0, containerBackground: { linear: [c.ground, c.ground] }, tint: c.ink, color: c.ink, design: "rounded", lineGap: 2 };
    const who = Text(name, { font: 15, color: c.soft, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" }), says = (font, height, lines) => Text(now.says, { font, weight: "bold", lineLimit: lines, height, maxWidth: "infinity", frameAlign: "topLeading" });
    if (f === "small") return VStack({ ...root, align: "leading" }, says(13, 36, 2), Spacer({ minLength: 0 }), HStack({ maxWidth: "infinity" }, cat(now, 96, c)));
    const hero = HStack({ spacing: 16, align: "center", maxWidth: "infinity" }, cat(now, 130, c), VStack({ align: "leading", spacing: 4, maxWidth: "infinity" }, who, says(20, 78, 3)));
    if (f === "medium") return VStack({ ...root, align: "leading" }, hero);
    if (f === "extraWide") return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 12, maxWidth: "infinity", maxHeight: "infinity" }, cat(now, 236, c), who, says(28, 74, 2)), VStack({ align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity" }, rows(now, 8, 39, c)));
    if (f === "large") return VStack({ ...root, align: "leading" }, hero, Spacer({ minLength: 0 }), rows(now, 5, 36, c));
    return VStack({ ...root, align: "leading" }, HStack({ maxWidth: "infinity" }, cat(now, 200, c)), Spacer({ minLength: 0 }), who, says(28, 74, 2), Spacer({ minLength: 0 }), rows(now, 6, 36, c));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => cat(nowIn(ctx.now), 50, null, coatOf(ctx).lock),
    rectangular: ctx => { const now = nowIn(ctx.now); return HStack({ spacing: 6, maxWidth: "infinity" }, cat(now, 60, null, coatOf(ctx).lock), Text(now.says, { font: 13, weight: "semibold", lineLimit: 3, minScale: 0.8, maxWidth: "infinity", frameAlign: "leading" })); },
    inline: ctx => Text("Kedi " + nowIn(ctx.now).does, { lineLimit: 1 }),
  },
};
