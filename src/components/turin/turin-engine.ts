// @ts-nocheck
// Turin Digital Twin viewer — three.js engine, ported from the published artifact
// (https://claude.ai/artifact/ALT1kShJGe7oE3MG12Cdks) and adapted to mount into a
// contained element with a disposable cleanup. Data: public/data/turin/{objects,scene}.json.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function mountTurinViewer(root: HTMLElement, base: string): () => void {
  const q = (sel: string) => root.querySelector(sel) as HTMLElement | null;
  const stage = q(".tv-stage");
  if (!stage) return () => {};
  const loadEl = q(".tv-load");

  let disposed = false;
  let renderer: THREE.WebGLRenderer | null = null;
  let controls: OrbitControls | null = null;
  let ro: ResizeObserver | null = null;
  const teardown: Array<() => void> = [];

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDark = () => {
    const t = document.documentElement.getAttribute("data-theme");
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };

  const showError = (msg: string) => {
    if (disposed || !loadEl) return;
    loadEl.hidden = false;
    loadEl.innerHTML = "<div><b>Turin Digital Twin</b>" + msg + "</div>";
  };

  // Check for WebGL first: without it the 3D view cannot start.
  const probe = document.createElement("canvas");
  if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
    showError(
      "This browser cannot show 3D graphics (WebGL is turned off or not supported). Turn on hardware acceleration in the browser settings, or open the page in another browser such as Chrome, Edge or Firefox.",
    );
    return () => {
      disposed = true;
    };
  }

  (async () => {
    const load = (name: string) =>
      fetch(base + name).then((r) => {
        if (!r.ok) throw new Error(name + " " + r.status);
        return r.json();
      });
    const [O, S] = await Promise.all([load("objects.json"), load("scene.json")]);
    if (disposed) return;

    const records = O.objs; // [cls,h,screen,flood,heat,drought,green,support,(unused),ring]

    const W = () => stage.clientWidth || 1;
    const H = () => stage.clientHeight || 1;

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:none";
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, W() / H(), 1, 16000);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minDistance = 40;
    controls.maxDistance = 3600;
    controls.autoRotate = !reduce;
    controls.autoRotateSpeed = 0.32;

    function skyTex(a: string, b: string) {
      const c = document.createElement("canvas");
      c.width = 4;
      c.height = 256;
      const x = c.getContext("2d")!,
        g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, a);
      g.addColorStop(1, b);
      x.fillStyle = g;
      x.fillRect(0, 0, 4, 256);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    const sun = new THREE.DirectionalLight(0xffffff, 1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const SH = (O.meta.size_m || 2700) * 0.62;
    Object.assign(sun.shadow.camera, {
      left: -SH,
      right: SH,
      top: SH,
      bottom: -SH,
      near: 1,
      far: SH * 4,
    });
    sun.shadow.bias = -0.0004;
    const hemi = new THREE.HemisphereLight(0xffffff, 0x4a5a44, 0.9);
    const amb = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(sun, hemi, amb);

    // ground / roads / aoi
    const size = O.meta.size_m * 1.15;
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(size * 2.6, size * 2.6),
      new THREE.MeshStandardMaterial({ color: 0x8a9a7c, roughness: 1 }),
    );
    backdrop.rotation.x = -Math.PI / 2;
    backdrop.position.y = -1.4;
    scene.add(backdrop);
    // ground shaped to the zone of interest (analysed footprint); falls back to the AOI polygon
    const zoneRings = O.meta.zone || [O.aoi];
    const zoneGeos = zoneRings.map((ring) => {
      const sh = new THREE.Shape();
      sh.moveTo(ring[0][0], -ring[0][1]);
      for (let i = 1; i < ring.length; i++) sh.lineTo(ring[i][0], -ring[i][1]);
      const g = new THREE.ShapeGeometry(sh);
      g.rotateX(-Math.PI / 2);
      return g;
    });
    const groundGeo = mergeGeometries(zoneGeos, false);
    zoneGeos.forEach((g) => g.dispose());
    const ground = new THREE.Mesh(
      groundGeo,
      new THREE.MeshStandardMaterial({ color: 0x7d9a5e, roughness: 1 }),
    );
    ground.position.y = -0.03;
    ground.receiveShadow = true;
    scene.add(ground);
    // roads as flat shaded ribbons (a fixed width around each polyline)
    function ribbonGeom(lines, width: number, y: number) {
      const pos: number[] = [];
      const hw = width / 2;
      for (const seg of lines) {
        for (let i = 0; i < seg.length - 1; i++) {
          const a = seg[i],
            b = seg[i + 1];
          let dx = b[0] - a[0],
            dz = b[1] - a[1];
          const L = Math.hypot(dx, dz) || 1;
          dx /= L;
          dz /= L;
          const px = -dz * hw,
            pz = dx * hw;
          const A = [a[0] + px, a[1] + pz],
            B = [a[0] - px, a[1] - pz],
            Cc = [b[0] + px, b[1] + pz],
            D = [b[0] - px, b[1] - pz];
          pos.push(
            A[0], y, A[1], Cc[0], y, Cc[1], B[0], y, B[1],
            B[0], y, B[1], Cc[0], y, Cc[1], D[0], y, D[1],
          );
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.computeVertexNormals();
      return g;
    }
    const zr = zoneRings[0];
    const aoiPos: number[] = [];
    for (let i = 0; i < zr.length - 1; i++) {
      aoiPos.push(zr[i][0], 0.4, zr[i][1], zr[i + 1][0], 0.4, zr[i + 1][1]);
    }
    const aoiG = new THREE.BufferGeometry();
    aoiG.setAttribute("position", new THREE.Float32BufferAttribute(aoiPos, 3));
    scene.add(new THREE.LineSegments(aoiG, new THREE.LineBasicMaterial({ color: 0x3f5a46 })));

    // palette
    const col = (h: string) => new THREE.Color(h);
    const C = { str: col("#c0392b"), na: col("#b7bfc2") };
    function hashO(o) {
      const p = o[9][0];
      const s = Math.sin(p[0] * 12.9898 + p[1] * 78.233) * 43758.5453;
      return s - Math.floor(s);
    }
    function realColor(o) {
      const cls = o[0],
        j = hashO(o);
      if (cls === 0) {
        const bse = j < 0.36 ? new THREE.Color("#b0724e") : new THREE.Color("#bbb4a6");
        return bse.offsetHSL(0, 0, (j - 0.5) * 0.08);
      }
      if (cls === 1) return new THREE.Color("#6f8f54").offsetHSL((j - 0.5) * 0.03, 0, (j - 0.5) * 0.08);
      if (cls === 2) return new THREE.Color("#c6c0b2").offsetHSL(0, 0, (j - 0.5) * 0.05);
      if (cls === 3) return new THREE.Color("#aab694").offsetHSL((j - 0.5) * 0.02, 0, (j - 0.5) * 0.07);
      if (cls === 4) return new THREE.Color("#3b6f9a");
      if (cls === 5) return new THREE.Color("#8f9296");
      return new THREE.Color("#b8b0a4");
    }
    const GREYW = new THREE.Color("#b0b4a8");
    const MUTE = (c) => c.clone().lerp(GREYW, 0.5);
    const HL = (c, t, a) => c.clone().lerp(t, a);
    // thesis palette (Figure 3-3): one colour per criterion, one for two or more
    const CRITC = [col("#3F7F9C"), col("#C0693F"), col("#B0812A"), col("#7A9B76")]; // flood, heat, drought, greenness
    const MULTI = col("#2F5F64");
    const COUNTC = [col("#f2c94c"), col("#e07b39"), col("#a8261b")]; // 1, 2, 3–4 criteria met
    let mode = "real"; // "real" | "count" | "crit"
    // one scene, coloured by the 2025 screening
    const HEAT = (o) => o[4]; // surface-heat criterion
    const DRGT = (o) => o[5]; // drought criterion
    const GRN = (o) => o[6]; // low-greenness criterion
    const SCRN = (o) => o[2]; // screening flag
    const RN = (r) => (r.n25 != null ? r.n25 : r.n); // road criteria count
    const RC = (r) => r.c25 || r.c; // road criteria vector
    const nMet = (c) => [0, 1, 2, 3].filter((k) => c[k] === 1).length;
    function critColor(c) {
      const met = [0, 1, 2, 3].filter((k) => c[k] === 1);
      if (!met.length) return null;
      return met.length > 1 ? MULTI : CRITC[met[0]];
    }
    function objColor(o) {
      const bse = realColor(o);
      if (mode === "count" || mode === "crit") {
        const c4 = [o[3], HEAT(o), DRGT(o), GRN(o)];
        const cc = mode === "crit" ? critColor(c4) : nMet(c4) ? COUNTC[Math.min(nMet(c4), 3) - 1] : null;
        if (!cc) return SCRN(o) === 2 ? HL(MUTE(bse), C.na, 0.3) : MUTE(bse);
        return HL(bse, cc, 0.9);
      }
      return bse;
    }

    // object meshes
    const CLSY = { 0: 0, 1: 0.18, 2: 0.1, 3: 0.05, 4: 0.13, 5: 0.24 };
    function shapeFromRing(r) {
      const s = new THREE.Shape();
      s.moveTo(r[0][0], -r[0][1]);
      for (let i = 1; i < r.length; i++) s.lineTo(r[i][0], -r[i][1]);
      return s;
    }
    const bGeos: THREE.BufferGeometry[] = [],
      gGeos: THREE.BufferGeometry[] = [];
    records.forEach((o, idx) => {
      const cls = o[0],
        ring = o[9];
      let geo;
      if (cls === 0) {
        geo = new THREE.ExtrudeGeometry(shapeFromRing(ring), {
          depth: o[1] || 6,
          bevelEnabled: false,
          steps: 1,
        });
        geo.rotateX(-Math.PI / 2);
      } else {
        geo = new THREE.ShapeGeometry(shapeFromRing(ring));
        geo.rotateX(-Math.PI / 2);
        geo.translate(0, CLSY[cls] || 0.1, 0);
      }
      const vc = geo.attributes.position.count;
      const oid = new Float32Array(vc).fill(idx);
      const cc = new Float32Array(vc * 3);
      const c0 = objColor(o);
      for (let i = 0; i < vc; i++) {
        cc[i * 3] = c0.r;
        cc[i * 3 + 1] = c0.g;
        cc[i * 3 + 2] = c0.b;
      }
      geo.setAttribute("oid", new THREE.BufferAttribute(oid, 1));
      geo.setAttribute("color", new THREE.BufferAttribute(cc, 3));
      if (!geo.attributes.uv)
        geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(vc * 2), 2));
      (cls === 0 ? bGeos : gGeos).push(geo);
    });
    const bMesh = new THREE.Mesh(
      mergeGeometries(bGeos, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
    );
    bGeos.forEach((g) => g.dispose());
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    scene.add(bMesh);
    const gMesh = new THREE.Mesh(
      mergeGeometries(gGeos, false),
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 1,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    gGeos.forEach((g) => g.dispose());
    gMesh.receiveShadow = true;
    scene.add(gMesh);

    // roads with their own screening (pickable, stress-coloured)
    const roadRecords = O.roadsd || [];
    const asphalt = col("#615d58");
    function roadColor(r) {
      if (mode === "count" || mode === "crit") {
        const c4 = RC(r) || [-1, -1, -1, -1];
        const cc = mode === "crit" ? critColor(c4) : nMet(c4) ? COUNTC[Math.min(nMet(c4), 3) - 1] : null;
        return cc ? HL(asphalt, cc, 0.9) : asphalt.clone().lerp(GREYW, 0.25);
      }
      return asphalt;
    }
    const rgeos: THREE.BufferGeometry[] = [];
    roadRecords.forEach((r, idx) => {
      if (!r.ln || r.ln.length < 2) return;
      const g = ribbonGeom([r.ln], 6, 0.0);
      const vc = g.attributes.position.count;
      const oid = new Float32Array(vc).fill(idx);
      const c0 = roadColor(r);
      const ca = new Float32Array(vc * 3);
      for (let i = 0; i < vc; i++) {
        ca[i * 3] = c0.r;
        ca[i * 3 + 1] = c0.g;
        ca[i * 3 + 2] = c0.b;
      }
      g.setAttribute("oid", new THREE.BufferAttribute(oid, 1));
      g.setAttribute("color", new THREE.BufferAttribute(ca, 3));
      rgeos.push(g);
    });
    const roads = new THREE.Mesh(
      mergeGeometries(rgeos, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }),
    );
    rgeos.forEach((g) => g.dispose());
    roads.receiveShadow = true;
    scene.add(roads);

    function recolor() {
      const cache = new Array(records.length);
      for (const m of [bMesh, gMesh]) {
        const oid = m.geometry.attributes.oid,
          a = m.geometry.attributes.color.array;
        for (let i = 0; i < oid.count; i++) {
          const id = oid.getX(i);
          let c = cache[id];
          if (!c) {
            c = objColor(records[id]);
            cache[id] = c;
          }
          a[i * 3] = c.r;
          a[i * 3 + 1] = c.g;
          a[i * 3 + 2] = c.b;
        }
        m.geometry.attributes.color.needsUpdate = true;
      }
      const roid = roads.geometry.attributes.oid,
        ra = roads.geometry.attributes.color.array,
        rc = new Array(roadRecords.length);
      for (let i = 0; i < roid.count; i++) {
        const id = roid.getX(i);
        let c = rc[id];
        if (!c) {
          c = roadColor(roadRecords[id]);
          rc[id] = c;
        }
        ra[i * 3] = c.r;
        ra[i * 3 + 1] = c.g;
        ra[i * 3 + 2] = c.b;
      }
      roads.geometry.attributes.color.needsUpdate = true;
    }

    // trees (instanced)
    const G = S.meta.genera;
    const gcol = G.map((g) => new THREE.Color(g.color));
    const trees = S.trees,
      blIdx: number[] = [],
      cnIdx: number[] = [];
    trees.forEach((t, i) => (G[t[5]].conifer ? cnIdx : blIdx).push(i));
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b5844, roughness: 1 });
    const leafMat = new THREE.MeshStandardMaterial({ roughness: 0.92, flatShading: true });
    const trunks = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(1, 1.25, 1, 6),
      trunkMat,
      trees.length,
    );
    const leaves = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), leafMat, blIdx.length);
    const cones = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 7), leafMat.clone(), cnIdx.length);
    const treeGroup = new THREE.Group();
    [trunks, leaves, cones].forEach((m) => {
      m.castShadow = true;
      treeGroup.add(m);
    });
    scene.add(treeGroup);
    const dum = new THREE.Object3D();
    trees.forEach((t, i) => {
      const [x, z, h, , cb] = t;
      const r = Math.min(Math.max(h * 0.028, 0.1), 0.5);
      dum.position.set(x, cb / 2, z);
      dum.scale.set(r, Math.max(cb, 0.5), r);
      dum.rotation.set(0, 0, 0);
      dum.updateMatrix();
      trunks.setMatrixAt(i, dum.matrix);
    });
    function foliage(mesh, idx, cone) {
      idx.forEach((ti, k) => {
        const [x, z, h, cd, cb, gi] = trees[ti];
        const cr = Math.max(cd / 2, 0.8),
          ch = Math.max(h - cb, cr * 1.1);
        if (cone) {
          dum.position.set(x, cb + ch / 2, z);
          dum.scale.set(cr, ch, cr);
        } else {
          dum.position.set(x, cb + ch * 0.5, z);
          dum.scale.set(cr, ch * 0.6, cr);
        }
        dum.rotation.set(0, (x * 0.7 + z * 0.3) % Math.PI, 0);
        dum.updateMatrix();
        mesh.setMatrixAt(k, dum.matrix);
        const f = (Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1,
          bse = gcol[gi].clone();
        bse.offsetHSL((f - 0.5) * 0.03, (f - 0.5) * 0.05, (f - 0.5) * 0.15);
        mesh.setColorAt(k, bse);
      });
      mesh.instanceColor.needsUpdate = true;
      mesh.instanceMatrix.needsUpdate = true;
    }
    foliage(leaves, blIdx, false);
    foliage(cones, cnIdx, true);
    trunks.instanceMatrix.needsUpdate = true;

    // theme
    function applyTheme() {
      const d = isDark();
      scene.background = d ? skyTex("#17313f", "#0d1a22") : skyTex("#a9d4ec", "#e9f3ec");
      scene.fog = new THREE.Fog(d ? 0x12232d : 0xdcebe4, size * 0.5, size * 1.4);
      sun.position.set(d ? -SH * 0.7 : SH * 0.8, SH * 0.95, d ? -SH * 0.4 : SH * 0.5);
      sun.color.set(d ? 0xbcd0ff : 0xfff2d8);
      sun.intensity = d ? 0.5 : 1.0;
      hemi.intensity = d ? 0.5 : 0.9;
      hemi.color.set(d ? 0x24364a : 0xffffff);
      hemi.groundColor.set(d ? 0x1c241e : 0x4a5a44);
      ground.material.color.set(d ? 0x44583a : 0x7d9a5e);
      backdrop.material.color.set(d ? 0x33402f : 0x89997b);
    }
    applyTheme();
    const mqDark = matchMedia("(prefers-color-scheme: dark)");
    mqDark.addEventListener("change", applyTheme);
    teardown.push(() => mqDark.removeEventListener("change", applyTheme));
    const themeObs = new MutationObserver(applyTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    teardown.push(() => themeObs.disconnect());

    function frame() {
      const d = O.meta.size_m * 0.52;
      camera.position.set(d * 0.72, d * 0.6, d * 0.95);
      controls!.target.set(0, 20, 0);
      controls!.update();
    }
    frame();

    // screening overlay: two colour modes, each with its own legend
    const dockEl = q(".tv-dock");
    const stressBtn = q(".tv-stress");
    const legendEl = q(".tv-legend");
    const legnoteEl = q(".tv-legnote");
    const countBtn = q(".tv-m-count");
    const critBtn = q(".tv-m-crit");
    let lastScreen = "count";
    const LEG: Record<string, { items: [string, string][]; title: string; note: string }> = {
      count: {
        items: [
          ["#f2c94c", "1 criterion"],
          ["#e07b39", "2 criteria"],
          ["#a8261b", "3–4 criteria"],
          ["#e6eaea", "Not flagged"],
        ],
        title: "Number of screening criteria met",
        note: "Darker = more criteria met. Not every criterion applies to every class (drought impact is not evaluated for buildings; water bodies and bridges are screened for flood exposure only).",
      },
      crit: {
        items: [
          ["#3F7F9C", "Flood exposure"],
          ["#C0693F", "Surface heat"],
          ["#7A9B76", "Low greenness"],
          ["#B0812A", "Drought impact"],
          ["#2F5F64", "Two or more criteria"],
          ["#e6eaea", "Not flagged"],
        ],
        title: "Screening criterion met",
        note: "One colour per criterion; objects that meet two or more share a single colour.",
      },
    };
    function drawLegend() {
      const L = LEG[mode];
      if (!L || !legendEl) return;
      legendEl.innerHTML =
        `<span class="tv-it" style="color:var(--tv-fg);font-weight:600">${L.title}</span>` +
        L.items
          .map(([c, t]) => `<div class="tv-it"><span class="tv-dot" style="background:${c}"></span>${t}</div>`)
          .join("");
      if (legnoteEl) legnoteEl.textContent = L.note;
      if (countBtn) countBtn.setAttribute("aria-pressed", String(mode === "count"));
      if (critBtn) critBtn.setAttribute("aria-pressed", String(mode === "crit"));
    }
    function setMode(m: string) {
      mode = m;
      if (m !== "real") lastScreen = m;
      if (stressBtn) stressBtn.setAttribute("aria-pressed", String(m !== "real"));
      if (dockEl) dockEl.hidden = m === "real";
      drawLegend();
      recolor();
    }
    if (stressBtn) stressBtn.onclick = () => setMode(mode === "real" ? lastScreen : "real");
    if (countBtn) countBtn.onclick = () => setMode("count");
    if (critBtn) critBtn.onclick = () => setMode("crit");
    const rb = q(".tv-rotate");
    if (rb) {
      if (reduce) rb.setAttribute("aria-pressed", "false");
      rb.onclick = () => {
        controls!.autoRotate = !controls!.autoRotate;
        rb.setAttribute("aria-pressed", String(controls!.autoRotate));
      };
    }
    const resetBtn = q(".tv-reset");
    if (resetBtn) resetBtn.onclick = frame;

    // pick
    const ray = new THREE.Raycaster(),
      ptr = new THREE.Vector2(),
      chip = q(".tv-chip");
    let mx = 0,
      my = 0,
      need = false;
    const CLSN = ["Building", "Vegetation object", "Pedestrian area", "Land-use area", "Water body", "Bridge"];
    const CRIT = (label: string, code: number) =>
      `${label}: ${code === 1 ? '<b style="color:#C0693F">met</b>' : code === 0 ? "not met" : "not applicable"}`;
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      ptr.x = (mx / rect.width) * 2 - 1;
      ptr.y = -(my / rect.height) * 2 + 1;
      need = true;
    };
    const onLeave = () => {
      if (chip) chip.style.opacity = "0";
    };
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerleave", onLeave);
    function pick() {
      need = false;
      if (!chip) return;
      ray.setFromCamera(ptr, camera);
      const hits = ray.intersectObjects([bMesh, gMesh, roads], false);
      if (!hits.length) {
        chip.style.opacity = "0";
        return;
      }
      const h = hits[0];
      if (h.object === roads) {
        const r = roadRecords[roads.geometry.attributes.oid.getX(h.face!.a)];
        const c = RC(r) || [-1, -1, -1, -1];
        const nm = nMet(c);
        const flag = nm > 0 ? `flagged · ${nm} ${nm > 1 ? "criteria" : "criterion"} met` : "not flagged";
        chip.innerHTML = `<b>Road segment${r.nm ? " · " + r.nm : ""}</b><small>${flag}, summer 2025<br>${CRIT("Flood exposure", c[0])} &nbsp; ${CRIT("Surface heat", c[1])}<br>${CRIT("Drought impact", c[2])} &nbsp; ${CRIT("Low greenness", c[3])}</small>`;
      } else {
        const oid = h.object.geometry.attributes.oid.getX(h.face!.a);
        const o = records[oid];
        const nm = nMet([o[3], o[4], o[5], o[6]]);
        const flag =
          o[2] === 1
            ? `flagged · ${nm} ${nm > 1 ? "criteria" : "criterion"} met`
            : ["not flagged", "flagged", "not assessed"][o[2]];
        chip.innerHTML = `<b>${CLSN[o[0]]}</b><small>${flag}, summer 2025<br>${CRIT("Flood exposure", o[3])} &nbsp; ${CRIT("Surface heat", o[4])}<br>${CRIT("Drought impact", o[5])} &nbsp; ${CRIT("Low greenness", o[6])}</small>`;
      }
      chip.style.left = mx + "px";
      chip.style.top = my + "px";
      chip.style.opacity = "1";
    }

    function resize() {
      if (!renderer) return;
      renderer.setSize(W(), H(), false);
      camera.aspect = W() / H();
      camera.updateProjectionMatrix();
    }
    ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();
    if (loadEl) loadEl.hidden = true;

    renderer.setAnimationLoop(() => {
      controls!.update();
      if (need) pick();
      renderer!.render(scene, camera);
    });
    teardown.push(() => {
      renderer!.domElement.removeEventListener("pointermove", onMove);
      renderer!.domElement.removeEventListener("pointerleave", onLeave);
    });
  })().catch((err) => {
    console.error("Turin viewer:", err);
    showError(
      "The 3D view could not be loaded. Reload the page (Ctrl+F5 or Cmd+Shift+R); if it still does not open, try another browser.",
    );
  });

  return () => {
    disposed = true;
    teardown.forEach((fn) => fn());
    if (renderer) {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.domElement.remove();
    }
    if (controls) controls.dispose();
    if (ro) ro.disconnect();
  };
}
