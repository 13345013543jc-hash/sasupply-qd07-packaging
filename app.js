const __yieldToMain = () => (globalThis.scheduler && typeof globalThis.scheduler.yield === "function") ? globalThis.scheduler.yield() : new Promise((r) => setTimeout(r, 0));
(() => {
  "use strict";

  const CHAPTER_STOPS = [0.00, 0.30, 0.54, 0.77, 0.96];
  const TRANSITIONS = [
    { id: "t12", type: "wipe", start: 0.09, end: 0.22 },
    { id: "t23", type: "iris", start: 0.38, end: 0.49 },
    { id: "t34", type: "wipe", start: 0.62, end: 0.73 },
    { id: "t45", type: "doors", start: 0.835, end: 0.925 }
  ];

  const LINES = [
    {
      id: "01",
      code: "LINE 01 · HIGH-BARRIER FLEXIBLE LAMINATES",
      name: "Aluminum-Foil Stand-Up Pouches, Valve Bags & Rollstock",
      summary: "Multi-layer PET/AL/NY/PE laminates engineered below 0.1 OTR and WVTR for hygroscopic powders, specialty coffee, and syrups.",
      tabs: [
        { label: "Spec & Gauge", text: "PET 12 / AL 7-9 / PE 90 um (120-140 um total). Matte sage, sand, kraft, or custom 10-color gravure print with press-to-close zipper and degassing valve." },
        { label: "Compliance & Test", text: "FDA 21 CFR 177.1520 & EU No 10/2011 migration DoC. Verified via ASTM F88 tensile peel-seal, backlit pinhole light-box, and burst pressure testing." },
        { label: "Carton & MOQ", text: "2,000 pcs/ctn (250g/500g) · 48x35x22 cm (0.037 CBM / 17.0 kg). Stock blank from 2 ctns; digital OEM 5k pcs; rotogravure 10k+ pcs." }
      ],
      quickTrialSku: "01-02",
      quickTrialQty: 2,
      quickMoqSku: "01-02",
      quickMoqQty: 10
    },
    {
      id: "02",
      code: "LINE 02 · PFAS-FREE MOLDED FIBER & KRAFT",
      name: "PFAS-Free Sugarcane Bagasse Clamshells & Kraft Bowls",
      summary: "Tree-free molded plant fiber with zero added fluorochemicals paired with 300gsm PLA/PE-lined kraft paper bowls.",
      tabs: [
        { label: "Spec & Gauge", text: "100% unbleached oat or natural white sugarcane bagasse, plus 300gsm + 32gsm PLA/PE coated kraft bowls with double-curl anti-leak rim." },
        { label: "Compliance & Test", text: "Zero added PFAS verification, ASTM D6400 & EN 13432 industrial compostability reports, 120°C hot oil and water soak resistance." },
        { label: "Carton & MOQ", text: "200 pcs/ctn (9x9 clamshell) · 48x36x26 cm (0.045 CBM / 9.2 kg). Stock blank from 50 ctns; full 40HQ high-cube holds approx. 1,500 ctns." }
      ],
      quickTrialSku: "02-03",
      quickTrialQty: 10,
      quickMoqSku: "02-03",
      quickMoqQty: 50
    },
    {
      id: "03",
      code: "LINE 03 · CLEAR PET CUPS & MICROWAVE PP",
      name: "Crystal-Clear PET Beverage Cups & PP Meal Containers",
      summary: "Optical-clarity cold beverage cups with strawless sip lids and crack-resistant microwave PP meal boxes in dust-free PE sleeves.",
      tabs: [
        { label: "Spec & Gauge", text: "Virgin food-grade PET or plant PLA cold cups (89/90/98mm rims) and heavy-wall microwaveable PP meal boxes with snap-lock lids." },
        { label: "Compliance & Test", text: "FDA 21 CFR 177.1630 & EU No 10/2011 food-contact compliance. Leak-proof rim-tolerance verification and crack-resistant stacking test." },
        { label: "Carton & MOQ", text: "1,000 pcs/ctn (16oz cup, 50x20 sleeves) · 0.091 CBM / 10.8 kg. Stock blank from 20 ctns; 6-color offset logo print from 50 ctns." }
      ],
      quickTrialSku: "03-02",
      quickTrialQty: 10,
      quickMoqSku: "03-02",
      quickMoqQty: 50
    },
    {
      id: "04",
      code: "LINE 04 · BULK INGREDIENT BARRIER PACKING",
      name: "Bulk Ingredient Foil Liners, 25kg Kraft Bags & 47L Drums",
      summary: "Industrial barrier liners, multi-wall kraft valve bags, and UN 1G all-fiber drums used across SASUPPLY QD-06 food ingredients.",
      tabs: [
        { label: "Spec & Gauge", text: "PET 12 / AL 9 / NY 15 / Virgin PE 104 um (140 um foil liner), 25kg multi-wall kraft valve bags, and 47L kraft drums with galvanized locking ring." },
        { label: "Compliance & Test", text: "WVTR < 0.1 g/m2·day, vacuum and nitrogen-flush compatible. UN 1G fiber drum drop and compression verified for export palletization." },
        { label: "Carton & MOQ", text: "100 pcs/ctn (drum liner) · 52x38x28 cm (0.055 CBM / 18.5 kg). Stock from 10 ctns; ideal for Qingdao Port co-loading with QD-06 ingredients." }
      ],
      quickTrialSku: "04-01",
      quickTrialQty: 5,
      quickMoqSku: "04-05",
      quickMoqQty: 20
    }
  ];

  const SKUS = [
    { code: "01-01", line: "01", name: "Alu-Foil Stand-Up Zipper Pouch 100g/150g (120x190+70mm, 110um)", pcs: 3000, cbm: 0.037, kg: 15.5, mode: "Stock / OEM" },
    { code: "01-02", line: "01", name: "Alu-Foil Stand-Up Zipper Pouch 250g/500g (160x240+80mm, 120um)", pcs: 2000, cbm: 0.037, kg: 17.0, mode: "Stock / OEM" },
    { code: "01-03", line: "01", name: "Heavy-Fill Protein & Powder Stand-Up Pouch 1kg/2kg (230x350+110mm, 140um)", pcs: 1000, cbm: 0.054, kg: 18.2, mode: "Stock / OEM" },
    { code: "01-04", line: "01", name: "8-Side-Seal Flat-Bottom Valve Pouch 250g/500g Coffee & Nutrition (140um)", pcs: 1000, cbm: 0.058, kg: 16.4, mode: "Stock / OEM" },
    { code: "01-05", line: "01", name: "Liquid & Syrup Foil Spout Pouch w/ Tamper Screw Cap (200-500ml, NY/AL/PE)", pcs: 1500, cbm: 0.048, kg: 17.8, mode: "Stock / OEM" },
    { code: "01-06", line: "01", name: "VFFS / HFFS High-Speed Barrier Rollstock Film (76mm ABS Core, 25kg/roll)", pcs: 1, cbm: 0.049, kg: 26.2, mode: "OEM Print" },

    { code: "02-01", line: "02", name: "6x6 in Burger & Pastry Sugarcane Bagasse Clamshell (PFAS-Free)", pcs: 500, cbm: 0.046, kg: 10.5, mode: "Stock / OEM" },
    { code: "02-02", line: "02", name: "8x8 in Hinged Sugarcane Bagasse Clamshell (1-Comp / 3-Comp)", pcs: 200, cbm: 0.041, kg: 8.4, mode: "Stock / OEM" },
    { code: "02-03", line: "02", name: "9x9 in (23x23x8cm) Heavy-Duty Bagasse Clamshell (1-Comp / 3-Comp, 120°C)", pcs: 200, cbm: 0.045, kg: 9.2, mode: "Stock / OEM" },
    { code: "02-04", line: "02", name: "1000ml Rectangular Molded Sugarcane Meal Tray (223x160x50mm)", pcs: 300, cbm: 0.033, kg: 9.6, mode: "Stock / OEM" },
    { code: "02-05", line: "02", name: "750ml (25oz) Kraft Paper Salad Bowl (300g+32g PLA/PE, 150mm Rim)", pcs: 300, cbm: 0.080, kg: 7.4, mode: "Stock / OEM" },
    { code: "02-06", line: "02", name: "1000ml (32oz) Kraft Paper Salad & Hot Soup Bowl (150x75mm)", pcs: 300, cbm: 0.082, kg: 8.1, mode: "Stock / OEM" },

    { code: "03-01", line: "03", name: "12oz (360ml) Crystal-Clear PET Cold Cup (90/98mm Rim, 50x20 Sleeves)", pcs: 1000, cbm: 0.072, kg: 9.4, mode: "Stock / OEM" },
    { code: "03-02", line: "03", name: "16oz (500ml) Crystal-Clear PET / PLA Cold Cup (89/98mm Rim)", pcs: 1000, cbm: 0.091, kg: 10.8, mode: "Stock / OEM" },
    { code: "03-03", line: "03", name: "24oz (700ml) Heavy-Wall Clear PET Cold Cup (98mm Rim)", pcs: 1000, cbm: 0.112, kg: 13.6, mode: "Stock / OEM" },
    { code: "03-04", line: "03", name: "90mm / 98mm Clear PET Flat Strawless Sip & Dome Lids", pcs: 1000, cbm: 0.042, kg: 3.8, mode: "Stock / OEM" },
    { code: "03-05", line: "03", name: "1000ml Rectangular Microwave PP Meal Box w/ Snap Lid (172x120x65mm)", pcs: 300, cbm: 0.057, kg: 11.4, mode: "Stock / OEM" },
    { code: "03-06", line: "03", name: "2oz / 4oz Leak-Proof PP Sauce & Portion Deli Cup w/ Lid", pcs: 2000, cbm: 0.057, kg: 9.8, mode: "Stock / OEM" },

    { code: "04-01", line: "04", name: "Heavy-Duty Alu-Foil Drum & Bulk Barrier Liner (PET/AL 9/NY/PE, 140um)", pcs: 100, cbm: 0.055, kg: 18.5, mode: "Stock / OEM" },
    { code: "04-02", line: "04", name: "Food-Grade Virgin LDPE Inner Drum & Bag Liner (80um Antistatic)", pcs: 500, cbm: 0.042, kg: 15.0, mode: "Stock / OEM" },
    { code: "04-03", line: "04", name: "25kg Multi-Wall Brown Kraft Paper Valve Bag w/ Food-Grade PE Inner Film", pcs: 100, cbm: 0.059, kg: 19.5, mode: "Stock / OEM" },
    { code: "04-04", line: "04", name: "1kg / 5kg Heat-Seal Aluminum-Foil Lab Sample & Bulk Sub-Pack Pouch", pcs: 1000, cbm: 0.044, kg: 16.0, mode: "Stock / OEM" },
    { code: "04-05", line: "04", name: "47L (25kg Cap) All-Fiber Kraft Drum w/ Metal Locking Ring (41x40cm, UN 1G)", pcs: 1, cbm: 0.066, kg: 2.26, mode: "Stock / OEM" },
    { code: "04-06", line: "04", name: "1000kg Food-Grade FIBC Bulk Jumbo Bag w/ Foil/PE Barrier Inner Liner", pcs: 10, cbm: 0.095, kg: 22.0, mode: "Stock / OEM" }
  ];

  const DEFAULT_PRESET = { "01-02": 30, "02-03": 100, "03-02": 40, "01-04": 5 };
  const BEVERAGE_40HQ_PRESET = { "02-03": 340, "02-06": 145, "03-02": 180, "03-04": 180, "03-05": 90 };

  const state = {
    bom: Object.assign({}, DEFAULT_PRESET),
    activeLineFilter: "ALL",
    searchQuery: "",
    loadMode: "floor",
    coLoadQD06: true,
    incoterm: "FOB Qingdao",
    lineTabIndex: { "01": 0, "02": 0, "03": 0, "04": 0 },
    currentStop: 0,
    isAutoGliding: false,
    glideRaf: 0,
    cooldownUntil: 0,
    modalOpen: false,
    mouseX: 0,
    mouseY: 0,
    currMX: 0,
    currMY: 0,
    preloadedGroups: new Set(),
    touchSnapTimer: 0
  };

  const urlParams = new URLSearchParams(window.location.search);
  const reducedMotionParam = urlParams.get("reducedMotion") === "1";

  /* Helpers */
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const easeTheatrical = (t) => 0.60 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.40 * t;

  /* Split-screen width clamp */
  function updateStageClamp() {
    const ratio = window.innerWidth / Math.max(1, window.innerHeight);
    const root = document.documentElement;
    if (ratio >= 1.48) {
      root.style.setProperty("--stage-w", "102.5vw");
    } else {
      root.style.setProperty("--stage-w", "104vw");
    }
  }

  /* Phased Serial Preloading */
  function hydratePicture(el) {
    if (!el || el.dataset.hydrated === "1") return Promise.resolve();
    const sources = el.querySelectorAll("source[data-srcset]");
    sources.forEach((s) => {
      if (s.dataset.srcset) {
        s.srcset = s.dataset.srcset;
        s.removeAttribute("data-srcset");
      }
    });
    const img = el.querySelector("img[data-src]");
    if (!img) {
      el.dataset.hydrated = "1";
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const done = () => {
        el.dataset.hydrated = "1";
        resolve();
      };
      img.addEventListener("load", () => { if (typeof img.decode === "function") img.decode().then(done).catch(done); else done(); }, { once: true });
      img.addEventListener("error", done, { once: true });
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      if (img.complete) done();
    });
  }

  async function preloadGroup(groupId) {
    if (state.preloadedGroups.has(groupId)) return;
    state.preloadedGroups.add(groupId);
    const nodes = document.querySelectorAll(`[data-preload-group="${groupId}"]`);
    await Promise.all(Array.from(nodes).map((n) => hydratePicture(n)));
  }

  async function startPhasedPreload() {
    const s1Img = document.querySelector("#scene-1 .z-scene img");
    if (s1Img && !s1Img.complete) {
      await new Promise((r) => {
        s1Img.addEventListener("load", r, { once: true });
        s1Img.addEventListener("error", r, { once: true });
      });
    }
    await preloadGroup("t1");
    await preloadGroup("g0");
    const _ric = window.requestIdleCallback || ((fn) => setTimeout(fn, 180));
    const _idle = () => new Promise((r) => _ric(() => r(), { timeout: 2200 }));
    await _idle(); await preloadGroup("g1");
    await _idle(); await preloadGroup("g2");
    await _idle(); await preloadGroup("g3");
  }

  /* Scroll Progress & Stage Rendering */
  function getProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / maxScroll, 0, 1);
  }

  function isAtRestStop(p) {
    return CHAPTER_STOPS.some((s) => Math.abs(p - s) < 0.008);
  }

  function renderStage(p) {
    const scenes = [
      document.getElementById("scene-1"),
      document.getElementById("scene-2"),
      document.getElementById("scene-3"),
      document.getElementById("scene-4"),
      document.getElementById("scene-5")
    ];

    const atRest = isAtRestStop(p);
    const activeScale = atRest ? 1.0 : 1.0 + Math.min(0.022, Math.abs(Math.sin(p * Math.PI * 4)) * 0.018);

    // Determine active chapter & reveal boundaries aligned to transition midpoints
    const t12Mid = (TRANSITIONS[0].start + TRANSITIONS[0].end) / 2;
    const t23Mid = (TRANSITIONS[1].start + TRANSITIONS[1].end) / 2;
    const t34Mid = (TRANSITIONS[2].start + TRANSITIONS[2].end) / 2;
    const t45Mid = (TRANSITIONS[3].start + TRANSITIONS[3].end) / 2;

    const activeIdx = p < t12Mid ? 0 : p < t23Mid ? 1 : p < t34Mid ? 2 : p < t45Mid ? 3 : 4;
    state.currentStop = activeIdx;

    scenes.forEach((sc, idx) => {
      if (!sc) return;
      const isVisible = idx === activeIdx || (idx === activeIdx + 1 && p >= TRANSITIONS[Math.min(3, idx - 1)]?.start);
      if (idx === 0) {
        sc.style.opacity = "1";
        sc.style.visibility = "visible";
        sc.style.pointerEvents = activeIdx === 0 ? "auto" : "none";
      } else {
        const tr = TRANSITIONS[idx - 1];
        if (p < tr.start) {
          sc.style.opacity = "0";
          sc.style.visibility = "hidden";
          sc.style.clipPath = "none";
          sc.style.pointerEvents = "none";
        } else if (p <= tr.end) {
          const u = (p - tr.start) / (tr.end - tr.start);
          sc.style.visibility = "visible";
          sc.style.pointerEvents = "none";
          if (tr.type === "wipe") {
            const pct = clamp(u * 100, 0, 100).toFixed(2);
            sc.style.opacity = "1";
            sc.style.clipPath = `inset(0 0 0 ${100 - parseFloat(pct)}%)`;
          } else {
            sc.style.clipPath = "none";
            sc.style.opacity = u >= 0.5 ? "1" : "0";
          }
        } else {
          sc.style.opacity = "1";
          sc.style.visibility = isVisible || idx === activeIdx ? "visible" : "hidden";
          sc.style.clipPath = "none";
          sc.style.pointerEvents = activeIdx === idx ? "auto" : "none";
        }
      }

      // Scene-level subtle active scroll scale; exact matrix(1,0,0,1,0,0) at rest
      const zScene = sc.querySelector(".z-scene");
      if (zScene) {
        if (atRest) {
          zScene.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
        } else {
          const s = activeScale.toFixed(4);
          zScene.style.transform = `matrix(${s}, 0, 0, ${s}, 0, 0)`;
        }
      }

      // Beat copy visibility
      const beat = sc.querySelector(".beat-copy");
      if (beat) {
        const showBeat = idx === activeIdx && !isInAnyTransition(p);
        beat.style.opacity = showBeat ? "1" : "0";
        beat.style.pointerEvents = showBeat ? "auto" : "none";
      }
    });

    // Cover title opacity on Scene 1
    const coverTitle = document.getElementById("cover-title");
    if (coverTitle) {
      const titleOp = p < 0.08 ? 1 : p < 0.14 ? 1 - (p - 0.08) / 0.06 : 0;
      coverTitle.style.opacity = clamp(titleOp, 0, 1).toFixed(3);
    }

    // Scroll cue at p=0
    const cue = document.getElementById("scroll-cue");
    if (cue) {
      cue.style.opacity = p < 0.03 ? "1" : "0";
    }

    // Render 4 theatrical transition props
    renderTransitions(p);

    // Update dots & mobile segments
    document.querySelectorAll(".mobile-seg").forEach((s, idx) => {
      s.classList.toggle("active", idx <= activeIdx);
    });
  }

  function isInAnyTransition(p) {
    return TRANSITIONS.some((t) => p >= t.start && p <= t.end);
  }

  function renderTransitions(p) {
    // T12 & T34 horizontal wipes locked to clip-path centerline
    [
      { tr: TRANSITIONS[0], el: document.getElementById("trans-t12") },
      { tr: TRANSITIONS[2], el: document.getElementById("trans-t34") }
    ].forEach(({ tr, el }) => {
      if (!el) return;
      if (p < tr.start || p > tr.end) {
        el.style.visibility = "hidden";
        el.style.transform = "translate3d(120vw, 0, 0)";
        return;
      }
      const u = (p - tr.start) / (tr.end - tr.start);
      // Center of prop crosses from +50vw (right edge) to -50vw (left edge) matching inset(0 0 0 (100 - u*100)%)
      const tx = (50 - u * 100).toFixed(2);
      el.style.visibility = "visible";
      el.style.transform = `translate3d(${tx}vw, 0, 0)`;
    });

    // T23 rotating circular drum-lid iris (26% centered solid hold)
    const t23 = TRANSITIONS[1];
    const el23 = document.getElementById("trans-t23");
    if (el23) {
      if (p < t23.start || p > t23.end) {
        el23.style.visibility = "hidden";
      } else {
        const u = (p - t23.start) / (t23.end - t23.start);
        el23.style.visibility = "visible";
        let sc = 1;
        let rot = 0;
        let op = 1;
        if (u < 0.37) {
          const k = u / 0.37;
          sc = 0.25 + k * 0.85;
          rot = -42 + k * 42;
          op = clamp(k * 1.4, 0, 1);
        } else if (u <= 0.63) {
          sc = 1.10;
          rot = ((u - 0.37) / 0.26) * 14;
          op = 1;
        } else {
          const k = (u - 0.63) / 0.37;
          sc = 1.10 + k * 0.55;
          rot = 14 + k * 48;
          op = clamp(1 - k * 1.25, 0, 1);
        }
        el23.style.opacity = op.toFixed(3);
        el23.style.transform = `scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
      }
    }

    // T45 solid cleanroom double-doors (26% centered solid hold)
    const t45 = TRANSITIONS[3];
    const el45 = document.getElementById("trans-t45");
    if (el45) {
      const leftDoor = document.getElementById("t45-left");
      const rightDoor = document.getElementById("t45-right");
      if (p < t45.start || p > t45.end) {
        el45.style.visibility = "hidden";
      } else {
        const u = (p - t45.start) / (t45.end - t45.start);
        el45.style.visibility = "visible";
        let openPct = 0;
        if (u < 0.37) {
          openPct = (1 - u / 0.37) * 100;
        } else if (u <= 0.63) {
          openPct = 0;
        } else {
          openPct = ((u - 0.63) / 0.37) * 100;
        }
        const shift = openPct.toFixed(2);
        if (leftDoor) leftDoor.style.transform = `translate3d(-${shift}%, 0, 0)`;
        if (rightDoor) rightDoor.style.transform = `translate3d(${shift}%, 0, 0)`;
      }
    }
  }

  /* Theatrical PC Glide Engine (1550ms) */
  async function glideToStop(targetIdx) {
    const idx = clamp(targetIdx, 0, CHAPTER_STOPS.length - 1);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const startY = window.scrollY;
    const targetY = CHAPTER_STOPS[idx] * maxScroll;

    // Non-blocking preload wait <= 280ms for target group
    const groupKey = idx <= 1 ? "t1" : idx === 2 ? "g1" : idx === 3 ? "g2" : "g3";
    await Promise.race([preloadGroup(groupKey), new Promise((r) => setTimeout(r, 280))]);

    if (state.glideRaf) cancelAnimationFrame(state.glideRaf);

    if (reducedMotionParam) {
      window.scrollTo(0, targetY);
      renderStage(CHAPTER_STOPS[idx]);
      return;
    }

    state.isAutoGliding = true;
    const duration = 1550;
    const t0 = performance.now();

    function step(now) {
      const raw = clamp((now - t0) / duration, 0, 1);
      const eased = easeTheatrical(raw);
      const curY = startY + (targetY - startY) * eased;
      window.scrollTo(0, curY);
      renderStage(curY / maxScroll);
      if (raw < 1) {
        state.glideRaf = requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
        renderStage(CHAPTER_STOPS[idx]);
        state.isAutoGliding = false;
        state.cooldownUntil = performance.now() + 260;
      }
    }
    state.glideRaf = requestAnimationFrame(step);
  }

  /* Ultra-Subtle Mouse Micro-Parallax (Desktop pointer:fine only) */
  function startMicroParallaxLoop() {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    window.addEventListener("mousemove", (e) => {
      if (state.modalOpen) return;
      state.mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      state.mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      state.mouseX = 0;
      state.mouseY = 0;
    });

    const coverTitle = document.getElementById("cover-title");
    const s1Mid = document.querySelector("#scene-1 .z-mid");

    function tick() {
      const targetX = state.modalOpen ? 0 : state.mouseX;
      const targetY = state.modalOpen ? 0 : state.mouseY;
      state.currMX += (targetX - state.currMX) * 0.06;
      state.currMY += (targetY - state.currMY) * 0.06;

      if (Math.abs(state.currMX) < 0.002 && Math.abs(state.currMY) < 0.002) {
        if (coverTitle) coverTitle.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
        if (s1Mid) s1Mid.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      } else {
        const txTitle = (state.currMX * 1.8).toFixed(2);
        const tyTitle = (state.currMY * 0.8).toFixed(2);
        const txMid = (state.currMX * 2.5).toFixed(2);
        const tyMid = (state.currMY * 1.0).toFixed(2);
        if (coverTitle) coverTitle.style.transform = `matrix(1, 0, 0, 1, ${txTitle}, ${tyTitle})`;
        if (s1Mid) s1Mid.style.transform = `matrix(1, 0, 0, 1, ${txMid}, ${tyMid})`;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Dialog Lock & Open/Close */
  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (!dlg || dlg.open) return;
    state.modalOpen = true;
    state.mouseX = 0;
    state.mouseY = 0;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    dlg.showModal();
    if (id === "dlg-bom") renderBomDialog();
    if (id === "dlg-catalog") renderSkuMatrix();
  }

  function closeAllDialogs() {
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
    state.modalOpen = false;
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }

  /* BOM & RFQ Engine */
  function getTotalCartons() {
    return Object.values(state.bom).reduce((a, b) => a + b, 0);
  }

  function updateBomBadges() {
    const total = getTotalCartons();
    const dBadge = document.getElementById("desk-bom-badge");
    const mBadge = document.getElementById("mob-bom-badge");
    if (dBadge) dBadge.textContent = String(total);
    if (mBadge) mBadge.textContent = String(total);
  }

  function adjustSku(code, delta) {
    const next = Math.max(0, (state.bom[code] || 0) + delta);
    if (next === 0) {
      delete state.bom[code];
    } else {
      state.bom[code] = next;
    }
    updateBomBadges();
    renderSkuMatrix();
    renderBomDialog();
  }

  function renderFlagshipLines() {
    const host = document.getElementById("flagship-lines-grid");
    if (!host) return;
    host.innerHTML = LINES.map((ln) => {
      const activeTab = state.lineTabIndex[ln.id] || 0;
      const tabsHtml = ln.tabs.map((t, i) => (
        `<button type="button" class="tab-btn${i === activeTab ? " active" : ""}" data-line-tab="${ln.id}" data-tab-idx="${i}">${t.label}</button>`
      )).join("");
      return `
        <article class="line-card">
          <div class="line-code">${ln.code}</div>
          <h4 class="line-name">${ln.name}</h4>
          <p class="line-summary">${ln.summary}</p>
          <div class="tab-row">${tabsHtml}</div>
          <div class="tab-panel">${ln.tabs[activeTab].text}</div>
          <div class="card-actions">
            <button type="button" class="action-btn" data-quick-sku="${ln.quickTrialSku}" data-quick-qty="${ln.quickTrialQty}">+${ln.quickTrialQty} Trial Ctns</button>
            <button type="button" class="action-btn action-btn-solid" data-quick-sku="${ln.quickMoqSku}" data-quick-qty="${ln.quickMoqQty}">+${ln.quickMoqQty} OEM / MOQ Ctns</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSkuMatrix() {
    const tbody = document.getElementById("sku-tbody");
    const mWrap = document.getElementById("sku-mobile-cards");
    if (!tbody || !mWrap) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = SKUS.filter((s) => {
      const matchLine = state.activeLineFilter === "ALL" || s.line === state.activeLineFilter;
      const matchText = !q || s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.mode.toLowerCase().includes(q);
      return matchLine && matchText;
    });

    tbody.innerHTML = filtered.map((s) => {
      const qty = state.bom[s.code] || 0;
      return `
        <tr>
          <th scope="row" class="sku-code-cell">${s.code}</th>
          <td>${s.name}</td>
          <td>${s.pcs.toLocaleString("en-US")} pcs/ctn</td>
          <td>${s.cbm.toFixed(3)} CBM</td>
          <td>${s.kg.toFixed(1)} kg</td>
          <td>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="-1" aria-label="Remove one carton of ${s.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="1" aria-label="Add one carton of ${s.code}">+</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    mWrap.innerHTML = filtered.map((s) => {
      const qty = state.bom[s.code] || 0;
      return `
        <div class="sku-m-card">
          <div class="sku-m-top">
            <span class="sku-code-cell">${s.code}</span>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="-1" aria-label="Remove one carton of ${s.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="1" aria-label="Add one carton of ${s.code}">+</button>
            </div>
          </div>
          <div>${s.name}</div>
          <div class="sku-m-meta">${s.pcs.toLocaleString("en-US")} pcs/ctn · ${s.cbm.toFixed(3)} CBM · ${s.kg.toFixed(1)} kg</div>
        </div>
      `;
    }).join("");
  }

  function buildPlainTextRfq(totals, entries) {
    const lines = [
      "SASUPPLY QD-07 FOOD-CONTACT PACKAGING RFQ",
      "Supplier Entity: SASUPPLY Co., Ltd. | Qingdao Huicai Supply Co., Ltd.",
      "Trade Terms: " + state.incoterm,
      "Load Mode: " + (state.loadMode === "floor" ? "Floor-Loaded Max Cube (68.0 CBM / 40HQ)" : "Cleanroom Palletized (58.5 CBM / 40HQ)"),
      "QD-06 Ingredient Co-Load: " + (state.coLoadQD06 ? "Yes (Qingdao Port Consolidation)" : "Standalone Packaging Shipment"),
      "Settlement: 30% Deposit / 40% On-Site AQL 2.5 Inspection / 30% Loading Video & B/L",
      "",
      "SELECTED PACKAGING SKUS:"
    ];
    if (entries.length === 0) {
      lines.push("No cartons selected yet. Please share target SKU codes and carton quantities.");
    } else {
      entries.forEach(({ sku, qty }) => {
        const subCbm = (sku.cbm * qty).toFixed(2);
        const subPcs = (sku.pcs * qty).toLocaleString("en-US");
        lines.push(`${sku.code} | ${sku.name} | ${qty} ctns (${subPcs} pcs) | ${subCbm} CBM`);
      });
    }
    lines.push("");
    lines.push(`TOTAL SUMMARY: ${totals.cartons} Cartons | ${totals.pieces.toLocaleString("en-US")} Pieces | ${totals.cbm.toFixed(2)} CBM | ${totals.mt.toFixed(2)} MT | ${state.loadMode === "floor" ? "Floor-Loaded (0 Pallets)" : "Est. " + totals.pallets + " Pallets"}`);
    lines.push("Requested Dossier: FDA 21 CFR & EU 10/2011 DoC, Zero-PFAS & ASTM F88 Seal-Strength Reports.");
    return lines.join("\n");
  }

  function renderBomDialog() {
    const entries = Object.keys(state.bom)
      .filter((code) => state.bom[code] > 0)
      .map((code) => ({ sku: SKUS.find((s) => s.code === code), qty: state.bom[code] }))
      .filter((e) => e.sku);

    const totals = entries.reduce((acc, { sku, qty }) => {
      acc.cartons += qty;
      acc.pieces += sku.pcs * qty;
      acc.cbm += sku.cbm * qty;
      acc.kg += sku.kg * qty;
      return acc;
    }, { cartons: 0, pieces: 0, cbm: 0, kg: 0 });

    totals.mt = totals.kg / 1000;
    totals.pallets = (state.loadMode === "floor" || totals.cbm === 0) ? 0 : Math.max(1, Math.ceil(totals.cbm / 1.45));

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setEl("bom-kpi-cartons", totals.cartons.toLocaleString("en-US"));
    setEl("bom-kpi-pieces", totals.pieces.toLocaleString("en-US"));
    setEl("bom-kpi-cbm", `${totals.cbm.toFixed(2)} CBM`);
    setEl("bom-kpi-mt", `${totals.mt.toFixed(2)} MT`);
    setEl("bom-kpi-pallets", String(totals.pallets));

    const cap20 = 28.0;
    const cap40 = state.loadMode === "floor" ? 68.0 : 58.5;
    const pct20 = clamp((totals.cbm / cap20) * 100, 0, 100);
    const pct40 = clamp((totals.cbm / cap40) * 100, 0, 100);

    setEl("bar-20gp-pct", `${pct20.toFixed(1)}%`);
    setEl("bar-40hq-label", state.loadMode === "floor" ? "40HQ Floor-Loaded (68.0 CBM)" : "40HQ Palletized (58.5 CBM)");
    setEl("bar-40hq-pct", `${pct40.toFixed(1)}%`);

    const fill20 = document.getElementById("bar-20gp-fill");
    const fill40 = document.getElementById("bar-40hq-fill");
    if (fill20) fill20.style.width = `${pct20.toFixed(1)}%`;
    if (fill40) fill40.style.width = `${pct40.toFixed(1)}%`;

    const listEl = document.getElementById("bom-list");
    if (listEl) {
      if (entries.length === 0) {
        listEl.innerHTML = `<div class="bom-empty">No cartons in BOM yet. Add SKUs from the Catalog or load a container preset above.</div>`;
      } else {
        listEl.innerHTML = entries.map(({ sku, qty }) => `
          <div class="bom-row">
            <div class="bom-row-info">
              <strong>${sku.code} · ${sku.name}</strong>
              <span class="sku-m-meta">${(sku.pcs * qty).toLocaleString("en-US")} pcs · ${(sku.cbm * qty).toFixed(2)} CBM · ${(sku.kg * qty).toFixed(1)} kg</span>
            </div>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${sku.code}" data-step-delta="-1" aria-label="Decrease ${sku.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${sku.code}" data-step-delta="1" aria-label="Increase ${sku.code}">+</button>
            </div>
          </div>
        `).join("");
      }
    }

    const rfqText = buildPlainTextRfq(totals, entries);
    const rfqBox = document.getElementById("rfq-output");
    if (rfqBox) rfqBox.value = rfqText;

    const waLink = document.getElementById("rfq-wa-link");
    const mailLink = document.getElementById("rfq-mail-link");
    if (waLink) waLink.href = `https://wa.me/8615376737107?text=${encodeURIComponent(rfqText)}`;
    if (mailLink) {
      mailLink.href = `mailto:wade@sasupply.cn?subject=${encodeURIComponent("SASUPPLY QD-07 Food-Contact Packaging RFQ")}&body=${encodeURIComponent(rfqText)}`;
    }
  }

  function copyRfqText() {
    const rfqBox = document.getElementById("rfq-output");
    const toast = document.getElementById("copy-toast");
    if (!rfqBox) return;
    const text = rfqBox.value;
    const showCopied = () => {
      if (toast) {
        toast.textContent = "Copied plain-text RFQ.";
        setTimeout(() => { toast.textContent = ""; }, 2200);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => {
        rfqBox.select();
        document.execCommand("copy");
        showCopied();
      });
    } else {
      rfqBox.select();
      document.execCommand("copy");
      showCopied();
    }
  }

  /* Event Bindings */
  function bindEvents() {
    updateStageClamp();
    window.addEventListener("resize", () => {
      updateStageClamp();
      renderStage(getProgress());
    }, { passive: true });

    // Scroll listener (native mobile + glide sync)
    window.addEventListener("scroll", () => {
      if (state.isAutoGliding) return;
      const p = getProgress();
      renderStage(p);

      // Mobile touch snap after 140ms settle
      if (window.innerWidth <= 768) {
        clearTimeout(state.touchSnapTimer);
        state.touchSnapTimer = setTimeout(() => {
          if (state.modalOpen || state.isAutoGliding) return;
          const curP = getProgress();
          let bestIdx = 0;
          let bestDist = 999;
          CHAPTER_STOPS.forEach((s, i) => {
            const d = Math.abs(curP - s);
            if (d < bestDist) { bestDist = d; bestIdx = i; }
          });
          if (bestDist > 0.015) {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            window.scrollTo({ top: CHAPTER_STOPS[bestIdx] * maxScroll, behavior: "smooth" });
          }
        }, 140);
      }
    }, { passive: true });

    // Desktop wheel interception with 260ms cooldown
    window.addEventListener("wheel", (e) => {
      if (state.modalOpen || window.innerWidth <= 768) return;
      if (Math.abs(e.deltaY) < 10) return;
      e.preventDefault();
      const now = performance.now();
      if (state.isAutoGliding || now < state.cooldownUntil) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const nextStop = clamp(state.currentStop + dir, 0, CHAPTER_STOPS.length - 1);
      if (nextStop !== state.currentStop) {
        glideToStop(nextStop);
      }
    }, { passive: false });

    // Keyboard navigation
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.modalOpen) {
        closeAllDialogs();
        return;
      }
      if (state.modalOpen) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        glideToStop(state.currentStop + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        glideToStop(state.currentStop - 1);
      }
    });

    // Brand chip smooth return to top
    const brandBtn = document.getElementById("brand-home-btn");
    if (brandBtn) brandBtn.addEventListener("click", () => glideToStop(0));

    // Open dialogs
    document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => openDialog(btn.dataset.openDialog));
    });

    // Close dialogs
    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", closeAllDialogs);
    });

    document.querySelectorAll("dialog.wb-dialog").forEach((dlg) => {
      dlg.addEventListener("close", () => {
        state.modalOpen = false;
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
      });
      let _od = false;
      const _out = (ev) => { const r = dlg.getBoundingClientRect(); return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom; };
      dlg.addEventListener("pointerdown", (e) => { _od = (e.target === dlg) && _out(e); });
      dlg.addEventListener("pointerup", (e) => { if (_od && e.target === dlg && _out(e)) closeAllDialogs(); _od = false; });
    });

    // Delegated clicks inside Catalog & BOM dialogs
    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-line-tab]");
      if (tabBtn) {
        state.lineTabIndex[tabBtn.dataset.lineTab] = parseInt(tabBtn.dataset.tabIdx, 10);
        renderFlagshipLines();
        return;
      }
      const quickBtn = e.target.closest("[data-quick-sku]");
      if (quickBtn) {
        adjustSku(quickBtn.dataset.quickSku, parseInt(quickBtn.dataset.quickQty, 10));
        return;
      }
      const stepBtn = e.target.closest("[data-step-sku]");
      if (stepBtn) {
        adjustSku(stepBtn.dataset.stepSku, parseInt(stepBtn.dataset.stepDelta, 10));
        return;
      }
      const filterBtn = e.target.closest("[data-filter-line]");
      if (filterBtn) {
        state.activeLineFilter = filterBtn.dataset.filterLine;
        document.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.filterLine === state.activeLineFilter);
        });
        renderSkuMatrix();
      }
    });

    const searchInput = document.getElementById("sku-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderSkuMatrix();
      });
    }

    const presetMixed = document.getElementById("btn-preset-mixed");
    if (presetMixed) {
      presetMixed.addEventListener("click", () => {
        state.bom = Object.assign({}, DEFAULT_PRESET);
        updateBomBadges();
        renderSkuMatrix();
        renderBomDialog();
      });
    }

    const preset40 = document.getElementById("btn-preset-40hq");
    if (preset40) {
      preset40.addEventListener("click", () => {
        state.bom = Object.assign({}, BEVERAGE_40HQ_PRESET);
        updateBomBadges();
        renderSkuMatrix();
        renderBomDialog();
      });
    }

    const clearBom = document.getElementById("btn-clear-bom");
    if (clearBom) {
      clearBom.addEventListener("click", () => {
        state.bom = {};
        updateBomBadges();
        renderSkuMatrix();
        renderBomDialog();
      });
    }

    const loadModeSel = document.getElementById("bom-load-mode");
    if (loadModeSel) {
      loadModeSel.addEventListener("change", (e) => {
        state.loadMode = e.target.value;
        renderBomDialog();
      });
    }

    const coLoadCheck = document.getElementById("bom-coload-check");
    if (coLoadCheck) {
      coLoadCheck.addEventListener("change", (e) => {
        state.coLoadQD06 = e.target.checked;
        renderBomDialog();
      });
    }

    const incotermSel = document.getElementById("bom-incoterm");
    if (incotermSel) {
      incotermSel.addEventListener("change", (e) => {
        state.incoterm = e.target.value;
        renderBomDialog();
      });
    }

    const copyBtn = document.getElementById("btn-copy-rfq");
    if (copyBtn) copyBtn.addEventListener("click", copyRfqText);
  }

  /* Init */
  function init() {
    renderFlagshipLines();
    renderSkuMatrix();
    updateBomBadges();
    renderBomDialog();
    bindEvents();
    renderStage(getProgress());
    startMicroParallaxLoop();
    startPhasedPreload();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.__sasupplyOpenDialog = openDialog;
  document.querySelectorAll("dialog").forEach((d) => {
    d.addEventListener("close", () => {
      if (document.querySelectorAll("dialog[open]").length === 0) {
        state.modalOpen = false;
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      }
    });
  });
})();

;(function(){if('onscrollend' in window){window.addEventListener('scrollend',function(){document.documentElement.dataset.scrollState='idle';},{passive:true});}})();
