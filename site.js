/* =====================================================================
   CITIES OF THE WORLD: one script for the home page and the gallery.
   All your Figma numbers live in the ITEMS list below.
   ===================================================================== */

/* Figma shows a positive rotation as counter-clockwise, CSS as clockwise.
   If your tilted boxes lean the wrong way, change this to false. */
const FIGMA_POSITIVE_IS_COUNTERCLOCKWISE = true;

/* Your item positions reach x = 1561, so these frames are wider than 1440.
   Set them to the exact width of your Figma frames. */
const GALLERY_W = 1600;   // gallery frame width
const POP_W = 1600;       // item detail frame width
const POP_H = 1024;       // item detail frame height
const PAD = 250;          // empty space on the left and right of the gallery (you can drag into it)

/* Images are shown at their real file size divided by this number.
   1 = exact size. 1.15 = about 13% smaller. Raise it for smaller items, lower it (min 1) for bigger. */
const EXPORT_SCALE = 1;

/* White labels and fingers follow the photo: they move up by however much the photo shrank,
   plus these extra pixels (more negative = higher). */
const TAG_DY = 0;
const DITO_DY = 0;

/* ---------------------------------------------------------------------
   ITEMS
   g  = gallery: image, file, x, y
   tag = white label: x, y (null = automatic, under the photo), rot, tw/th = text box
   dito = clickable finger
   d  = detail: image, facts box, record (x,y null = automatic), white box, music
   --------------------------------------------------------------------- */
const ITEMS = [
  {
    name: "Saints Reading the News",
    place: "San Lorenzo, Naples, Italy · 2022",
    made: "Paste-up & stencil",
    g: { img: "napoli.png", x: 799, y: 271 },
    tag: { x: 840, y: 990, w: 260, h: 71, rot: 0, tw: 238, th: 48 },
    dito: { img: "dito1.png", x: 1347, y: 777 },
    d: {
      img: "napoli.png", ix: 261, iy: 97,
      fx: 1080, fy: 149, fw: 464, fh: 340,
      facts: [
        ["Bishop's robes", "San Gennaro is Naples' patron saint. His dried blood is said to liquefy in a ceremony held three times a year."],
        ["Right figure", "The clothes suggest Caravaggio, who fled to Naples in 1606 and painted some of his most famous works there."],
        ["Soccer ball", "\"Super Santos\" is the classic rubber ball Italian kids play with on the street."],
        ["Newspapers", "One is Il Sole 24 Ore, Italy's financial daily. The other is the New York Times."]
      ],
      record: "tarantella.png", rx: 1074, ry: 661,
      bx: 1241, by: 670, bw: 303, bh: 89, tw: 275, th: 64,
      mtitle: "Tarantella napoletana",
      mtext: "A fast folk dance from southern Italy. Tradition says it began as a cure for a spider's bite.",
      music: "tarantellanapoletana.mp3"
    }
  },
  {
    name: "Umbrella Alley",
    place: "Russian Hill, San Francisco, USA · 2022",
    made: "Spray & mural",
    g: { img: "sanfrancisco2.png", x: 134, y: 1115 },
    tag: { x: 754.46, y: 1880.52, w: 260, h: 71, rot: 21.42, tw: 250, th: 48 },
    dito: { img: "dito2.png", x: 192.85, y: 1755.9 },
    d: {
      img: "sanfrancisco.png", ix: 113, iy: 66,
      fx: 1080, fy: 100, fw: 467, fh: 265,
      facts: [
        ["The sign", "The yellow sign asks visitors for a $5 contribution that helps pay local artists to paint more murals."],
        ["Blue umbrella", "It's painted right over a real door, so the building and artwork work as one piece."],
        ["Sidewalk", "The painted pavement carries the colors down and pulls people into the artwork."]
      ],
      record: "rock.png", rx: null, ry: null,
      bx: 1221, by: 740, bw: 329, bh: 89, tw: 309, th: 64,
      mtitle: "Psychedelic rock",
      mtext: "The sound of 1960s San Francisco, where bands like the Grateful Dead and Jefferson Airplane filled the Haight-Ashbury neighborhood.",
      music: "sanfranciscomusic.mp3"
    }
  },
  {
    name: "Sea on a Meter Box",
    place: "Sperlonga, Italy · 2022",
    made: "Painted by hand",
    g: { img: "sperlonga2.png", x: 852.32, y: 2016 },
    tag: { x: 1131.3, y: 2927.21, w: 260, h: 71, rot: -14.72, tw: 186, th: 48 },
    dito: { img: "dito3.png", x: 802, y: 2624.42 },
    d: {
      img: "sperlonga.png", ix: 358, iy: 13,
      fx: 1080, fy: 95, fw: 448, fh: 252,
      facts: [
        ["Whitewashed town", "Sperlonga's name comes from the Latin speluncae, meaning caves, after the natural grottoes on this coast."],
        ["Nearby villa", "Emperor Tiberius had a villa in a sea grotto here. A rockfall during a banquet in AD 26 nearly killed him."],
        ["The boxes", "Utility doors are usually ignored. Here someone turned them into tiny seaside paintings."]
      ],
      record: "saltarellorecord.png", rx: 1080, ry: 731,
      bx: 1225, by: 745, bw: 303, bh: 89, tw: 288, th: 48,
      mtitle: "Saltarello",
      mtext: "A lively Italian folk dance from the Middle Ages. Its name comes from saltare, \"to jump.\"",
      music: "saltarello.mp3"
    }
  },
  {
    name: "Taormina Wall Mural",
    place: "Taormina, Italy · 2023",
    made: "Painted by hand",
    g: { img: "taormina.png", x: 267, y: 3062 },
    tag: { x: 267, y: 3828, w: 260, h: 71, rot: 0, tw: 238, th: 48 },
    dito: { img: "dito4.png", x: 722, y: 3307 },
    d: {
      img: "taormina.png", ix: 384, iy: 103,
      fx: 1080, fy: 103, fw: 461, fh: 397,
      facts: [
        ["Hanging figure", "It looks like a Sicilian puppet. The Opera dei Pupi puppet theater tells knight stories and is UNESCO-recognized."],
        ["Warrior and shield", "Knights like this appear in puppet shows and on painted Sicilian carts, usually from the legends of Charlemagne's paladins."],
        ["Pennant and half-woman figure", "A female centaur crowns the fountain in Taormina's main square and is a symbol of the town."],
        ["Sun face", "Smiling suns are a classic motif in Sicilian folk painting."]
      ],
      record: "marranzano.png", rx: 1080, ry: 751,
      bx: 1228, by: 760, bw: 313, bh: 89, tw: 290, th: 71,
      mtitle: "Marranzano",
      mtext: "The Sicilian jaw harp: a small metal instrument held between the teeth and plucked to make a twangy, buzzing sound.",
      music: "tarantellasiciliana.mp3"
    }
  },
  {
    name: "Sardines and Sunflowers",
    place: "Taormina, Italy · 2023",
    made: "Painted by hand",
    g: { img: "sardine2.png", x: 746.4, y: 3899 },
    tag: { x: 731, y: 4530.1, w: 260, h: 71, rot: -23.25, tw: 241, th: 48 },
    dito: { img: "dito5.png", x: 1357.3, y: 4309.22 },
    d: {
      img: "sardine.png", ix: 313, iy: 141,
      fx: 1080, fy: 167, fw: 438, fh: 285,
      facts: [
        ["Sardines", "They're the star of pasta con le sarde, a classic Sicilian dish with wild fennel, pine nuts, and raisins."],
        ["Border pattern", "The repeating flowers and arches echo decorative styles seen on Sicilian carts and ceramics."],
        ["Handwriting", "Visitors have added their own messages, so the wall keeps changing."]
      ],
      record: "taormina2record.png", rx: null, ry: null,
      bx: 1215, by: 687, bw: 303, bh: 89, tw: 255, th: 71,
      mtitle: "Sicilian tarantella",
      mtext: "A quick, swinging dance tune from Sicily, often played on the mandolin at festivals and family gatherings.",
      music: "tarantellasiciliana2.mp3"
    }
  },
  {
    name: "Red Door, Tiled Panel",
    place: "Valletta, Malta · 2023",
    made: "Tile & other crafts",
    g: { img: "malta2.png", x: 210.69, y: 4873 },
    tag: { x: 789.04, y: 5544.89, w: 260, h: 71, rot: 15.76, tw: 194, th: 48 },
    dito: { img: "dito6.png", x: 172, y: 5332.11 },
    d: {
      img: "malta.png", ix: 299, iy: 134,
      fx: 1080, fy: 116, fw: 438, fh: 276,
      facts: [
        ["Valletta", "The city was built by the Knights of St John after the Great Siege of 1565. It is a UNESCO World Heritage site."],
        ["Tile panel", "Decorative tile panels on house fronts are a familiar sight in Malta, often showing saints or the house name. This one shows a vase under an arch."],
        ["Malta's mix", "Maltese is a Semitic language written in Latin letters, a reminder of the island's blend of influences."]
      ],
      record: "maltarecord.png", rx: null, ry: null,
      bx: 1215, by: 700, bw: 303, bh: 89, tw: 285, th: 64,
      mtitle: "Għana",
      mtext: "Traditional Maltese folk singing, often improvised and accompanied by guitar. It's pronounced \"AH-na.\"",
      music: "maltamusic.mp3"
    }
  },
  {
    name: "We ♥ NYC Raccoon",
    place: "Flatiron, New York, USA · 2023",
    made: "Paste-up & stencil",
    g: { img: "newyork.png", x: 864, y: 5823 },
    tag: { x: 876, y: 6616, w: 260, h: 71, rot: 0, tw: 193, th: 48 },
    dito: { img: "dito7.png", x: 1389, y: 6310 },
    d: {
      img: "newyork.png", ix: 311, iy: 81,
      fx: 1080, fy: 111, fw: 468, fh: 299,
      facts: [
        ["The heart", "The \"I ♥ NY\" logo was designed by Milton Glaser in 1976. This stencil plays on it."],
        ["Flatiron", "The nearby Flatiron Building opened in 1902 and was one of New York's first skyscrapers."],
        ["Stencil", "Stencils let artists make the same image quickly, which suits sidewalks and short street visits."]
      ],
      record: "jazz.png", rx: 1080, ry: 749,
      bx: 1245, by: 763, bw: 303, bh: 89, tw: 201, th: 48,
      mtitle: "Jazz boom-bap",
      mtext: "New York hip-hop built from jazz samples and punchy drums.",
      music: "newyorkmusic.mp3"
    }
  },
  {
    name: "Rolled Paper Squares",
    place: "Garching, Munich, Germany · 2023",
    made: "Tile & other crafts",
    g: { img: "munich2.png", x: 235, y: 6886 },
    tag: { x: 926.24, y: 7423.99, w: 260, h: 71, rot: 18.38, tw: 219, th: 48 },
    dito: { img: "dito8.png", x: 275.04, y: 6901.64 },
    d: {
      img: "munich.png", ix: 228, iy: 184,
      fx: 1080, fy: 184, fw: 481, fh: 308,
      facts: [
        ["The technique", "Rolling paper into coils is called quilling. It dates back centuries and was practiced by Renaissance monks and nuns."],
        ["Two panels", "One uses circles and the other squares, with the same material in two geometries."],
        ["Garching", "The town just outside Munich is known for its university science campus, so it's a surprising place for handmade art."]
      ],
      record: "munichrecord.png", rx: null, ry: null,
      bx: 1258, by: 572, bw: 303, bh: 89, tw: 253, th: 64,
      mtitle: "Blasmusik",
      mtext: "Bavarian brass band music, played with trumpets, clarinets, and tuba at village festivals and beer tents.",
      music: "munichmusic.mp3"
    }
  },
  {
    name: "Casa Paco Shutters",
    place: "Palacio, Madrid, Spain · 2023",
    made: "Spray & mural",
    g: { img: "madrid2.png", x: 686.74, y: 7782 },
    tag: { x: 915.46, y: 8577.9, w: 260, h: 71, rot: -21.93, tw: 192, th: 48 },
    dito: { img: "dito9.png", x: 584, y: 8362.78 },
    d: {
      img: "madrid.png", ix: 341, iy: 106,
      fx: 1080, fy: 106, fw: 447, fh: 217,
      facts: [
        ["Roll-down shutters", "Shops close them at night, so a shopfront becomes a canvas."],
        ["The faces", "The green face has a classical-sculpture look. Check the signature in the corner to see who painted it."],
        ["The tavern front", "Hand-lettered signs and painted wood are typical of Madrid's old tabernas."]
      ],
      record: "spainrecord.png", rx: null, ry: null,
      bx: 1224, by: 734, bw: 303, bh: 89, tw: 285, th: 69,
      mtitle: "Chotis",
      mtext: "Madrid's traditional couple dance, adapted from the German schottische and danced at the San Isidro festival each May.",
      music: "madridmusic.mp3"
    }
  },
  {
    name: "Dancheong Creatures",
    place: "Gyeongbokgung Palace, Seoul, South Korea · 2025",
    made: "Painted by hand",
    g: { img: "seoul.png", x: 338, y: 8828 },
    tag: { x: 338, y: 9655, w: 339, h: 71, rot: 0, tw: 322, th: 48 },
    dito: { img: "dito10.png", x: 771, y: 9145 },
    d: {
      img: "seoul.png", ix: 291, iy: 23,
      fx: 1080, fy: 104, fw: 458, fh: 368,
      facts: [
        ["Dancheong", "The word means \"red and blue.\" The painting traditionally uses five colors: blue, red, yellow, white, and black."],
        ["Purpose", "Beyond looking beautiful, the paint protects the wood and shows the importance of a building."],
        ["The palace", "Gyeongbokgung was built in 1395 and was the main palace of the Joseon dynasty. It was rebuilt in 1867 after being destroyed in the 1590s."],
        ["The creature", "The horse-like animal with flames may be a girin, the Korean version of the qilin, a gentle mythical beast."]
      ],
      record: "korearecord.png", rx: null, ry: null,
      bx: 1221, by: 725, bw: 317, bh: 89, tw: 294, th: 73,
      mtitle: "Gayageum",
      mtext: "A Korean zither with twelve silk strings, plucked by hand. It's one of Korea's oldest instruments, dating back about 1,500 years.",
      music: "koreaaudio.mp3"
    }
  }
];

/* ===================================================================== */

const page = document.body.dataset.page;
const root = document.documentElement;

/* ---------- HOME ---------- */
if (page === "home") {
  const hstage = document.getElementById("hstage");
  const fit = () => {
    const sc = Math.min(innerWidth / 1440, innerHeight / 1024);
    const ox = (innerWidth - 1440 * sc) / 2;
    const oy = (innerHeight - 1024 * sc) / 2;
    hstage.style.transform = `translate(${ox}px, ${oy}px) scale(${sc})`;
  };
  fit();
  addEventListener("resize", fit);
}

/* ---------- GALLERY ---------- */
if (page === "gallery") {
  const stage = document.getElementById("stage");
  const side = document.getElementById("side");
  const ov = document.getElementById("ov");
  const pop = document.getElementById("pop");
  const pageEl = document.querySelector(".page");
  stage.style.width = GALLERY_W + "px";
  pop.style.width = POP_W + "px";
  pop.style.height = POP_H + "px";

  const el = (tag, cls, css) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (css) Object.assign(e.style, css);
    return e;
  };
  const px = (n) => n + "px";
  const sc = () => root.clientWidth / GALLERY_W;   // page scale (ignores the scrollbar width)
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";   // always start at the top

  /* Loads an image, shows it at (file size / EXPORT_SCALE), tries the fallback names
     in order, and shows a pink dashed box with the file name if nothing is found. */
  function makeImg(srcs, alt, onready) {
    const list = [].concat(srcs);
    const img = new Image();
    let k = 0;
    img.alt = alt || "";
    img.draggable = false;
    img.addEventListener("load", () => {
      img.style.width = (img.naturalWidth / EXPORT_SCALE) + "px";
      img.style.height = "auto";
      if (onready) onready(img);
    });
    img.addEventListener("error", () => {
      console.warn("Image file not found: " + list[k]);
      k++;
      if (k < list.length) { img.src = list[k]; return; }
      img.alt = "Missing file: " + list[0];
      img.classList.add("missing");
      if (onready) onready(img);
    });
    img.src = list[0];
    return img;
  }

  /* place a box whose Figma x/y is the TOP-LEFT of its rotated bounding box */
  function placeRotated(node, bx, by, w, h, deg) {
    const r = Math.abs(deg) * Math.PI / 180;
    const bw = w * Math.cos(r) + h * Math.sin(r);
    const bh = w * Math.sin(r) + h * Math.cos(r);
    const cx = bx + bw / 2, cy = by + bh / 2;
    node.style.left = px(cx - w / 2);
    node.style.top = px(cy - h / 2);
    node.style.width = px(w);
    node.style.height = px(h);
    const css = FIGMA_POSITIVE_IS_COUNTERCLOCKWISE ? -deg : deg;
    node.style.transform = `rotate(${css}deg)`;
  }

  function layout() {
    const s = sc();
    root.style.setProperty("--s", s);
    pageEl.style.width = px((GALLERY_W + 2 * PAD) * s);
    stage.style.left = px(PAD * s);
    const so = Math.min(innerWidth / POP_W, innerHeight / POP_H);
    const ox = (innerWidth - POP_W * so) / 2;
    const oy = (innerHeight - POP_H * so) / 2;
    pop.style.transform = `translate(${ox}px, ${oy}px) scale(${so})`;
    updateActive();
  }

  /* ----- drag the items around (mouse only) with a little easing ----- */
  const groups = [];
  let zTop = 5, raf = 0;
  const EASE = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.22;

  function kick() { if (!raf) raf = requestAnimationFrame(step); }
  function step() {
    raf = 0;
    let again = false;
    groups.forEach((g) => {
      const dx = g.tx - g.x, dy = g.ty - g.y;
      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) { g.x += dx * EASE; g.y += dy * EASE; again = true; }
      else { g.x = g.tx; g.y = g.ty; }
      g.el.style.transform = `translate(${g.x}px, ${g.y}px)`;
    });
    if (again) raf = requestAnimationFrame(step);
  }

  function makeDraggable(g) {
    let down = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;
    g.el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false;
      sx = e.clientX; sy = e.clientY; ox = g.tx; oy = g.ty;
    });
    g.el.addEventListener("pointermove", (e) => {
      if (!down) return;
      const s = sc();
      const dx = (e.clientX - sx) / s, dy = (e.clientY - sy) / s;
      if (!moved) {
        if (Math.hypot(dx, dy) * s < 6) return;           // small wiggles are still clicks
        moved = true;
        g.el.setPointerCapture(e.pointerId);
        g.el.classList.add("dragging");
        g.el.style.zIndex = ++zTop;
      }
      g.tx = ox + dx; g.ty = oy + dy;
      kick();
    });
    const end = () => {
      if (!down) return;
      down = false;
      if (moved) {
        g.justDragged = true;
        setTimeout(() => { g.justDragged = false; }, 0);
        g.el.classList.remove("dragging");
      }
    };
    g.el.addEventListener("pointerup", end);
    g.el.addEventListener("pointercancel", end);
  }

  /* drag the empty background to move around the page (up, down, left, right) */
  (function () {
    let pan = false, px0 = 0, py0 = 0;
    pageEl.addEventListener("pointerdown", (e) => {
      if ((e.target !== stage && e.target !== pageEl) || e.pointerType !== "mouse" || e.button !== 0) return;
      pan = true; px0 = e.clientX; py0 = e.clientY;
      pageEl.setPointerCapture(e.pointerId);
      pageEl.classList.add("panning");
    });
    pageEl.addEventListener("pointermove", (e) => {
      if (!pan) return;
      scrollBy(-(e.clientX - px0), -(e.clientY - py0));
      px0 = e.clientX; py0 = e.clientY;
    });
    const stop = () => { pan = false; pageEl.classList.remove("panning"); };
    pageEl.addEventListener("pointerup", stop);
    pageEl.addEventListener("pointercancel", stop);
  })();

  /* ----- build the gallery ----- */
  ITEMS.forEach((it, i) => {
    const n = i + 1;
    const grp = el("div", "grp");
    stage.appendChild(grp);
    const g = { el: grp, x: 0, y: 0, tx: 0, ty: 0, justDragged: false };
    groups.push(g);

    // white label
    const t = it.tag;
    const tag = el("div", "tag");
    const inner = el("div", "tt", { width: px(t.tw), height: px(t.th), display: "flex",
      flexDirection: "column", justifyContent: "center", alignItems: "flex-start", textAlign: "left" });
    const title = el("div", "mono"); title.textContent = it.name;
    const l1 = el("div"); l1.textContent = it.place;
    const l2 = el("div"); l2.textContent = it.made;
    inner.append(title, l1, l2);
    tag.appendChild(inner);

    // photo
    const photo = makeImg(it.g.img, it.name, () => { putTag(); placeDito(); });
    photo.classList.add("abs", "photo");
    photo.style.left = px(it.g.x);
    photo.style.top = px(it.g.y);

    // how many pixels the photo got shorter compared with the Figma size
    const shrink = () => photo.naturalWidth ? photo.naturalHeight * (1 - 1 / EXPORT_SCALE) : 0;

    function putTag() {
      let x = t.x, y = t.y;
      if (x == null || y == null) {                 // no Figma position given: right under the photo
        const w = photo.naturalWidth ? photo.naturalWidth / EXPORT_SCALE : 400;
        const h = photo.naturalWidth ? photo.naturalHeight / EXPORT_SCALE : 400;
        x = it.g.x + (w - t.w) / 2;
        y = it.g.y + h + 20;
      } else {
        y = y - shrink() + TAG_DY;
      }
      placeRotated(tag, x, y, t.w, t.h, t.rot);
    }
    function placeDito() { b.style.top = px(it.dito.y - shrink() + DITO_DY); }
    if (t.x != null && t.y != null) putTag();

    // clickable finger
    const b = el("button", "dito", { left: px(it.dito.x), top: px(it.dito.y) });
    b.setAttribute("aria-label", "See details: " + it.name);
    b.appendChild(makeImg(it.dito.img, "", null));
    b.addEventListener("click", () => { if (!g.justDragged) openItem(i, b); });

    grp.append(photo, tag, b);
    makeDraggable(g);

    // sidebar
    const sb = el("button");
    sb.textContent = n;
    sb.title = it.name;
    sb.setAttribute("aria-label", "Go to " + it.name);
    sb.addEventListener("click", () => {
      const s = sc();
      scrollTo({ top: Math.max(0, (it.g.y - 120) * s), behavior: "smooth" });
    });
    side.appendChild(sb);
  });

  /* small hint, fades away */
  const hint = el("div", "hint");
  hint.textContent = "Drag the photos to move them. Drag the background to move around.";
  document.body.appendChild(hint);
  setTimeout(() => hint.classList.add("gone"), 7000);

  /* highlight the sidebar button of the item you are looking at */
  function updateActive() {
    const s = sc();
    const mid = scrollY + innerHeight * 0.45;
    let cur = 0;
    ITEMS.forEach((it, i) => { if (it.g.y * s <= mid) cur = i; });
    [...side.children].forEach((b, i) => b.classList.toggle("on", i === cur));
  }
  addEventListener("scroll", updateActive, { passive: true });

  /* ----- music with fade (tries the next file name if one is missing) ----- */
  let audio = null, fadeT = null;
  function fade(a, to, ms, done) {
    clearInterval(fadeT);
    const from = a.volume, steps = 20; let k = 0;
    fadeT = setInterval(() => {
      k++;
      a.volume = Math.min(1, Math.max(0, from + (to - from) * k / steps));
      if (k >= steps) { clearInterval(fadeT); if (done) done(); }
    }, ms / steps);
  }
  function variants(f) {                 // koreamusic.mp3 <-> koreaaudio.mp3
    const out = [f];
    if (/music/.test(f)) out.push(f.replace("music", "audio"));
    if (/audio/.test(f)) out.push(f.replace("audio", "music"));
    return out;
  }
  function startMusic(file) {
    stopMusic(true);
    const list = variants(file);
    let k = 0;
    const tryNext = () => {
      if (k >= list.length) { console.warn("Music file not found: " + file); return; }
      const a = new Audio(list[k++]);
      a.loop = true; a.volume = 0;
      audio = a;
      let failed = false;
      const fail = () => { if (failed || audio !== a) return; failed = true; tryNext(); };
      a.addEventListener("error", fail);
      const p = a.play();
      if (p) p.then(() => { if (audio === a) fade(a, 0.85, 1200); })
              .catch((err) => { if (err && err.name !== "NotAllowedError") fail(); });
    };
    tryNext();
  }
  function stopMusic(now) {
    if (!audio) return;
    const a = audio; audio = null;
    if (now) { a.pause(); return; }
    fade(a, 0, 500, () => a.pause());
  }

  /* ----- item detail ----- */
  const GLYPHS = ["♪", "♫", "♩", "♬"];
  const COLORS = ["#E74D9F", "#1F1B1A", "#ffffff"];
  const NOTES = [
    { size: 54, ring: 1.35, dur: 14 }, { size: 22, ring: 1.55, dur: 11 },
    { size: 40, ring: 1.85, dur: 17 }, { size: 18, ring: 1.45, dur: 9 },
    { size: 48, ring: 2.1,  dur: 20 }, { size: 28, ring: 1.7,  dur: 13 },
    { size: 20, ring: 1.95, dur: 10 }, { size: 36, ring: 2.3,  dur: 16 }
  ];
  let lastBtn = null;

  function openItem(i, btn) {
    const it = ITEMS[i], d = it.d;
    lastBtn = btn;
    pop.innerHTML = "";

    // big photo (if its file is missing, the gallery photo is used instead)
    const photo = makeImg([d.img, it.g.img], it.name, null);
    photo.classList.add("abs");
    photo.style.left = px(d.ix);
    photo.style.top = px(d.iy);
    pop.appendChild(photo);

    // facts: the words before the colon are bold
    const facts = el("div", "facts", { left: px(d.fx), top: px(d.fy), width: px(d.fw), minHeight: px(d.fh) });
    d.facts.forEach(([h, t]) => {
      const p = el("p");
      const b = el("b"); b.textContent = h + ": ";
      p.append(b, document.createTextNode(t));
      facts.appendChild(p);
    });
    pop.appendChild(facts);

    // spinning record + orbiting notes
    const rx = d.rx != null ? d.rx : 1080;
    const ry = d.ry != null ? d.ry : d.by - 10;
    const rec = el("div", "rec", { left: px(rx), top: px(ry), zIndex: 1 });
    const orb = el("div", "orb");
    const buildNotes = (disc) => {
      orb.innerHTML = "";
      const R = (disc.offsetWidth || 150) / 2;
      NOTES.forEach((n, k) => {
        const delay = (-(k / NOTES.length) * n.dur) + "s";
        const orbit = el("span", "orbit");
        orbit.style.setProperty("--d", n.dur + "s");
        orbit.style.setProperty("--dl", delay);
        const note = el("span", "note");
        note.style.setProperty("--d", n.dur + "s");
        note.style.setProperty("--dl", delay);
        note.style.setProperty("--r", px(R * n.ring));
        const gl = el("span", "g", { fontSize: px(n.size), color: COLORS[k % COLORS.length] });
        gl.textContent = GLYPHS[k % GLYPHS.length];
        note.appendChild(gl);
        orbit.appendChild(note);
        orb.appendChild(orbit);
      });
    };
    const disc = makeImg(d.record, "", buildNotes);
    rec.append(disc, orb);
    pop.appendChild(rec);

    // white music box
    const wb = el("div", "wbox", { left: px(d.bx), top: px(d.by), width: px(d.bw), height: px(d.bh), zIndex: 2 });
    const wt = el("div", null, { width: px(d.tw), height: px(d.th), display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "flex-start", textAlign: "left" });
    const mt = el("div", "mono", { marginBottom: "4px" }); mt.textContent = d.mtitle;
    const mx = el("div"); mx.textContent = d.mtext;
    wt.append(mt, mx); wb.appendChild(wt);
    pop.appendChild(wb);

    // white arrow: back to the gallery
    const back = el("button", "back");
    back.setAttribute("aria-label", "Back to the gallery");
    back.innerHTML = '<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><path d="M60 24H10M26 8L10 24l16 16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    back.addEventListener("click", closeItem);
    pop.appendChild(back);

    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    startMusic(d.music);
    back.focus();
  }

  function closeItem() {
    ov.classList.remove("open");
    ov.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    stopMusic(false);
    if (lastBtn) lastBtn.focus();
  }

  ov.addEventListener("click", (e) => { if (e.target === ov || e.target === pop) closeItem(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && ov.classList.contains("open")) closeItem(); });

  layout();
  scrollTo(PAD * sc(), 0);
  addEventListener("resize", () => { layout(); scrollTo(PAD * sc(), scrollY); });
}