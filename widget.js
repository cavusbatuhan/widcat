// Widcat. The hour picks the pose, and there is a new line every five minutes.
// Drawings live in a 100x80 box and are written as "x y,x y" pairs.
const toPath = s => s.match(/[MLCQZ][^MLCQZ]*/g).map(c => [c[0], ...c.slice(1).split(/[ ,]+/).filter(Boolean).map((v, i) => Math.round(v / (i % 2 ? 80 : 100) * 1000) / 1000)]);
const put = (s, x, y, r) => s.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => (x + a * r).toFixed(1) + " " + (y + b * r).toFixed(1));
// Heads. MANE is the fluffy one with a nick in one ear, SLEEK is for a skinny cat, PLAIN and ROUND are short-haired.
const EAR = "C-1 -.15,-.98 -.6,-.9 -.92C-.87 -1.04,-.76 -1.05,-.67 -.97L-.38 -.7", EAR2 = "L.67 -.97C.76 -1.05,.87 -1.04,.9 -.92C.98 -.6,1 -.15,1 .12";
const PLAIN = "M-1 .12" + EAR + "C-.14 -.76,.14 -.76,.38 -.7" + EAR2 + "C1 .6,.55 .8,0 .8C-.55 .8,-1 .6,-1 .12Z";
const SLEEK = "M-.94 .1C-.95 -.15,-.96 -.55,-.92 -1.1C-.91 -1.21,-.84 -1.23,-.76 -1.13L-.36 -.66C-.14 -.72,.14 -.72,.36 -.66L.76 -1.13C.84 -1.23,.91 -1.21,.92 -1.1C.96 -.55,.95 -.15,.94 .1C.92 .55,.5 .8,0 .82C-.5 .8,-.92 .55,-.94 .1Z";
const NICK = "L.65 -.96L.72 -.79L.81 -1.03C.88 -1.03,.9 -.96,.91 -.9C.98 -.6,1 -.15,1 .12";
const MANE = "M-1 .12" + EAR + "C-.28 -.73,-.22 -.745,-.17 -.75L-.13 -.95L-.03 -.8L.05 -.95L.12 -.78C.22 -.75,.3 -.72,.38 -.7" + NICK + "L1.15 .2L1.02 .3L1.18 .45L1 .5L1.1 .7L.86 .66C.64 .79,.4 .84,0 .84C-.4 .84,-.64 .79,-.86 .66L-1.1 .7L-1 .5L-1.18 .45L-1.02 .3L-1.15 .2Z";
const PLAIN_NICK = PLAIN.replace(EAR2, NICK), TABBY = "M0 -.64L0 -.32M-.18 -.62L-.14 -.38M.18 -.62L.14 -.38M-.36 -.57L-.29 -.4M.36 -.57L.29 -.4M-.94 -.06L-.72 -.02M.94 -.06L.72 -.02M-.92 .1L-.76 .11M.92 .1L.76 .11";
const warp = (t, move) => t.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => move(+a, +b).map(v => +v.toFixed(2)).join(" ")), flip = t => warp(t, (a, b) => [-a, b]);
const MANE_WHOLE = MANE.replace(NICK, EAR2);
const ROUND = "M-1.03 .12C-1.05 -.2,-1 -.45,-.93 -.7C-.91 -.92,-.84 -.98,-.74 -.92L-.46 -.7C-.2 -.8,.2 -.8,.46 -.7L.74 -.92C.84 -.98,.91 -.92,.93 -.7C1 -.45,1.05 -.2,1.03 .12C1.02 .63,.6 .86,0 .86C-.6 .86,-1.02 .63,-1.03 .12Z";
const WHISKERS = "M-.84 .22L-1.28 .12M-.82 .4L-1.26 .44M.84 .22L1.28 .12M.82 .4L1.26 .44", TIPS = "M-1.04 .17L-1.3 .11M-1.03 .42L-1.28 .45M1.04 .17L1.3 .11M1.03 .42L1.28 .45", MOUTH = "M-.15 .38Q-.08 .49,0 .39Q.08 .49,.15 .38", SHEEN = "M-.12 -.52L-.06 -.34M.12 -.52L.06 -.34";
const dot = (x, y, rx, ry = rx) => `M${x - rx} ${y}C${x - rx} ${y - ry * 1.33},${x + rx} ${y - ry * 1.33},${x + rx} ${y}C${x + rx} ${y + ry * 1.33},${x - rx} ${y + ry * 1.33},${x - rx} ${y}Z`;
const SHUT = "M-.64 .12Q-.48 .28,-.32 .12", eyes = (rx, ry = rx * 1.15, x = 0, y = 0) => dot(x - 0.48, 0.13 + y, rx, ry) + dot(x + 0.48, 0.13 + y, rx, ry);
// Faces: closed-eye lines, eye rim, iris, pupil, glint, and the plain eye used on the lock screen.
const FACES = {
  open: ["", eyes(0.155), eyes(0.12), eyes(0.04, 0.1), eyes(0.03, 0.03, 0.045, -0.06), eyes(0.11)],
  wide: ["", eyes(0.19), eyes(0.155), eyes(0.085, 0.12), eyes(0.04, 0.04, 0.05, -0.06), eyes(0.15)],
  shut: [SHUT + "M.64 .12Q.48 .28,.32 .12"], happy: ["M-.64 .2Q-.48 .02,-.32 .2M.64 .2Q.48 .02,.32 .2"],
  bored: ["M-.66 .1L-.3 .1M.66 .1L.3 .1"],
  one: [SHUT, dot(0.48, 0.13, 0.155, 0.17), dot(0.48, 0.13, 0.12, 0.135), dot(0.48, 0.13, 0.04, 0.1), dot(0.525, 0.07, 0.03), dot(0.48, 0.13, 0.11, 0.13)],
};
const GLASSES = dot(-0.48, 0.13, 0.3, 0.27) + dot(0.48, 0.13, 0.3, 0.27) + "M-.18 .08Q0 0,.18 .08", BAND = "M-.96 -.34C-.5 -.5,.5 -.5,.96 -.34L.99 -.12C.5 -.28,-.5 -.28,-.99 -.12Z";
const COLLAR = "M-.6 .7C-.32 .9,.32 .9,.6 .7L.56 .93C.32 1.12,-.32 1.12,-.56 .93Z", BUCKLE = "M-.17 .86L.17 .86L.17 1.07L-.17 1.07Z";
const INNER = "M-.82 -.8L-.78 -.46L-.52 -.64ZM.82 -.8L.78 -.46L.52 -.64Z", BLUSH = dot(-0.7, 0.36, 0.13, 0.08) + dot(0.7, 0.36, 0.13, 0.08);
// Judy's patches: a dark ear, a ginger ear with a dark tip, a dark stripe down to the nose and two ginger spots by the mouth.
const JUDY = {
  dark: "M-.97 -.3C-.97 -.6,-.93 -.8,-.9 -.92C-.87 -1.04,-.76 -1.05,-.67 -.97L-.38 -.7L-.17 -.75C-.13 -.55,-.28 -.42,-.5 -.4C-.7 -.4,-.85 -.36,-.97 -.3ZM.58 -.89L.67 -.97C.76 -1.05,.87 -1.04,.9 -.92L.93 -.74C.82 -.82,.7 -.87,.58 -.89Z",
  warm: "M.16 -.77L.38 -.7L.67 -.97C.76 -1.05,.87 -1.04,.9 -.92C.93 -.75,.95 -.55,.97 -.36C.8 -.5,.42 -.48,.16 -.77Z" + dot(-0.9, 0.1, 0.09, 0.2),
  nose: "M-.03 -.24C.03 -.32,.12 -.2,.14 -.05L.2 .22C.2 .34,.1 .39,0 .39C-.11 .39,-.16 .31,-.13 .22C-.07 .1,-.1 -.12,-.03 -.24Z",
  spots: dot(0.36, 0.31, 0.13, 0.1) + dot(-0.22, 0.47, 0.1, 0.08),
};
// Sunglasses for the costumes, drawn over the eyes.
const twice = t => t + "Z" + t.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => -a + " " + b) + "Z";
const SLIM = twice("M-.8 -.1L-.16 -.06C-.16 .28,-.32 .34,-.5 .33C-.7 .31,-.8 .18,-.8 -.1"), AVIATOR = twice("M-.82 -.02L-.14 0C-.12 .27,-.3 .45,-.5 .44C-.7 .43,-.84 .24,-.82 -.02"), BRIDGE = "M-.2 .09L.2 .09M-.78 .05L-1 -.02M.78 .05L1 -.02";
// How each cat is built. "wide" and "high" stretch the body, "ears" puts pale fur inside the ears instead of pink.
const BUILDS = {
  Max: { head: MANE, plain: PLAIN_NICK, coat: TABBY, stripes: true, ears: true },
  Zurna: { head: SLEEK, plain: SLEEK, coat: SHEEN, wide: 0.8, high: 0.86, collar: true },
  Judy: { head: MANE_WHOLE, plain: PLAIN, coat: "", patches: JUDY },
  Nero: { head: PLAIN, plain: PLAIN, coat: SHEEN, wide: 0.93, high: 0.95 },
  Keanu: { head: ROUND, plain: ROUND, coat: "", wide: 1.1, high: 1.04 },
};
const poseFor = ({ head: outline, plain: simpleOutline, coat, stripes: striped, ears, wide = 1, high = 1, collar: tagged, patches }) => (x, y, r, look, { body = "", rest = "", inner = "", mark = "", prop = "", tail = "", tip = "", front = false, stripes = "", cream = "", accent = "", blue = "", white = "", black = "", silver = "", glasses = false, band = false, neck = true, slimX = 0, slimY = false, fx = "", hull = "", wear = [], seams = "", shades = "", gear = [], strings = "", paws = "" }) => {
  const turn = look ? t => t : flip, head = turn(outline), plain = turn(simpleOutline), on = t => t && put(t, x, y, r), d = t => t && toPath(t);
  // Sitting poses change in width, lying poses in height. The tail moves along so it stays attached.
  const fit = t => slimX ? warp(t, (a, b) => [slimX + (a - slimX) * wide, b]) : slimY ? warp(t, (a, b) => [a, 76 - (76 - b) * high]) : t;
  body = fit(body); cream = fit(cream); if (slimX) { tail = fit(tail); tip = fit(tip); }
  const collar = tagged && neck ? on(COLLAR) : "";
  const [lines = "", rim = "", iris = "", pupil = "", light = "", simple = ""] = FACES[look] ?? [], face = look ? on(lines + MOUTH + (glasses ? GLASSES : "")) : "", hair = look ? on(WHISKERS) : "", nose = look ? on(dot(0, 0.33, 0.09, 0.06)) : "";
  return {
    front, mark: d(mark), accent: d(accent), prop: d(prop), blue: d(blue), white: d(white), black: d(black), silver: d(silver), collar: d(collar), buckle: d(collar && look && on(BUCKLE)), nose: d(nose), patchDark: patches && d(put(turn(patches.dark), x, y, r) + (look ? on(patches.nose) : "")), patchWarm: patches && d(put(turn(patches.warm), x, y, r) + (look ? on(patches.spots) : "")), band: d(band && on(BAND)), tail: d(tail), tip: d(tip), fur: d(body + on(head)), cream: d(cream + (look ? on(dot(0, 0.44, 0.33, 0.24) + (ears ? INNER : "")) : "")), marks: d((striped ? stripes : "") + on(coat)), pink: look && d(on(BLUSH + (ears ? "" : INNER))),
    line: d(body + on(head) + rest + inner + hair + (band ? on(BAND) : "")), face: d(face), rim: d(on(rim)), iris: d(on(iris)), pupil: d(on(pupil)), light: d(on(light)),
    // Lock screen: things behind the cat, the solid body, lines inside it, and whiskers that stick out.
    outer: d(rest + mark), shape: d(body + on(plain)), inside: d(inner + face + (band ? on(BAND) : "")), tips: look && d(on(TIPS)),
    lockDots: d(on(simple) + nose),
    // Costume parts: effects behind the cat, clothes under the head, glasses, and things it holds.
    fx: d(fx), hull: d(hull), wear: wear.map(([color, t]) => [color, d(fit(t))]), seams: d(seams && fit(seams)), top: wear.length ? d(on(head)) : "", shades: shades && d(on(shades)), bridge: shades && d(on(BRIDGE)), gear: gear.map(([color, t]) => [color, d(t)]), strings: d(strings), paws: d(paws),
  };
};
const CURL = { slimY: true, body: "M49 42C59 28,92 30,93 57C94 71,85 76,70 76L27 76C17 76,14 70,18 65", tail: "M89 63C84 74,66 65,49 71", tip: "M57 69.5C54 69.5,51 70,49 71", front: true, stripes: "M61 37L64 47M71 34L73 45M81 37L80 47M88 47L84 53" };
const BOX = "M14 46L86 46L80 76L20 76Z", BOWL = "M69 65L97 65L93 76L73 76Z", PANE = "M12 67L12 5L88 5L88 67Z";
const SIDES = "M31 57L36 59M30.5 64L35.5 65.5M64 57L59 59M65 64L60 65.5", BIB = "M38 50C36 60,42 66,47 66C52 66,58 60,56 50Z", CHEST = "M41 53L44 57L47 53.5L50 57L53 53";
// The car, from the side and from the front. White with a black roof.
const CAR = "M3 64L2.5 54C2.5 48,6 45.5,12 44L26 41L94 41C96.5 45,97.5 49,97.5 54L97 64Z", ROOF = "M26 41L40 11C42 7,46 5,51 5L79 5C85 5,88 7,90 12L95 41Z", GLASS_F = "M33 40L45 14C46 12,47 11,50 11L72 11L72 40Z", GLASS_R = "M76 40L76 11L81 11C84 11,85.5 12,86.5 15L91 40Z";
const TYRES = dot(23, 66, 9) + dot(78, 66, 9), RIMS = dot(23, 66, 5.8) + dot(78, 66, 5.8), LIGHT = "M4 50C8 47.5,13 47,18 47.5L14 51.5L4 53.5Z", TAIL = "M92.5 44L96 44.5L97.3 53L93 51Z", GRILLE = "M2.8 57L10 57L12 63.5L3 63.5Z";
const FRONT = "M8 46L74 46C78 48,80 52,80 57L80 68L2 68L2 57C2 52,4 48,8 46Z", CAB = "M11 46L20 9C21 5,24 3,29 3L53 3C58 3,61 5,62 9L71 46Z", SCREEN = "M17 45L24.5 11C25 9,26 8,28 8L54 8C56 8,57 9,57.5 11L65 45Z";
const LAMPS = "M5 50L21 54L20 58L5 56ZM77 50L61 54L62 58L77 56Z", PLATE = "M33 60L49 60L49 64.5L33 64.5Z", MOUTHS = "M23 58L59 58L66 67L16 67Z", FEET = "M8 68L8 76L20 76L20 68ZM62 68L62 76L74 76L74 68Z", MIRRORS = dot(5, 42, 4, 3) + dot(77, 42, 4, 3), SIGNAL = "M85 5L99 5L99 42L85 42Z";
const APPLE_PAW = "M50 59.5C47 57,42.5 58.5,42.5 63C42.5 67,45.5 70.5,47.8 70.5C49 70.5,49.2 70,50 70C50.8 70,51 70.5,52.2 70.5C54.5 70.5,57.5 67,57.5 63C57.5 58.5,53 57,50 59.5ZM50.3 56.5C50.3 53,52 50.8,54.8 50.6C55 53.8,53.2 56.3,50.3 56.5Z" + dot(43.4, 55.6, 1.7, 2.1) + dot(47.2, 53, 1.7, 2.1) + dot(57.4, 55.6, 1.7, 2.1);
const LID = "M28 47L72 47L72 73L28 73Z", BASE = "M20 73L80 73L77 77L23 77Z", CUP = "M85 62L95 62L94 76L86 76Z", GLASS = "M73 45L93 45L90 76L76 76Z";
const SITTING = "M34 45C26 56,26 76,36 76L60 76C70 76,69 55,60 45", SIT_TAIL = "M66 72C84 76,91 64,83 57", SIT_TIP = "M87 64C87 61,85.5 59,83 57";
const posesFor = pose => ({
  drive: pose(58, 27, 13.5, "open", { neck: false, white: CAR, black: ROOF + TYRES + GRILLE, prop: GLASS_F + GLASS_R, silver: RIMS + LIGHT, accent: TAIL, rest: CAR + ROOF + GLASS_F + GLASS_R + TYRES + RIMS + LIGHT + TAIL + "M74 41L74 60M62 47L69 47M23 62L23 70M19 66L27 66M78 62L78 70M74 66L82 66M36 78.5L50 78.5M56 78.5L64 78.5" }),
  traffic: pose(41, 30, 16, "bored", { neck: false, white: FRONT, black: CAB + MIRRORS + MOUTHS + FEET + SIGNAL, prop: SCREEN, silver: LAMPS + PLATE, accent: dot(92, 12.5, 3.8), rest: FRONT + CAB + SCREEN + MIRRORS + LAMPS + PLATE + MOUTHS + FEET + SIGNAL + "M27 53L55 53M92 42L92 76" + dot(92, 12.5, 3.8) + dot(92, 23.5, 3.8) + dot(92, 34.5, 3.8) }),
  laptop: pose(50, 26, 20, "open", { neck: false, body: "M36 38C31 40,28 43,27 47L73 47C72 43,69 40,64 38", rest: LID + BASE + CUP + "M95 65C100 65,100 72,94.5 72M88 57Q90 54,88 51M92 57Q94 54,92 51", mark: APPLE_PAW, silver: LID + BASE, prop: CUP, glasses: true }),
  water: pose(38, 30, 22, "happy", { slimX: 38, body: "M25 45C17 56,17 76,27 76L51 76C61 76,60 55,51 45", inner: "M33 76L33 67M44 76L44 67", rest: GLASS + "M74 54L92 54M84 66L78 38L46 40", prop: GLASS, blue: "M74 54L92 54L90 76L76 76Z", tail: "M24 72C8 75,4 64,10 57", tip: "M7 63.5C7.5 61,8.5 59,10 57", stripes: put(SIDES, -8.5, 0, 1), cream: put(BIB, -9, 0, 1) }),
  run: pose(28, 33, 18, "open", { body: "M42 27C54 27,70 28,79 35C85 40,85 46,83 50L95 63C98 67,93 72,89 69L71 56C62 58,54 58,47 56L32 71C28 75,22 71,25 66L36 48", rest: "M90 47L99 47M56 67L72 67M64 75L84 75M6 75L16 75", tail: "M80 38C88 36,92 28,97 20", tip: "M93.5 27C95 25,96 22.5,97 20", stripes: "M56 30L58 40M65 31L67 42M74 34.5L74 45", cream: dot(28, 69, 3.5, 2.8) + dot(92, 67, 3.2, 2.8), band: true }),
  sleep: pose(32, 52, 20, "shut", { ...CURL, rest: "M58 15L65 15L58 23L65 23M72 4L77 4L72 10L77 10" }),
  awake: pose(32, 52, 20, "one", CURL),
  stretch: pose(26, 45, 18, "happy", { body: "M43 41C56 46,62 26,77 26C89 26,92 38,91 50L91 71C91 78,80 78,80 71L78 57C66 57,60 76,46 76L11 76C4 76,4 67,11 67L34 67", tail: "M85 31C92 21,83 14,91 6", tip: "M87.5 11C88.5 9,90 7.5,91 6", stripes: "M63 35L66 44M71 29.5L73 40M80 29L80 39M89 43L83 45", cream: dot(11, 71.5, 4.5, 3.4) + dot(85.5, 73, 4, 2.6) }),
  window: pose(50, 35, 18, "", { body: "M36 46C28 54,30 67,35 67L65 67C70 67,72 54,64 46", rest: PANE.replace("Z", "") + "M4 67L96 67M72 20Q75 15,78 20Q81 15,84 20M20 17Q23 12,26 17Q29 12,32 17", prop: PANE, tail: "M57 64C58 75,67 70,70 76", tip: "M65.5 72.5C67.5 73,69 74,70 76", front: true, stripes: "M50 52L50 61M43 54L43 61M57 54L57 60" }),
  hungry: pose(40, 30, 22, "wide", { slimX: 40, body: "M27 45C19 56,19 76,29 76L53 76C63 76,62 55,53 45", inner: put("M35 76L35 67M46 76L46 67" + CHEST.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => a - 7 + " " + b), 0, 0, 1), rest: BOWL, prop: BOWL, tail: "M26 72C9 75,5 64,11 57", tip: "M8 63.5C8.5 61,9.5 59,11 57", stripes: put(SIDES, -6.5, 0, 1), cream: put(BIB, -7, 0, 1) }),
  full: pose(50, 30, 22, "happy", { slimX: 50, body: "M36 46C21 54,18 76,34 76L66 76C82 76,79 54,64 46", inner: "M38 59C43 66,48 63,46.5 56M62 59C57 66,52 63,53.5 56M30 76C30 70,42 70,42 76M58 76C58 70,70 70,70 76", tail: "M73 71C90 75,95 62,87 55", tip: "M91 61.5C90.5 59,89 57,87 55", stripes: "M28 57L33 59M26 64L31 65.5M72 57L67 59M74 64L69 65.5", cream: dot(50, 62, 14, 9.5) + dot(36, 74, 4.5, 2) + dot(64, 74, 4.5, 2) }),
  loaf: pose(36, 42, 21, "happy", { slimY: true, body: "M54 32C74 27,93 40,93 59C93 71,88 76,79 76L26 76C17 76,16 66,22 57", inner: "M30 76C30 69,41 69,42 76", tail: "M90 65C89 75,76 69,66 72", tip: "M73 71C70.5 71,68 71.5,66 72", front: true, stripes: "M64 34L66 44M74 34.5L75 45M84 41L81 50M90 53L84 57", cream: dot(36, 74, 4.6, 2) }),
  box: pose(50, 29, 22, "open", { neck: false, rest: BOX + "M14 46L5 57M86 46L95 57M33 46C33 54,43 54,43 46M57 46C57 54,67 54,67 46M50 71C46 67,44.5 65.5,44.5 63C44.5 60.5,48.5 60,50 63C51.5 60,55.5 60.5,55.5 63C55.5 65.5,54 67,50 71Z", prop: BOX }),
  // Costumes. Any cat can wear them, see COSTUMES.
  suit: pose(47, 30, 22, "open", { slimX: 47, body: SITTING, tail: SIT_TAIL, tip: SIT_TIP, wear: [["ink", SITTING + "Z"], ["white", "M38 46L47 65L56 46Z"], ["ink", "M45 50L49 50L50.4 61L47 65.5L43.6 61Z"]], seams: "M38 47L42 60L47 66L52 60L56 47M47 67L47 75", paws: dot(40, 74, 5, 2.4) + dot(54, 74, 5, 2.4), gear: [["yellow", "M71 44L75.5 42.6L81.5 61L77 62.5Z"], ["wood", "M77 62.5L81.5 61L81 66.5Z"]] }),
  coat: pose(47, 30, 22, "open", { slimX: 47, body: SITTING, fx: "M7 6L7 16M7 22L7 27M15 12L15 18M15 25L15 38M88 8L88 22M88 28L88 33M95 16L95 21M95 28L95 42M80 4L80 9", wear: [["ink", "M34 45C24 55,19 68,16 77L78 77C75 68,70 55,60 45Z"]], seams: "M36 45L43 58L47 50L51 58L58 45M47 53L47 77M31 62L37 60M63 62L57 60", shades: SLIM }),
  neon: pose(47, 30, 22, "open", { slimX: 47, body: SITTING, tail: SIT_TAIL, tip: SIT_TIP, fx: "M76 50L76 14L86 14L86 50M86 26L96 26L96 50M80 20L82 20M80 27L82 27M80 34L82 34M90 33L92 33M90 40L92 40M4 48L4 26L12 26L12 32", wear: [["ink", "M35 46C28 55,28 66,30 71L64 71C66 66,66 55,59 46Z"]], seams: "M47 52L47 71M34 60L42 60M52 60L60 60M34 66L42 66M52 66L60 66", shades: AVIATOR, gear: [["silver", "M33 62C22 60,15 52,13 42C11 40,10 35,14 33.5C18 32,22 34,22 39C23 46,28 50,36 52Z"]], strings: "M13 42L22 39M16.5 50L25 45M23 57.5L30 50.5" }),
  bus: pose(50, 29, 17, "wide", { neck: false, black: "M12 68L12 77L26 77L26 68ZM74 68L74 77L88 77L88 68Z" + dot(3.5, 26, 2.6, 6) + dot(96.5, 26, 2.6, 6), hull: "M8 8C8 4,11 2,15 2L85 2C89 2,92 4,92 8L92 69L8 69Z", prop: "M14 9L86 9L86 45L14 45Z", silver: dot(18, 57, 4.5) + dot(82, 57, 4.5) + "M35 50L65 50L65 64L35 64Z", rest: "M12 69L12 77L26 77L26 69M74 69L74 77L88 77L88 69" + dot(3.5, 26, 2.6, 6) + dot(96.5, 26, 2.6, 6) + "M8 8C8 4,11 2,15 2L85 2C89 2,92 4,92 8L92 69L8 69ZM14 9L86 9L86 45L14 45Z" + dot(18, 57, 4.5) + dot(82, 57, 4.5) + "M35 50L65 50L65 64L35 64ZM48 53L43 53L43 56.4C48.4 55.4,48.4 61.6,43 61" + dot(55, 57, 2.8, 3.1) }),
  guitar: pose(47, 30, 22, "happy", { slimX: 47, body: SITTING, tail: SIT_TAIL, tip: SIT_TIP, fx: "M11 10L5 22L12 22L6 35M92 6L87 16L93 16L88 27", wear: [["teal", "M35 46C28 55,28 66,30 71L41 71L44 50ZM59 46C66 55,66 66,64 71L53 71L50 50Z"]], gear: [["wood", "M42 60L79 38.5L81.5 42L45 65Z"], ["wood", "M78 39L86 31L91 36L81.5 42.5Z"], ["red", "M27 75C17 75,15 63,24 60C30 58,32 62,37 58C43 53.5,52 58,49 65C47 70,41 68,37 72C34 75,31 75,27 75Z"]], strings: "M28 69L80 40.5M31 64L34 70", paws: dot(38, 65, 4.6, 3.6) + dot(64, 50, 4.6, 3.8) }),
  surf: pose(47, 23, 20, "happy", { slimX: 47, body: "M35 37C27 46,27 67,37 67L58 67C68 67,67 46,59 37", tail: "M64 62C82 66,90 53,82 44", tip: "M86 52C86 49,84.5 46.5,82 44", wear: [["ink", "M35 37C27 46,27 67,37 67L58 67C68 67,67 46,59 37Z"], ["teal", "M31 52L64 52L64.5 57L30.6 57Z"]], seams: "M42 67L42 60M53 67L53 60", fx: "M6 52L12 47M10 60L17 57M92 56L97 51", gear: [["yellow", "M4 69C20 62,82 62,97 65C86 74,20 77,4 69Z"], ["blue", "M0 80L0 73C8 69,15 77,24 73.5C33 70,41 77,50 73.5C59 70,67 77,76 73.5C85 70,92 75,100 72L100 80Z"]], strings: "M14 69L88 66.5" }),
  sit: pose(47, 30, 22, "open", { slimX: 47, body: "M34 45C26 56,26 76,36 76L60 76C70 76,69 55,60 45", inner: "M42 76L42 67M53 76L53 67" + CHEST, tail: "M66 72C84 76,91 64,83 57", tip: "M87 64C87 61,85.5 59,83 57", stripes: SIDES, cream: BIB }),
});
// The cat's day: start hour, pose, what it's doing and what it says.
// "up" is for the half hours when it sleeps with one eye open. "off" replaces work on weekends.
const DAY = [
  { h: 0, pose: "sleep", does: "uyuyor", says: ["Şşş. Rüyamda balık var.", "Beş dakika daha.", "Yanına kıvrıldım.", "Uyuyorum. Sen de uyu.", "Zzz. Mırrr. Zzz.", "Yorganın yarısı benim.", "Ayaklarını kıpırdatma.", "Rüyada kuş peşindeyim.", "Sessiz ol, uyuyorum.", "Burası tam kedi sıcağı.", "Patim seğirdi. Rüyadan.", "Sabaha çok var."], up: ["Sen niye ayaktasın?", "Telefonu bırak, yat.", "Gel, biraz uyuyalım.", "Bu saatte mama mı var?", "Hâlâ mı? Saat kaç?", "Ekranı kapat, beklerim.", "Uykun mu kaçtı?", "Koyun değil, kedi say.", "Yarın yorgun olacaksın.", "Işık gözüme geliyor.", "Ne okuyorsun bu saatte?", "Sabah konuşsak?"] },
  { h: 6, pose: "stretch", does: "yeni uyandı", says: ["Önce esne, sonra dünya.", "Günaydın. Çok yoruldum.", "Kalktım. Sayılır.", "Bugün güzel geçecek.", "Sen de bir esne.", "Rüyanda beni gördün mü?", "Perdeyi aç, güneş gelsin.", "Saçın çok komik."] },
  { h: 7, pose: "hungry", does: "kahvaltı bekliyor", says: ["Kalk. Kap boş.", "Alarmın benim. Miyav.", "Kap boş. Ben üzgün.", "Erken kalkan mama verir.", "Kahvaltı yaptın mı?", "Kahven var, mamam yok.", "Kabıma bir bakar mısın?", "Bugün ne yiyoruz?"] },
  { h: 8, pose: "drive", does: "işe gidiyor", says: ["Kemerini tak. Çıktık.", "Sağa sinyal, sola miyav.", "Radyoyu ben seçerim.", "Ehliyetim var. Galiba.", "Anahtarını aldın mı?", "Ocağı kapattın mı?", "Bu şarkıyı açsana.", "Camdan bakmak serbest mi?"], off: { does: "gezmeye çıktı", says: ["Hafta sonu gezmesi!", "Nereye? Fark etmez.", "Camı aç, rüzgâr gelsin.", "Yol uzun, mama bol.", "Bugün plan yok, yol var.", "Mola verelim mi?", "Haritayı ben tutarım.", "Deniz mi, dağ mı?"] } },
  { h: 9, pose: "laptop", does: "laptopta çalışıyor", says: ["Klavye sıcak. Çalışıyorum.", "Toplantım var. Sessiz ol.", "Bu mail bir fare değilmiş.", "Kaydet. Kaydet. Miyav.", "O maili attın mı?", "Şifren neden 'kedi' değil?", "Kaç sekmen açık?", "Kameran kapalı mı?"], off: { does: "film izliyor", says: ["Bugün iş yok, film var.", "Başrol kedi olmalıydı.", "Mısır yok mu? Mama?", "Bir film daha.", "Sonunu söyleme.", "Bu sahnede ağladım.", "Sen ne izliyorsun?", "Altyazı miyavca mı?"] } },
  { h: 10, pose: "window", does: "camda nöbette", says: ["O güvercin bana baktı.", "Kuşlarla toplantım var.", "Mahalle bana emanet.", "Karşı kedi yine orada.", "Bu kuşu tanıyor musun?", "Komşu yine geç kaldı.", "Hava nasıl orada?", "Bir yaprak düştü. Not aldım."] },
  { h: 11, pose: "water", does: "su molasında", says: ["Su içtin mi? Ben içtim.", "Bir bardak da sana.", "Bardağı itmedim bu sefer.", "Su iç, tüyün parlasın.", "Bugün kaç bardak oldu?", "Pipet benim fikrimdi.", "Kahve su sayılmaz.", "Şerefe. Miyav."] },
  { h: 12, pose: "hungry", does: "öğle maması ister", says: ["Öğle arası. Mama arası.", "Ne yiyorsun? Bana da.", "Bir lokma paylaşsak?", "Ellerini yıka, yiyelim.", "Öğlen ne var?", "Ekran başında yeme.", "O tavuk mu? Tavuk mu o?", "Bakma öyle, paylaş."] },
  { h: 13, pose: "full", does: "karnı tok, mutlu", says: ["Karnım doydu. Mutluyum.", "Mırrr. Teşekkürler.", "Şimdi biraz mırlayayım.", "En iyi mama buydu.", "Sen de doydun mu?", "Göbeğe dokunmak yasak.", "Tatlı var mı?", "Kalkamam. Çok doydum."] },
  { h: 14, pose: "loaf", does: "somun ekmek oldu", says: ["Şu an somun ekmeğim.", "Mola ver. Beni sev.", "Nereye kıvrılsam, evim ora.", "Dolabın tepesi benim.", "Patilerim nerede? Sır.", "Omuzlarını indir.", "Bir dakika gözünü kapat.", "Fırından yeni çıktım."] },
  { h: 15, pose: "laptop", does: "laptopta çalışıyor", says: ["Son bir satır daha.", "Kahve bitti. Panik yok.", "Kuyruğum enter'a bastı.", "Az kaldı, dayan.", "Bugün ne bitirdin?", "Yedek aldın mı?", "Bu hata benden değil.", "Molayı hak ettin."], off: { does: "oyun oynuyor", says: ["Fareyi yakaladım!", "Bir el daha.", "Bu oyunda balık yok.", "Kazandım. Ödül mama.", "Sıra sende. Şaka, bende.", "Hile yapmadım. Miyav.", "Seviyen kaç oldu?", "Kolu ver, göstereyim."] } },
  { h: 16, pose: "box", does: "kutuda", says: ["Kargo geldi: ben.", "Kutu benim. İçi de benim.", "Sığıyorsam otururum.", "Beni burada bulamazlar.", "Kutuyu atmadın, değil mi?", "İçinde ne vardı? Bana ne.", "Kiraya vermiyorum.", "Sen de bir kutu bul."] },
  { h: 17, pose: "traffic", does: "trafikte bekliyor", says: ["Yeşil yandı. Hadi!", "Korna yok, miyav var.", "Yürüsek varmıştık.", "Mama soğuyor, ilerle.", "Kaçıncı kırmızı bu?", "Eve ne zaman varırız?", "Sen kullanırken bakma.", "Şerit değiştirme, sabret."], off: { does: "dönüş trafiğinde", says: ["Herkes mi gezmiş?", "Dönüş yolu hep uzun.", "Kırmızı hiç bitmiyor.", "Az kaldı. Dedi biri.", "Yarın da gezer miyiz?", "Uyursam uyandır.", "Fotoğraf çektin mi?", "Ayağımda kum var."] } },
  { h: 18, pose: "run", does: "koşuyor", says: ["Beş tur daha!", "Koş! Neden? Bilmem.", "Nefes al. Mırla. Koş.", "Koridor rekoru benim.", "Sen de gelsene?", "Bugün kaç adım attın?", "Bandım uğurlu.", "Görünmez fareyi gördüm."] },
  { h: 19, pose: "hungry", does: "akşam maması ister", says: ["Akşam yemeği. Hemen.", "Hiç yemedim. Yeminle.", "Kap yarı dolu değil, boş.", "Miyav. Lütfen.", "Bu akşam ne pişiyor?", "Mutfaktan ses geldi.", "Dolap açıldı. Duydum.", "Günün nasıl geçti?"] },
  { h: 20, pose: "full", does: "karnı tok, mırlıyor", says: ["Karnım tok, sırtım pek.", "Mırrr. Teşekkürler.", "Şimdi biraz mırlayayım.", "Eline sağlık.", "Bulaşık sende, tamam mı?", "Çay koyar mısın?", "Biraz hareketsiz kalalım.", "Bugün iyi bir gündü."] },
  { h: 21, pose: "sit", does: "seni izliyor", says: ["Bir bölüm daha. Buradayım.", "Kucağın boş mu?", "Bardağı ittim. Pardon.", "Bugün iyi iş çıkardın.", "Bugün seni ne güldürdü?", "Yarın ne yapıyoruz?", "Battaniyeyi paylaşalım.", "Seni biraz izledim.", "Diş fırçaladın mı?", "Yavaş yavaş yatalım.", "Kime yazıyorsun?", "Sana iyi ki varsın dedim."] },
  { h: 23, pose: "sleep", does: "uyuyor", says: ["Işığı kapat.", "Yatağın ortası benim.", "İyi geceler. Buradayım.", "Yarın yine oynarız.", "Alarm kurdun mu?", "Bugünlük bu kadar.", "Sağa kay biraz.", "Rüyada buluşuruz."], up: ["Işık hâlâ açık mı?", "Hadi, uyku vakti.", "Bir masal anlat.", "Son bir video mu?", "Telefon da uyusun.", "Gözlerin kapanıyor."] },
];
// Small talk, questions it answers itself five minutes later, and stories that take half an hour.
const CHAT = ["Yine mi sen?", "Bu kaçıncı bakışın?", "Saate baktın, bana değil.", "Aklında ben mi varım?", "Kim yazdı? Söyle.", "Bildirim yok. Ben varım.", "Beni özledin mi?", "Şu an ne yapıyorsun?", "Bir gülümse bakayım.", "Beni sevdin mi bugün?", "Kilidi açmadan sev.", "Parmağın çok hızlı.", "Kaç dakikadır buradasın?", "Ben buradayım, sen?", "Bana bir şey mi dedin?", "Sırtını dikleştir.", "Derin bir nefes al.", "Pencereyi biraz arala.", "Birini ara, sevinsin.", "Gözlerini dinlendir.", "Şarjın kaç? Benimki yüz.", "Duvar kâğıdın güzelmiş.", "Tüyüm yakışmış mı?", "Sence ben tatlı mıyım?", "Patimi tutar mısın?", "Kuyruğumu gördün mü?", "Dışarıda ne var?", "Hangi şarkı takıldı diline?", "Bugün kime iyilik ettin?", "En son ne zaman güldün?", "Aklından ne geçti?", "Sır tutabilir misin?", "Bir şey itsem mi?", "Masadaki bardak sağlam mı?", "Çorabının teki bende.", "Şunu ben yapmadım.", "Miyav dedim. Duymadın.", "Bana göz kırptın mı?", "Yavaş göz kırp: seviyorum.", "Kulağımın arkası boşta.", "Tarağım nerede?", "Halı kendi kendine kaydı.", "Perdeye ben çıkmadım.", "Telefonun sıcak mı? Oturayım.", "Cebinde mama var mı?", "Tek başına bana gülme.", "Ekranı parlat, iyi çıkayım.", "Beni kime gösterdin?", "Az önce de baktın.", "Tamam, bir daha bak."];
const DUOS = [["Bil bakalım ne kırdım?", "Bardak. Mavi olan."], ["Sence kaç saat uyudum?", "On altı. Az geldi."], ["Sana bir sır vereyim mi?", "Köpekten korkarım. Biraz."], ["Kapıda kim var, bil?", "Kimse. Yine de baktım."], ["En sevdiğim yer neresi?", "Senin oturacağın yer."], ["Terliğin nerede, bil?", "Ben de bilmem. Miyav."], ["Kaç canım kaldı, tahmin et?", "Dokuz. Dikkatliyim."], ["Bir kediyi ne mutlu eder?", "Açılan bir mama kutusu."], ["Sence neden bakıyorum?", "Hiç. Güzelsin diye."], ["Bugün ne öğrendim?", "Kapılar içeri de açılıyor."], ["Beni mi çağırdın?", "Duydum. Gelmedim."], ["Dünyanın merkezi neresi?", "Güneş vuran halı."], ["Bir şey isteyebilir miyim?", "Unuttum. Mama olabilir."], ["Masada ne vardı, hatırla?", "Artık yerde."], ["Sence hangimiz patron?", "Doğru cevap: miyav."], ["Neden koştum az önce?", "Bilsem durmazdım."]];
const STORIES = {
  hungry: ["Kaba baktım. Boş.", "Sana baktım.", "Tekrar kaba baktım.", "Ayağına dolandım.", "Dolaba yürüdün!", "Su içmişsin. Yazık."],
  drive: ["Çıktık. Hava güzel.", "Bu yol bildiğim yol.", "Sağa dön dedim.", "Sola döndün.", "Manzara fena değil.", "Neyse, vardık sayılır."],
  laptop: ["Yeni bir dosya açtım.", "Çok güzel gidiyor.", "Klavyeden geçtim.", "Dosya artık: şşşşşşjk", "Geri al. Geri al!", "Böyle daha iyi oldu."],
  window: ["Bir kuş kondu.", "Donup kaldım.", "O da dondu.", "Kuyruğum oynadı.", "Gitti.", "Zaten yakın değildik."],
  water: ["Bardağa su koydun.", "Çok güzel duruyor.", "Kenara biraz yakın.", "Patim uzandı.", "Dur, içiyorum sadece.", "Gördün mü? Uslu durdum."],
  full: ["Göbeğimi açtım.", "Bu bir davet mi?", "Sevebilirsin.", "Bir, iki, üç.", "Tamam, yeter.", "Tuzaktı. Mırrr."],
  loaf: ["Güneş halıya geldi.", "Ben de geldim.", "Güneş biraz kaydı.", "Ben de kaydım.", "Güneş gitti.", "Yarın aynı saatte."],
  box: ["Kapı çaldı. Kargo!", "Kutu büyükmüş.", "İçinden bir şey çıktı.", "O kimin umurunda?", "Kutu bende kaldı.", "Güzel alışverişti."],
  traffic: ["Yeşil yandı!", "Öndeki uyuyor.", "Miyavladım.", "Kırmızı oldu.", "Harika.", "Ben yürüyorum."],
  run: ["Hazır. Başla!", "Salon geçildi.", "Halı kaydı!", "Duvar. Merhaba duvar.", "Dönüyorum. Çok hızlı!", "Bitti. Su lütfen."],
  sit: ["Bardak masada.", "Ona bakıyorum.", "Sen bana bakıyorsun.", "Bir santim ittim.", "Hayır mı dedin?", "Tamam. Yarın iterim."],
};
// Put your own lines here. They show up about once an hour during the day.
const OWN = [];
// Your birthday as month and day, so 1015 is October 15. Leave it at 0 and the cat won't bring it up.
const BIRTHDAY = 0;
// Which cat you start with. Anyone can switch in the widget's settings.
const DEFAULT_CAT = "Max";
// Things it says straight to you, plus Fridays, New Year's Eve and Valentine's Day.
const MORNING = ["Günaydın kanka.", "Günaydın canım.", "Naber kanka?", "Uyandın mı canım?"];
const TO_YOU = ["Kanka, mama?", "Gel buraya canım.", "Beni sev kanka.", "Canım, kap boş.", "Su içtin mi canım?", "Yoruldun mu kanka?", "Mola ver canım.", "Bugün çok iyisin kanka.", "Kanka, kime bakıyorsun?", "Kanka dedim, mama değil.", "Canım, bardak düştü.", "Kıskandım kanka. Azıcık.", "Biri seni çok seviyor.", "İyi ki varsın kanka.", "Kanka, lülülülü!", "Kanka, duktur yok mu?"];
const GOODNIGHT = ["İyi geceler canım.", "Uyu artık kanka.", "Rüyanda beni gör canım.", "Üşüme kanka, üstünü ört."];
// The cockroach meme that was everywhere in Turkey in late 2026. Runs every other day.
const MEME = ["Lülülülülü!", "Duktur yok mu duktur?", "Ben ampulüm!", "Işık olmadan nasıl çalışacağız?", "Duktur geldi. Bizim kanka.", "Mama yazdı. İyileştim."];
const FRIDAY = [["Bugün cuma kanka!", "Cuma geldi! Az kaldı.", "Hafta sonuna yaklaştık."], ["Hafta sonuna az kaldı.", "Son birkaç saat, dayan.", "Cuman kutlu olsun canım."], ["Geldik! Hafta sonu!", "Geldik kanka, hafta sonu!", "Bu hafta da bitti. Aferin."]];
const COUNTDOWN = ["Yılın son saati kanka.", "Dileğini düşün.", "Ben mama diledim.", "Bu yıl da çok iyiydin.", "Bugün uyumak yok!", "Patimi tut canım.", "Yarım saat kaldı!", "Tüylerim kabardı.", "Yirmi dakika kanka.", "Çeyrek kaldı!", "On dakika! Hazır mısın?", "Beş dakika kaldı kanka!"];
const DATES = {
  1231: ["Bu akşam yılbaşı kanka!", "Yılın son günü canım.", "Bu yılın en iyisi: sen.", "Yeni yılda da buradayım.", "Dilek tuttun mu kanka?", "Yılbaşı maması var mı?"],
  101: ["Mutlu yıllar kanka!", "Yeni yılın ilk mırrı sana.", "İyi ki varsın canım.", "Yeni yıl, yeni mama.", "Bu yıl çok güzel olacak.", "Yılın ilk sarılması?"],
  214: ["Bugün 14 Şubat canım.", "Sevgilin yoksa ben varım.", "Kalbim ve mamam senin.", "Çiçek aldım. Biraz yedim.", "Bugün kendini de sev.", "Bir öpücük? Patime olur."],
};
if (BIRTHDAY) DATES[BIRTHDAY] = ["İyi ki doğdun kanka!", "Doğum günün kutlu olsun!", "Pastadan bana da ver.", "Mumları üfle, dilek tut.", "Bugünün yıldızı sensin.", "İyi ki varsın canım."];
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const STEP = 300000;
const hash = (a, b) => { let h = Math.imul(a ^ 0x9e3779b9, 16777619) ^ b; h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return (h ^ h >>> 16) >>> 0; };
// Deals a shuffled list like a deck of cards, so nothing repeats until the deck runs out.
const deal = (list, n, seed) => { const order = list.map((_, i) => i); for (let i = order.length - 1; i > 0; i--) { const j = hash(seed, i) % (i + 1); [order[i], order[j]] = [order[j], order[i]]; } return list[order[n % list.length]]; };
// If a new deck would open with the line that just closed the old one, swap its first two.
const inTurn = (list, n) => {
  const size = list.length, round = Math.floor(n / size) + 7, at = n % size, clash = size > 2 && deal(list, 0, round) === deal(list, size - 1, round - 1);
  return deal(list, clash && at < 2 ? 1 - at : at, round);
};
// Half an hour has six slots. In the daytime they hold a story, a question or small talk. At night it only mumbles.
const sayAt = ({ part, awake, isOff, day, turn, slot, from }) => {
  const list = awake ? part.up : part.says, luck = hash(day, turn) % 5;
  if (part.up) return deal(list, (turn >> 1) * 6 + slot, day * 2 + turn % 2);
  if (!luck && !isOff && STORIES[part.pose]) return STORIES[part.pose][slot];
  if ((luck === 1 || luck === 2) && (slot === 2 || slot === 3)) return inTurn(DUOS, day * 48 + turn)[slot - 2];
  if (slot === 5 && turn % 2 && OWN.length) return inTurn(OWN, day * 24 + (turn >> 1));
  if (slot % 2) return inTurn(CHAT, (day * 48 + turn) * 3 + (slot >> 1));
  return deal(list, Math.abs(turn - from * 2) * 3 + (slot >> 1), day * 24 + part.h);
};
// Costumes by cat. Each one runs for half an hour, a few times a day, and its lines are dealt in turn.
// "at" pins a costume to an hour. To dress up another cat, add its name here and use any pose from posesFor.
const COSTUMES = {
  Keanu: [
    { pose: "suit", does: "takım elbiseli", says: ["Mamama kim dokundu?", "Emekliydim. Kap boşaldı.", "Bir kalem yeter. İterim.", "Kravatım düz mü?", "Bir kap mama için döndüm.", "Köpekle aram iyi, şaşırma.", "Listem kısa: mama ve uyku.", "Bu takıma tüy yapışmış.", "Sessiz girerim. Zilim yok.", "Döndüm. Mama nerede?"] },
    { pose: "coat", does: "siyah paltolu", says: ["Kaşık yok. Mama var mı?", "Kırmızı mama mı, mavi mi?", "Yavaş çekimde kaçtım.", "Dövüş biliyorum. Uykum var.", "Bu ekran gerçek mi sence?", "Tavşanı gördüm. Kovaladım.", "Her yer yeşil yazı. Miyav.", "Seçilmiş kedi benim.", "Gözlükle gece zor oluyor.", "Uyan. Kap yükleniyor."] },
    { pose: "neon", does: "neon şehirde", says: ["Uyan samuray, kap boş.", "Kolum çelik. Kalbim aç.", "Şehir uyumaz. Ben uyurum.", "Neon ışığı kovaladım.", "Aklının içindeyim. Miyav.", "Önce uyku, sonra isyan.", "Grubun solisti benim.", "Kolumun şarjı bitiyor.", "Gözlük gece de takılır.", "Sisteme girdim. Mama var."] },
    { pose: "bus", does: "otobüs kullanıyor", at: 17, says: ["Yavaşlarsak mama biter!", "Ellinin altına düşme!", "Durak yok, miyav var.", "Frene basma, sakın!", "Biletini görebilir miyim?", "Kapı açılmaz. Tutun!", "Bu hat mutfağa gider.", "Önümüz boş mu? Umarım.", "Şoför kedi. Rahat ol.", "İnecek var mı? Yok."] },
    { pose: "guitar", does: "gitar çalıyor", says: ["Kanka, efsane miyav!", "Kulağın hazır mı?", "Zamanda gezdim. Mama aynı.", "Grubun tek üyesi benim.", "Bu solo sana gelsin.", "Telleri tırnakla çalarım.", "Komşular bayıldı. Galiba.", "Tarih ödevim var. Yarın.", "Herkese iyi davran kanka.", "Bir şarkı daha mı?"] },
    { pose: "surf", does: "sörf yapıyor", says: ["Bir dalga daha, sonra mama.", "Su kötü. Dalga iyi.", "Denge kedinin işi.", "Tüyüm ıslandı. Söyleme.", "Büyük dalgayı bekliyorum.", "Kumda pati izim kaldı.", "Balıklar bana el salladı.", "Sahil dev bir kum kabı.", "Dalga geldi. Tutun kanka!", "Güneş, tahta ve ben."] },
  ],
};
// One half hour in the morning, one after lunch, one in the evening, plus the pinned ones. The order changes every day.
const COSTUME_TIMES = [[18, 6], [25, 7], [38, 8]];
const costumeAt = (cat, day, turn) => {
  const all = COSTUMES[cat] ?? [], pinned = all.find(c => c.at === turn >> 1 && hash(day, c.at) % 2 === turn % 2);
  if (pinned) return { costume: pinned, n: day };
  const free = all.filter(c => !c.at), k = COSTUME_TIMES.findIndex(([from, length], i) => turn === from + hash(day, 50 + i) % length);
  return k < 0 || !free.length ? undefined : { costume: free[(day * COSTUME_TIMES.length + k) % free.length], n: Math.floor((day * COSTUME_TIMES.length + k) / free.length) };
};
// Special days and lines for the owner. Returns nothing when the usual line should stay.
const treatAt = ({ h, turn, slot, day, date, week, part, isOff }) => {
  const luck = hash(day, turn) % 5, party = DATES[date], n = day * 48 + turn;
  if (date === 1231 && h === 23) return COUNTDOWN[(turn % 2) * 6 + slot];
  if (party && !h) return party[slot];
  if (part.up) return slot === 5 ? inTurn(GOODNIGHT, n) : undefined;
  if (party) return luck && slot % 2 && !(luck < 3 && slot === 3) ? party[(turn * 3 + (slot >> 1)) % party.length] : undefined;
  if (day % 2 && turn === 20 + hash(day, 3) % 20) return MEME[slot];
  if (!luck && !isOff && STORIES[part.pose]) return;
  if (week === 5 && slot === 1) return FRIDAY[h < 12 ? 0 : h < 17 ? 1 : 2][turn % 3];
  if (slot === 5 && turn % 2 === 0) return inTurn(h < 9 ? MORNING : TO_YOU, n >> 1);
};
// With the half-hour setting on, this picks something else to do at half past. Never the same pose twice in a row.
const between = (h, i, seed) => { const next = DAY[(i + 1) % DAY.length], pool = DAY.filter(p => (h < 19 ? ["window", "loaf", "box", "water", "run"] : ["loaf", "box", "water"]).includes(p.pose) && p.pose !== DAY[i].pose && p.pose !== next.pose); return pool[seed % pool.length]; };
// Each cat gets its own shuffle, so two of them side by side don't talk in unison.
const nowIn = (ms, lively, cat) => {
  const d = new Date(ms), h = d.getHours(), i = DAY.findLastIndex(p => p.h <= h), own = DAY[i], turn = h * 2 + Math.floor(d.getMinutes() / 30), day = Math.floor((ms - d.getTimezoneOffset() * 60000) / 86400000) + Math.max(0, Object.keys(COATS).indexOf(cat)) * 97, week = d.getDay(), date = (d.getMonth() + 1) * 100 + d.getDate();
  const plan = lively && turn % 2 && !own.up ? between(h, i, day + h) : own, part = plan.off && (week === 6 || !week) ? { ...plan, ...plan.off } : plan, list = part.up && turn % 2 ? part.up : part.says;
  const slot = Math.floor(d.getMinutes() / 5) % 6, awake = list === part.up;
  let says = sayAt({ part, awake, isOff: plan.off && part !== plan, day, turn, slot, from: own.h });
  if (turn % 2 === 0 && !slot) {
    if (date === 1231 && h >= 19) says = "Yeni yıl, aynı kap.";
    else if (date === 101 && h < 6) says = "Yılın ilk uykusu benim.";
    else if (week === 1 && h === 6) says = "Pazartesi mi? Geri yat.";
    else if (week === 5 && h === 17) says = "Cuma trafiği. Ama cuma!";
    else if ((week === 6 || !week) && h === 7) says = "Hafta sonu yok. Mama var.";
  }
  const waiting = date === 1231 && h === 23, party = DATES[date] && date !== 1231 && !h, weekend = week === 6 || !week, weekendNext = week === 5 || week === 6;
  says = treatAt({ h, turn, slot, day, date, week, part, isOff: plan.off && part !== plan }) ?? says;
  // It stays up for the countdown and for the first hour of a special day.
  if (waiting || party) return { i, part, says, pose: waiting ? "sit" : "full", does: waiting ? "yeni yılı bekliyor" : "kutluyor", weekend, weekendNext, night: true };
  const dressed = !own.up && !DATES[date] && costumeAt(cat, day, turn);
  if (dressed) { const { costume, n } = dressed; return { i, part, says: inTurn(costume.says, n * 6 + slot), pose: costume.pose, does: costume.does, weekend, weekendNext, night: h < 6 || h >= 21 }; }
  return { i, part, says, pose: list === part.up ? "awake" : part.pose, weekend, weekendNext, does: list === part.up ? "tek gözü açık" : part.does, night: h < 6 || h >= 21 };
};
const both = (light, dark) => ({ light, dark });
// Backgrounds for light mode, dark mode and night.
const CARS = { white: "#FCFCFA", black: "#24252C", silver: "#D3D8DF" };
const SUN = { ground: both("#CFE8DF", "#12302A"), ink: both("#2E1C10", "#FFFFFF"), soft: both("#2E1C10CC", "#FFFFFFB3"), prop: both("#FFF6E3", "#2A584E"), fx: both("#2E9E7B", "#5FE0B0") };
const MOON = { ground: "#1B2140", ink: "#FFFFFF", soft: "#FFFFFFB3", prop: "#33407A", fx: "#5FE0B0" };
// The cats. Colors are [light mode, dark mode and night], "lock" holds the grays for the lock screen.
const COATS = {
  Max: { tail: 11.5, lock: { fur: "#FFFFFF", ink: "#000000", mark: "#6E6E6E" }, colors: { edge: ["#4A2410", "#FFE0C2"], face: ["#35180A", "#2A1206"], eye: ["#E9B23A", "#E9B23A"], fur: ["#F09A50", "#DB8238"], dark: ["#BF5F22", "#A34E18"], cream: ["#FBD3A4", "#F5BF88"], pink: ["#F2837C", "#EC776F"], nose: ["#E9756E", "#E0655E"] } },
  Zurna: { tail: 7.6, lock: { fur: "#5A5A5A", ink: "#FFFFFF", mark: "#8C8C8C" }, colors: { edge: ["#08080B", "#DDDEE8"], face: ["#F2F2F6", "#F2F2F6"], eye: ["#E6E062", "#E6E062"], fur: ["#1C1C21", "#17171C"], dark: ["#3C3C46", "#3A3A44"], cream: ["#2B2B33", "#282830"], pink: ["#7E5A62", "#75535B"], nose: ["#08080B", "#08080B"] } },
  Judy: { tail: 11.5, lock: { fur: "#FFFFFF", ink: "#000000", mark: "#6E6E6E", dark: "#3C3C3C", warm: "#A0A0A0", tail: "#5A5A5A" }, colors: { edge: ["#4B413B", "#8F857D"], face: ["#2E2723", "#2A2320"], eye: ["#B9C255", "#B9C255"], fur: ["#FFFEFB", "#F4F0EA"], dark: ["#2A2626", "#2A2626"], warm: ["#D99A62", "#CE8D55"], cream: ["#FFFFFF", "#FFFFFF"], pink: ["#F3B7B0", "#EBABA4"], nose: ["#171414", "#171414"], tail: ["#3A3331", "#3A3331"], tip: ["#5A4A42", "#5A4A42"] } },
  Nero: { tail: 8.6, lock: { fur: "#444444", ink: "#FFFFFF", mark: "#777777" }, colors: { edge: ["#050507", "#C9D3DA"], face: ["#E8EEF0", "#E8EEF0"], eye: ["#A9DFC2", "#A9DFC2"], fur: ["#17181C", "#131418"], dark: ["#33363D", "#31343B"], cream: ["#222429", "#1F2126"], pink: ["#5C4B52", "#55454C"], nose: ["#050507", "#050507"] } },
  Keanu: { tail: 11, lock: { fur: "#ABABAB", ink: "#000000", mark: "#7A7A7A" }, colors: { edge: ["#33353B", "#E3E6EC"], face: ["#25262B", "#1B1C20"], eye: ["#F0A31E", "#F0A31E"], fur: ["#8A8D96", "#7B7E88"], dark: ["#6D7079", "#5F626B"], cream: ["#9DA0A9", "#8E919B"], pink: ["#B08C93", "#A28088"], nose: ["#4A4C54", "#3E4047"] } },
};
for (const name in COATS) COATS[name].poses = posesFor(poseFor(BUILDS[name]));
// The coats used to be called by color. Old widgets still have those names saved.
const RENAMED = { Turuncu: "Max", Siyah: "Zurna" };
const catOf = ctx => { const pick = settingsOf(ctx).option, name = RENAMED[pick] ?? pick; return COATS[name] ? name : DEFAULT_CAT; }, coatOf = ctx => COATS[catOf(ctx)];
const nameOf = ctx => String(settingsOf(ctx).text ?? "").trim() || catOf(ctx);
const colorsOf = (coat, night) => ({ ...(night ? MOON : SUN), ...Object.fromEntries(Object.entries(coat.colors).map(([k, [light, dark]]) => [k, night ? dark : both(light, dark)])) });
// Costume colors: [home screen, lock screen].
const CLOTH = { ink: ["#23242C", "#3A3A3A"], white: ["#FAFAF7", "#FFFFFF"], silver: ["#CBD2DC", "#E6E6E6"], red: ["#DB443C", "#787878"], yellow: ["#F6C83C", "#E2E2E2"], wood: ["#B67A45", "#9A9A9A"], teal: ["#3BA9A4", "#686868"], blue: ["#7CC4E8", "#C6C6C6"] };
const cat = (now, width, coat, c) => {
  const p = coat.poses[now.pose], height = width * 0.8, u = width / 100, fill = (d, color) => d && Path({ d, fill: color, width, height }), line = (d, color, w) => d && Path({ d, stroke: color, lineWidth: w * u, lineCap: "round", width, height }), box = { width, height, label: "Kedi " + now.does };
  const dress = (parts, k, edge) => parts.flatMap(([color, d]) => [fill(d, CLOTH[color][k]), line(d, edge, 1.8)]);
  // iOS drops color on the lock screen. White comes out solid and black fades, so everything here is an opaque gray.
  if (!c) {
    const { fur, ink, mark, dark, warm, tail: tailGray = fur } = coat.lock, tail = [line(p.tail, ink, coat.tail), line(p.tail, tailGray, coat.tail - 3.4)];
    return ZStack(box, line(p.outer, "white", 2.6), line(p.fx, "white", 2.4), !p.front && tail, fill(p.fur, fur), dress(p.wear, 1, ink), line(p.seams, "#A8A8A8", 1.8), fill(p.top, fur), fill(p.patchWarm, warm), fill(p.patchDark, dark), line(p.shape, ink, 2.2), line(p.marks, mark, 2.2), p.front && tail, line(p.inside, ink, 2.4), fill(p.lockDots, ink), fill(p.collar, "white"), line(p.tips, "white", 2.2), line(p.bridge, ink, 2.2), fill(p.shades, "#1C1C1C"), line(p.shades, ink, 1.6), dress(p.gear, 1, "#FFFFFF"), line(p.strings, "#1C1C1C", 1.8), fill(p.paws, fur), line(p.paws, ink, 1.8));
  }
  const tail = [line(p.tail, c.edge, coat.tail), line(p.tail, c.tail ?? c.fur, coat.tail - 3.8), line(p.tip, c.tip ?? c.cream, coat.tail - 3.8)];
  return ZStack(box, line(p.fx, c.fx, 2.4), fill(p.hull, CLOTH.red[0]), fill(p.white, CARS.white), fill(p.black, CARS.black), fill(p.prop, c.prop), fill(p.silver, CARS.silver), fill(p.accent, "#E2574C"), fill(p.mark, "#565D68"), fill(p.blue, "#7CC4E8"), !p.front && tail, fill(p.fur, c.fur), dress(p.wear, 0, c.edge), line(p.seams, "#7D818E", 1.6), fill(p.top, c.fur), fill(p.cream, c.cream), fill(p.patchWarm, c.warm), fill(p.patchDark, c.dark), line(p.marks, c.dark, 2.4), fill(p.band, "#E2574C"), fill(p.pink, c.pink), fill(p.nose, c.nose), line(p.line, c.edge, 2), fill(p.collar, "#DF3B35"), fill(p.buckle, "#F7B32B"), p.front && tail, line(p.face, c.face, 2), fill(p.rim, "#1E0F08"), fill(p.iris, c.eye), fill(p.pupil, "#1E0F08"), fill(p.light, "#FFFFFF"), line(p.bridge, "#17181D", 2), fill(p.shades, "#17181D"), dress(p.gear, 0, c.edge), line(p.strings, "#3A2A20", 1.4), fill(p.paws, c.fur), line(p.paws, c.edge, 1.8));
};
const time = h => String(h).padStart(2, "0") + ".00";
const rows = (now, n, height, c) => Array.from({ length: n }, (_, k) => { const p = DAY[(now.i + k) % DAY.length], on = !k; return HStack({ height, spacing: 12, maxWidth: "infinity" }, Text(on ? "Şimdi" : time(p.h), { font: 15, weight: on ? "bold" : "regular", color: on ? c.ink : c.soft, monospacedDigit: true, width: 48, frameAlign: "leading", lineLimit: 1 }), Text(on ? now.does : ((now.i + k < DAY.length ? now.weekend : now.weekendNext) && p.off || p).does, { font: 15, weight: on ? "bold" : "regular", color: on ? c.ink : c.soft, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" })); });
widget = {
  layout: 2,
  initialState: {},
  settings: { text: { title: "Name", type: "text", default: "" }, option: { title: "Cat", type: "list", choices: Object.keys(COATS), default: DEFAULT_CAT }, enabled: { title: "New pose every 30 min", type: "toggle", default: false } },
  refreshMinutes: 60,
  // Widgets don't get much memory, so only prepare 2 hours ahead on the home screen and 3 on the lock screen.
  timeline(ctx) { const first = Math.floor(ctx.now / STEP) + 1, length = ["small", "medium", "large", "extraLarge", "extraWide"].includes(ctx.family) ? 24 : 36; return Array.from({ length }, (_, i) => ({ at: (first + i) * STEP, state: {} })); },
  render(ctx) {
    const f = ctx.family, now = nowIn(ctx.now, settingsOf(ctx).enabled, catOf(ctx)), coat = coatOf(ctx), c = colorsOf(coat, now.night), name = nameOf(ctx), root = { maxWidth: "infinity", maxHeight: "infinity", padding: 4, spacing: 0, containerBackground: { linear: [c.ground, c.ground] }, tint: c.ink, color: c.ink, design: "rounded", lineGap: 2 };
    const who = Text(name, { font: 15, color: c.soft, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" }), says = (font, height, lines, minScale = 1) => Text(now.says, { font, ...(minScale < 1 && { minScale }), weight: "bold", lineLimit: lines, height, maxWidth: "infinity", frameAlign: "topLeading" });
    if (f === "small") return VStack({ ...root, align: "leading" }, says(13, 36, 2, 0.8), Spacer({ minLength: 0 }), HStack({ maxWidth: "infinity" }, cat(now, 96, coat, c)));
    const hero = HStack({ spacing: 16, align: "center", maxWidth: "infinity" }, cat(now, 130, coat, c), VStack({ align: "leading", spacing: 4, maxWidth: "infinity" }, who, says(20, 78, 3)));
    if (f === "medium") return VStack({ ...root, align: "leading" }, hero);
    if (f === "extraWide") return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 12, maxWidth: "infinity", maxHeight: "infinity" }, cat(now, 236, coat, c), who, says(28, 74, 2)), VStack({ align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity" }, rows(now, 8, 39, c)));
    if (f === "large") return VStack({ ...root, align: "leading" }, hero, Spacer({ minLength: 0 }), rows(now, 5, 36, c));
    return VStack({ ...root, align: "leading" }, HStack({ maxWidth: "infinity" }, cat(now, 200, coat, c)), Spacer({ minLength: 0 }), who, says(28, 74, 2), Spacer({ minLength: 0 }), rows(now, 6, 36, c));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => cat(nowIn(ctx.now, settingsOf(ctx).enabled, catOf(ctx)), 50, coatOf(ctx)),
    rectangular: ctx => { const now = nowIn(ctx.now, settingsOf(ctx).enabled, catOf(ctx)); return HStack({ spacing: 6, maxWidth: "infinity" }, cat(now, 60, coatOf(ctx)), Text(now.says, { font: 13, weight: "semibold", lineLimit: 3, minScale: 0.8, maxWidth: "infinity", frameAlign: "leading" })); },
    inline: ctx => { const name = nameOf(ctx); return Text((name.length > 6 ? catOf(ctx) : name) + " " + nowIn(ctx.now, settingsOf(ctx).enabled, catOf(ctx)).does, { lineLimit: 1 }); },
  },
};
