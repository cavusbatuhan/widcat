// Ev Kedisi: poz günün saatinden, laf yarım saatte bir değişir. Çizimler 100x80'lik kutuda, "x y,x y" çiftleriyle yazılır.
const toPath = s => s.match(/[MLCQZ][^MLCQZ]*/g).map(c => [c[0], ...c.slice(1).split(/[ ,]+/).filter(Boolean).map((v, i) => Math.round(v / (i % 2 ? 80 : 100) * 1000) / 1000)]);
const put = (s, x, y, r) => s.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => (x + a * r).toFixed(1) + " " + (y + b * r).toFixed(1));
// Kafa: PLAIN kilit ekranı için sade, FLUFFY kısa tüylü siyah, MANE uzun tüylü turuncu.
const EAR = "C-1 -.15,-.98 -.6,-.9 -.92C-.87 -1.04,-.76 -1.05,-.67 -.97L-.38 -.7", EAR2 = "L.67 -.97C.76 -1.05,.87 -1.04,.9 -.92C.98 -.6,1 -.15,1 .12";
const PLAIN = "M-1 .12" + EAR + "C-.14 -.76,.14 -.76,.38 -.7" + EAR2 + "C1 .6,.55 .8,0 .8C-.55 .8,-1 .6,-1 .12Z";
const FLUFFY = "M-1 .12" + EAR + "C-.28 -.73,-.2 -.745,-.13 -.75L-.09 -.93L.01 -.79L.1 -.9L.14 -.75C.22 -.74,.3 -.72,.38 -.7" + EAR2 + "L1.09 .27L.97 .33L1.02 .49L.87 .51C.68 .72,.4 .8,0 .8C-.4 .8,-.68 .72,-.87 .51L-1.02 .49L-.97 .33L-1.09 .27Z";
const NICK = "L.65 -.96L.72 -.79L.81 -1.03C.88 -1.03,.9 -.96,.91 -.9C.98 -.6,1 -.15,1 .12";
const MANE = "M-1 .12" + EAR + "C-.28 -.73,-.22 -.745,-.17 -.75L-.13 -.95L-.03 -.8L.05 -.95L.12 -.78C.22 -.75,.3 -.72,.38 -.7" + NICK + "L1.15 .2L1.02 .3L1.18 .45L1 .5L1.1 .7L.86 .66C.64 .79,.4 .84,0 .84C-.4 .84,-.64 .79,-.86 .66L-1.1 .7L-1 .5L-1.18 .45L-1.02 .3L-1.15 .2Z";
const PLAIN_NICK = PLAIN.replace(EAR2, NICK), TABBY = "M0 -.64L0 -.32M-.18 -.62L-.14 -.38M.18 -.62L.14 -.38M-.36 -.57L-.29 -.4M.36 -.57L.29 -.4M-.94 -.06L-.72 -.02M.94 -.06L.72 -.02M-.92 .1L-.76 .11M.92 .1L.76 .11";
const flip = t => t.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => -a + " " + b);
const WHISKERS = "M-.84 .22L-1.28 .12M-.82 .4L-1.26 .44M.84 .22L1.28 .12M.82 .4L1.26 .44", MOUTH = "M-.15 .38Q-.08 .49,0 .39Q.08 .49,.15 .38", STRIPES = "M0 -.62L0 -.4M-.2 -.6L-.17 -.44M.2 -.6L.17 -.44M-.9 -.02L-.72 0M.9 -.02L.72 0";
const dot = (x, y, rx, ry = rx) => `M${x - rx} ${y}C${x - rx} ${y - ry * 1.33},${x + rx} ${y - ry * 1.33},${x + rx} ${y}C${x + rx} ${y + ry * 1.33},${x - rx} ${y + ry * 1.33},${x - rx} ${y}Z`;
const SHUT = "M-.64 .12Q-.48 .28,-.32 .12", eyes = (rx, ry = rx * 1.15, x = 0, y = 0) => dot(x - 0.48, 0.13 + y, rx, ry) + dot(x + 0.48, 0.13 + y, rx, ry);
// Yüz: [kapalı göz çizgileri, göz çevresi, iris, göz bebeği, ışık, kilit ekranındaki göz]
const FACES = {
  open: ["", eyes(0.155), eyes(0.12), eyes(0.04, 0.1), eyes(0.03, 0.03, 0.045, -0.06), eyes(0.11)],
  wide: ["", eyes(0.19), eyes(0.155), eyes(0.085, 0.12), eyes(0.04, 0.04, 0.05, -0.06), eyes(0.15)],
  shut: [SHUT + "M.64 .12Q.48 .28,.32 .12"], happy: ["M-.64 .2Q-.48 .02,-.32 .2M.64 .2Q.48 .02,.32 .2"],
  bored: ["M-.66 .1L-.3 .1M.66 .1L.3 .1"],
  one: [SHUT, dot(0.48, 0.13, 0.155, 0.17), dot(0.48, 0.13, 0.12, 0.135), dot(0.48, 0.13, 0.04, 0.1), dot(0.525, 0.07, 0.03), dot(0.48, 0.13, 0.11, 0.13)],
};
const GLASSES = dot(-0.48, 0.13, 0.3, 0.27) + dot(0.48, 0.13, 0.3, 0.27) + "M-.18 .08Q0 0,.18 .08", BAND = "M-.96 -.34C-.5 -.5,.5 -.5,.96 -.34L.99 -.12C.5 -.28,-.5 -.28,-.99 -.12Z";
const INNER = "M-.82 -.8L-.78 -.46L-.52 -.64ZM.82 -.8L.78 -.46L.52 -.64Z", BLUSH = dot(-0.7, 0.36, 0.13, 0.08) + dot(0.7, 0.36, 0.13, 0.08);
const poseFor = long => (x, y, r, look, { body = "", rest = "", prop = "", tail = "", tip = "", front = false, stripes = "", cream = "", accent = "", blue = "", glasses = false, band = false }) => {
  const turn = look ? t => t : flip, head = turn(long ? MANE : FLUFFY), plain = turn(long ? PLAIN_NICK : PLAIN), on = t => t && put(t, x, y, r), d = t => t && toPath(t);
  const [lines = "", rim = "", iris = "", pupil = "", light = "", simple = ""] = FACES[look] ?? [], face = look ? on(lines + MOUTH + (glasses ? GLASSES : "")) : "", hair = look ? on(WHISKERS) : "", nose = look ? on(dot(0, 0.33, 0.09, 0.06)) : "";
  return {
    front, accent: d(accent), prop: d(prop), blue: d(blue), band: d(band && on(BAND)), tail: d(tail), tip: d(tip), fur: d(body + on(head)), cream: d(cream + (look ? on(dot(0, 0.44, 0.33, 0.24) + (long ? INNER : "")) : "")), marks: d(stripes + on(long ? TABBY : STRIPES)), pink: look && d(on(BLUSH + (long ? "" : INNER)) + nose),
    line: d(body + on(head) + rest + hair + (band ? on(BAND) : "")), face: d(face), rim: d(on(rim)), iris: d(on(iris)), pupil: d(on(pupil)), light: d(on(light)),
    lock: d(body + on(plain) + rest + tail + hair + face + (band ? on(BAND) : "")), lockDots: d(on(simple) + nose),
  };
};
const CURL = { body: "M49 42C59 28,92 30,93 57C94 71,85 76,70 76L27 76C17 76,14 70,18 65", tail: "M89 63C84 74,66 65,49 71", tip: "M57 69.5C54 69.5,51 70,49 71", front: true, stripes: "M61 37L64 47M71 34L73 45M81 37L80 47M88 47L84 53" };
const BOX = "M14 46L86 46L80 76L20 76Z", BOWL = "M69 65L97 65L93 76L73 76Z", PANE = "M12 67L12 5L88 5L88 67Z";
const SIDES = "M31 57L36 59M30.5 64L35.5 65.5M64 57L59 59M65 64L60 65.5", BIB = "M38 50C36 60,42 66,47 66C52 66,58 60,56 50Z", CHEST = "M41 53L44 57L47 53.5L50 57L53 53";
const CAR = "M5 64L5 53C5 46,12 44,26 43L88 43C94 43,96 47,96 54L96 64Z", WHEELS = dot(26, 66, 8.5) + dot(76, 66, 8.5);
const FRONT = "M12 46L70 46C76 46,79 51,79 57L79 68L3 68L3 57C3 51,6 46,12 46Z", SCREEN = "M20 46L25 11C26 8,28 7,31 7L51 7C54 7,56 8,57 11L62 46Z", LAMPS = dot(14, 57, 4.5) + dot(68, 57, 4.5);
const LID = "M28 47L72 47L72 73L28 73Z", BASE = "M20 73L80 73L77 77L23 77Z", CUP = "M85 62L95 62L94 76L86 76Z", GLASS = "M73 45L93 45L90 76L76 76Z";
const posesFor = pose => ({
  drive: pose(58, 27, 18, "open", { rest: CAR + WHEELS + dot(26, 66, 2.5) + dot(76, 66, 2.5) + "M27 43L37 22M50 43L50 60M56 49L62 49M84 14L96 14M86 23L99 23M85 32L97 32", accent: CAR, prop: WHEELS }),
  traffic: pose(41, 29, 16, "bored", { rest: FRONT + SCREEN + LAMPS + "M31 56L51 56M31 62L51 62M10 68L10 76L22 76L22 68M60 68L60 76L72 76L72 68M84 6L98 6L98 42L84 42ZM91 42L91 76" + dot(91, 13, 3.6) + dot(91, 24, 3.6) + dot(91, 35, 3.6), accent: FRONT + dot(91, 13, 3.6), prop: SCREEN + LAMPS }),
  laptop: pose(50, 26, 20, "open", { body: "M36 38C31 40,28 43,27 47L73 47C72 43,69 40,64 38", rest: LID + BASE + CUP + "M95 65C100 65,100 72,94.5 72M88 57Q90 54,88 51M92 57Q94 54,92 51" + dot(50, 62, 4, 3) + dot(45.5, 57.5, 1.3) + dot(50, 55.8, 1.3) + dot(54.5, 57.5, 1.3), prop: LID + BASE + CUP, glasses: true }),
  water: pose(38, 30, 22, "happy", { body: "M25 45C17 56,17 76,27 76L51 76C61 76,60 55,51 45", rest: "M33 76L33 67M44 76L44 67" + GLASS + "M74 54L92 54M84 66L78 38L46 40", prop: GLASS, blue: "M74 54L92 54L90 76L76 76Z", tail: "M24 72C8 75,4 64,10 57", tip: "M7 63.5C7.5 61,8.5 59,10 57", stripes: put(SIDES, -8.5, 0, 1), cream: put(BIB, -9, 0, 1) }),
  run: pose(28, 33, 18, "open", { body: "M42 27C54 27,70 28,79 35C85 40,85 46,83 50L95 63C98 67,93 72,89 69L71 56C62 58,54 58,47 56L32 71C28 75,22 71,25 66L36 48", rest: "M90 47L99 47M56 67L72 67M64 75L84 75M6 75L16 75", tail: "M80 38C88 36,92 28,97 20", tip: "M93.5 27C95 25,96 22.5,97 20", stripes: "M56 30L58 40M65 31L67 42M74 34.5L74 45", cream: dot(28, 69, 3.5, 2.8) + dot(92, 67, 3.2, 2.8), band: true }),
  sleep: pose(32, 52, 20, "shut", { ...CURL, rest: "M58 15L65 15L58 23L65 23M72 4L77 4L72 10L77 10" }),
  awake: pose(32, 52, 20, "one", CURL),
  stretch: pose(26, 45, 18, "happy", { body: "M43 41C56 46,62 26,77 26C89 26,92 38,91 50L91 71C91 78,80 78,80 71L78 57C66 57,60 76,46 76L11 76C4 76,4 67,11 67L34 67", tail: "M85 31C92 21,83 14,91 6", tip: "M87.5 11C88.5 9,90 7.5,91 6", stripes: "M63 35L66 44M71 29.5L73 40M80 29L80 39M89 43L83 45", cream: dot(11, 71.5, 4.5, 3.4) + dot(85.5, 73, 4, 2.6) }),
  window: pose(50, 35, 18, "", { body: "M36 46C28 54,30 67,35 67L65 67C70 67,72 54,64 46", rest: PANE.replace("Z", "") + "M4 67L96 67M72 20Q75 15,78 20Q81 15,84 20M20 17Q23 12,26 17Q29 12,32 17", prop: PANE, tail: "M57 64C58 75,67 70,70 76", tip: "M65.5 72.5C67.5 73,69 74,70 76", front: true, stripes: "M50 52L50 61M43 54L43 61M57 54L57 60" }),
  hungry: pose(40, 30, 22, "wide", { body: "M27 45C19 56,19 76,29 76L53 76C63 76,62 55,53 45", rest: put("M35 76L35 67M46 76L46 67" + CHEST.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => a - 7 + " " + b), 0, 0, 1) + BOWL, prop: BOWL, tail: "M26 72C9 75,5 64,11 57", tip: "M8 63.5C8.5 61,9.5 59,11 57", stripes: put(SIDES, -6.5, 0, 1), cream: put(BIB, -7, 0, 1) }),
  full: pose(50, 30, 22, "happy", { body: "M36 46C21 54,18 76,34 76L66 76C82 76,79 54,64 46", rest: "M38 59C43 66,48 63,46.5 56M62 59C57 66,52 63,53.5 56M30 76C30 70,42 70,42 76M58 76C58 70,70 70,70 76", tail: "M73 71C90 75,95 62,87 55", tip: "M91 61.5C90.5 59,89 57,87 55", stripes: "M28 57L33 59M26 64L31 65.5M72 57L67 59M74 64L69 65.5", cream: dot(50, 62, 14, 9.5) + dot(36, 74, 4.5, 2) + dot(64, 74, 4.5, 2) }),
  loaf: pose(36, 42, 21, "happy", { body: "M54 32C74 27,93 40,93 59C93 71,88 76,79 76L26 76C17 76,16 66,22 57", rest: "M30 76C30 69,41 69,42 76", tail: "M90 65C89 75,76 69,66 72", tip: "M73 71C70.5 71,68 71.5,66 72", front: true, stripes: "M64 34L66 44M74 34.5L75 45M84 41L81 50M90 53L84 57", cream: dot(36, 74, 4.6, 2) }),
  box: pose(50, 29, 22, "open", { rest: BOX + "M14 46L5 57M86 46L95 57M33 46C33 54,43 54,43 46M57 46C57 54,67 54,67 46M50 71C46 67,44.5 65.5,44.5 63C44.5 60.5,48.5 60,50 63C51.5 60,55.5 60.5,55.5 63C55.5 65.5,54 67,50 71Z", prop: BOX }),
  sit: pose(47, 30, 22, "open", { body: "M34 45C26 56,26 76,36 76L60 76C70 76,69 55,60 45", rest: "M42 76L42 67M53 76L53 67" + CHEST, tail: "M66 72C84 76,91 64,83 57", tip: "M87 64C87 61,85.5 59,83 57", stripes: SIDES, cream: BIB }),
});
// Günün planı: başlangıç saati, poz, ne yaptığı, lafları
// "up": gece buçuklarda tek gözle. "off": hafta sonu ne yaptığı ve lafları
const DAY = [
  { h: 0, pose: "sleep", does: "uyuyor", says: ["Şşş. Rüyamda ton balığı var.", "Beş dakika daha.", "Yanına kıvrıldım.", "Uyuyorum. Sen de uyu."], up: ["Sen niye ayaktasın?", "Telefonu bırak, yat.", "Gel, biraz uyuyalım.", "Bu saatte mama mı var?"] },
  { h: 6, pose: "stretch", does: "yeni uyandı", says: ["Önce esne, sonra dünya.", "Günaydın. Çok yoruldum.", "Kalktım. Sayılır.", "Bugün güzel geçecek."] },
  { h: 7, pose: "hungry", does: "kahvaltı bekliyor", says: ["Kalk. Kap boş.", "Alarmın benim. Miyav.", "Kap boş. Ben üzgün.", "Erken kalkan mama verir."] },
  { h: 8, pose: "drive", does: "işe gidiyor", says: ["Kemerini tak. Çıktık.", "Sağa sinyal, sola miyav.", "Radyoyu ben seçerim.", "Ehliyetim var. Galiba."], off: { does: "gezmeye çıktı", says: ["Hafta sonu gezmesi!", "Nereye? Fark etmez.", "Camı aç, rüzgâr gelsin.", "Yol uzun, mama bol."] } },
  { h: 9, pose: "laptop", does: "laptopta çalışıyor", says: ["Klavye sıcak. Çalışıyorum.", "Toplantım var. Sessiz ol.", "Bu mail bir fare değilmiş.", "Kaydet. Kaydet. Miyav."], off: { does: "film izliyor", says: ["Bugün iş yok, film var.", "Başrol kedi olmalıydı.", "Mısır yok mu? Mama?", "Bir film daha."] } },
  { h: 10, pose: "window", does: "camda nöbette", says: ["O güvercin bana baktı.", "Kuşlarla toplantım var.", "Mahalle bana emanet.", "Karşı kedi yine orada."] },
  { h: 11, pose: "water", does: "su molasında", says: ["Su içtin mi? Ben içtim.", "Bir bardak da sana.", "Bardağı itmedim bu sefer.", "Su iç, tüyün parlasın."] },
  { h: 12, pose: "hungry", does: "öğle maması ister", says: ["Öğle arası. Mama arası.", "Ne yiyorsun? Bana da.", "Bir lokma paylaşsak?", "Ellerini yıka, yiyelim."] },
  { h: 13, pose: "full", does: "karnı tok, mutlu", says: ["Karnım doydu. Mutluyum.", "Mırrr. Teşekkürler.", "Şimdi biraz mırlayayım.", "En iyi mama buydu."] },
  { h: 14, pose: "loaf", does: "somun ekmek oldu", says: ["Şu an somun ekmeğim.", "Mola ver. Beni sev.", "Güneş nereye, ben oraya.", "Dolabın tepesi benim."] },
  { h: 15, pose: "laptop", does: "laptopta çalışıyor", says: ["Son bir satır daha.", "Kahve bitti. Panik yok.", "Kuyruğum enter'a bastı.", "Az kaldı, dayan."], off: { does: "oyun oynuyor", says: ["Fareyi yakaladım!", "Bir el daha.", "Bu oyunda balık yok.", "Kazandım. Ödül mama."] } },
  { h: 16, pose: "box", does: "kutuda", says: ["Kargo geldi: ben.", "Kutu benim. İçi de benim.", "Sığıyorsam otururum.", "Beni burada bulamazlar."] },
  { h: 17, pose: "traffic", does: "trafikte bekliyor", says: ["Yeşil yandı. Hadi!", "Korna yok, miyav var.", "Yürüsek varmıştık.", "Mama soğuyor, ilerle."], off: { does: "dönüş trafiğinde", says: ["Herkes mi gezmiş?", "Dönüş yolu hep uzun.", "Kırmızı hiç bitmiyor.", "Az kaldı. Dedi biri."] } },
  { h: 18, pose: "run", does: "koşuyor", says: ["Beş tur daha!", "Koş! Neden? Bilmem.", "Nefes al. Mırla. Koş.", "Koridor rekoru benim."] },
  { h: 19, pose: "hungry", does: "akşam maması ister", says: ["Akşam yemeği. Hemen.", "Hiç yemedim. Yemin ederim.", "Kap yarı dolu değil, boş.", "Miyav. Lütfen."] },
  { h: 20, pose: "full", does: "karnı tok, mırlıyor", says: ["Karnım tok, sırtım pek.", "Mırrr. Teşekkürler.", "Şimdi biraz mırlayayım.", "Eline sağlık."] },
  { h: 21, pose: "sit", does: "seni izliyor", says: ["Bir bölüm daha. Buradayım.", "Kucağın boş mu?", "Bardağı ittim. Pardon.", "Bugün iyi iş çıkardın."] },
  { h: 23, pose: "sleep", does: "uyuyor", says: ["Işığı kapat.", "Yatağın ortası benim.", "İyi geceler. Buradayım.", "Yarın yine oynarız."], up: ["Işık hâlâ açık mı?", "Hadi, uyku vakti.", "Bir masal anlat."] },
];
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const HALF = 1800000;
// Ayar açıksa buçuklarda araya giren hâller: gündüz ve akşam. Şimdiki ya da sıradaki poz tekrar etmez.
const between = (h, i, seed) => { const next = DAY[(i + 1) % DAY.length], pool = DAY.filter(p => (h < 19 ? ["window", "loaf", "box", "water", "run"] : ["loaf", "box", "water"]).includes(p.pose) && p.pose !== DAY[i].pose && p.pose !== next.pose); return pool[seed % pool.length]; };
const nowIn = (ms, lively) => {
  const d = new Date(ms), h = d.getHours(), i = DAY.findLastIndex(p => p.h <= h), own = DAY[i], turn = h * 2 + Math.floor(d.getMinutes() / 30), day = Math.floor((ms - d.getTimezoneOffset() * 60000) / 86400000), week = d.getDay(), date = (d.getMonth() + 1) * 100 + d.getDate();
  const plan = lively && turn % 2 && !own.up ? between(h, i, day + h) : own, part = plan.off && (week === 6 || !week) ? { ...plan, ...plan.off } : plan, list = part.up && turn % 2 ? part.up : part.says;
  let says = list[(day + Math.floor(turn / (part.up ? 2 : 1))) % list.length];
  if (turn % 2 === 0) {
    if (date === 1231 && h >= 19) says = "Yeni yıl, aynı kap.";
    else if (date === 101 && h < 6) says = "Yılın ilk uykusu benim.";
    else if (week === 1 && h === 6) says = "Pazartesi mi? Geri yat.";
    else if (week === 5 && h === 17) says = "Cuma trafiği. Ama cuma!";
    else if ((week === 6 || !week) && h === 7) says = "Hafta sonu yok. Mama var.";
  }
  return { i, part, says, pose: list === part.up ? "awake" : part.pose, weekend: week === 6 || !week, does: list === part.up ? "tek gözü açık" : part.does, night: h < 6 || h >= 21 };
};
const both = (light, dark) => ({ light, dark });
// Zemin: açık mod, koyu mod ve gece ayrı.
const SUN = { ground: both("#CFE8DF", "#12302A"), ink: both("#2E1C10", "#FFFFFF"), soft: both("#2E1C10CC", "#FFFFFFB3"), prop: both("#FFF6E3", "#2A584E") };
const MOON = { ground: "#1B2140", ink: "#FFFFFF", soft: "#FFFFFFB3", prop: "#33407A" };
// Kedi renkleri: her renk [açık mod, koyu mod ve gece]. "lock": kilit ekranında gövdenin doluluğu (orada renk yok, yalnız parlaklık var).
const COATS = {
  Turuncu: { poses: posesFor(poseFor(true)), tail: 11.5, lock: "40", colors: { edge: ["#4A2410", "#FFE0C2"], face: ["#35180A", "#2A1206"], eye: ["#E9B23A", "#E9B23A"], fur: ["#F09A50", "#DB8238"], dark: ["#BF5F22", "#A34E18"], cream: ["#FBD3A4", "#F5BF88"], pink: ["#F2837C", "#EC776F"] } },
  Siyah: { poses: posesFor(poseFor(false)), tail: 9.4, lock: "0D", colors: { edge: ["#15151B", "#D9D9EA"], face: ["#F1F1F8", "#F1F1F8"], eye: ["#FFC93C", "#FFC93C"], fur: ["#3F3F4B", "#363642"], dark: ["#5B5B6B", "#555566"], cream: ["#565664", "#4D4D5C"], pink: ["#E58F93", "#D9838A"] } },
};
const coatOf = ctx => COATS[settingsOf(ctx).option] ?? COATS.Turuncu;
const colorsOf = (coat, night) => ({ ...(night ? MOON : SUN), ...Object.fromEntries(Object.entries(coat.colors).map(([k, [light, dark]]) => [k, night ? dark : both(light, dark)])) });
const cat = (now, width, coat, c) => {
  const p = coat.poses[now.pose], height = width * 0.8, u = width / 100, fill = (d, color) => d && Path({ d, fill: color, width, height }), line = (d, color, w) => d && Path({ d, stroke: color, lineWidth: w * u, lineCap: "round", width, height }), box = { width, height, label: "Kedi " + now.does };
  if (!c) return ZStack(box, fill(p.fur, "#FFFFFF" + coat.lock), line(p.marks, "#FFFFFF99", 2.2), line(p.lock, "white", 2.8), fill(p.lockDots, "white"));
  const tail = [line(p.tail, c.edge, coat.tail), line(p.tail, c.fur, coat.tail - 3.8), line(p.tip, c.cream, coat.tail - 3.8)];
  return ZStack(box, fill(p.accent, "#E2574C"), fill(p.prop, c.prop), fill(p.blue, "#7CC4E8"), !p.front && tail, fill(p.fur, c.fur), fill(p.cream, c.cream), line(p.marks, c.dark, 2.4), fill(p.band, "#E2574C"), fill(p.pink, c.pink), line(p.line, c.edge, 2), p.front && tail, line(p.face, c.face, 2), fill(p.rim, "#1E0F08"), fill(p.iris, c.eye), fill(p.pupil, "#1E0F08"), fill(p.light, "#FFFFFF"));
};
const time = h => String(h).padStart(2, "0") + ".00";
const rows = (now, n, height, c) => Array.from({ length: n }, (_, k) => { const p = DAY[(now.i + k) % DAY.length], on = !k; return HStack({ height, spacing: 12, maxWidth: "infinity" }, Text(on ? "Şimdi" : time(p.h), { font: 15, weight: on ? "bold" : "regular", color: on ? c.ink : c.soft, monospacedDigit: true, width: 48, frameAlign: "leading", lineLimit: 1 }), Text(on ? now.does : (now.weekend && p.off || p).does, { font: 15, weight: on ? "bold" : "regular", color: on ? c.ink : c.soft, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" })); });
widget = {
  layout: 2,
  initialState: {},
  settings: { text: { title: "Kedinin adı", type: "text", default: "Kedi" }, option: { title: "Kedi rengi", type: "list", choices: Object.keys(COATS), default: "Turuncu" }, enabled: { title: "30 dk'da bir yeni poz", type: "toggle", default: false } },
  refreshMinutes: 240,
  timeline(ctx) { const first = Math.floor(ctx.now / HALF) + 1; return Array.from({ length: 24 }, (_, i) => ({ at: (first + i) * HALF, state: {} })); },
  render(ctx) {
    const f = ctx.family, now = nowIn(ctx.now, settingsOf(ctx).enabled), coat = coatOf(ctx), c = colorsOf(coat, now.night), name = settingsOf(ctx).text.trim() || "Kedi", root = { maxWidth: "infinity", maxHeight: "infinity", padding: 4, spacing: 0, containerBackground: { linear: [c.ground, c.ground] }, tint: c.ink, color: c.ink, design: "rounded", lineGap: 2 };
    const who = Text(name, { font: 15, color: c.soft, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" }), says = (font, height, lines) => Text(now.says, { font, weight: "bold", lineLimit: lines, height, maxWidth: "infinity", frameAlign: "topLeading" });
    if (f === "small") return VStack({ ...root, align: "leading" }, says(13, 36, 2), Spacer({ minLength: 0 }), HStack({ maxWidth: "infinity" }, cat(now, 96, coat, c)));
    const hero = HStack({ spacing: 16, align: "center", maxWidth: "infinity" }, cat(now, 130, coat, c), VStack({ align: "leading", spacing: 4, maxWidth: "infinity" }, who, says(20, 78, 3)));
    if (f === "medium") return VStack({ ...root, align: "leading" }, hero);
    if (f === "extraWide") return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 12, maxWidth: "infinity", maxHeight: "infinity" }, cat(now, 236, coat, c), who, says(28, 74, 2)), VStack({ align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity" }, rows(now, 8, 39, c)));
    if (f === "large") return VStack({ ...root, align: "leading" }, hero, Spacer({ minLength: 0 }), rows(now, 5, 36, c));
    return VStack({ ...root, align: "leading" }, HStack({ maxWidth: "infinity" }, cat(now, 200, coat, c)), Spacer({ minLength: 0 }), who, says(28, 74, 2), Spacer({ minLength: 0 }), rows(now, 6, 36, c));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => cat(nowIn(ctx.now, settingsOf(ctx).enabled), 50, coatOf(ctx)),
    rectangular: ctx => { const now = nowIn(ctx.now, settingsOf(ctx).enabled); return HStack({ spacing: 6, maxWidth: "infinity" }, cat(now, 60, coatOf(ctx)), Text(now.says, { font: 13, weight: "semibold", lineLimit: 3, minScale: 0.8, maxWidth: "infinity", frameAlign: "leading" })); },
    inline: ctx => Text("Kedi " + nowIn(ctx.now, settingsOf(ctx).enabled).does, { lineLimit: 1 }),
  },
};
