// Interactive two-point box. Handles work with pointer, touch and arrow keys.
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const meet = (p, q, r, s) => {
    const d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]);
    if (Math.abs(d) < 1e-6) return null;
    const a = p[0] * q[1] - p[1] * q[0], b = r[0] * s[1] - r[1] * s[0];
    return [(a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d, (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d];
  };
  const along = (p, v, t) => [p[0] + (v[0] - p[0]) * t, p[1] + (v[1] - p[1]) * t];

  document.querySelectorAll("[data-box]").forEach((fig) => {
    const svg = fig.querySelector("svg"), out = fig.querySelector("output");
    const s = { h: 130, v1: 40, v2: 600, x: 300, y: 270, half: 65 };
    const lines = document.createElementNS(NS, "g");
    svg.append(lines);

    const handle = (label, move, tag = "") => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "handle");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", label);
      g.innerHTML = '<circle r="24" fill="transparent"/><circle class="halo" r="13" fill="#a4dded" stroke="#0b5c86" stroke-width="1.5"/><circle r="4" fill="#17203a"/>' + `<text y="-22" text-anchor="middle" font-size="17" fill="#17203a">${tag}</text>`;
      g.addEventListener("pointerdown", (e) => { g.setPointerCapture(e.pointerId); e.preventDefault(); g.focus({ preventScroll: true }); });
      g.addEventListener("pointermove", (e) => {
        if (!g.hasPointerCapture(e.pointerId)) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        move(p.x, p.y); draw();
      });
      g.addEventListener("keydown", (e) => {
        const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
        if (!step) return;
        e.preventDefault();
        const [x, y] = g.at; move(x + step[0], y + step[1]); draw();
      });
      svg.append(g);
      return g;
    };
    const setH = (y) => { s.h = clamp(y, 30, 390); };
    const v1 = handle("Point de fuite V1. Flèches pour le déplacer.", (x, y) => { s.v1 = clamp(x, 24, s.x - 90); setH(y); }, "V1");
    const v2 = handle("Point de fuite V2. Flèches pour le déplacer.", (x, y) => { s.v2 = clamp(x, s.x + 90, 616); setH(y); }, "V2");
    const edge = handle("Arête proche de la boîte. Flèches pour la déplacer.", (x, y) => { s.x = clamp(x, s.v1 + 90, s.v2 - 90); s.y = clamp(y, 80, 340); });

    const place = (g, x, y) => { g.at = [x, y]; g.setAttribute("transform", `translate(${x} ${y})`); };
    const ln = (p, q, kind) => {
      const st = { edge: 'stroke="#17203a" stroke-width="3"', near: 'stroke="#17203a" stroke-width="4.5"', guide: 'stroke="#6fc3da" stroke-width="1.6"', hidden: 'stroke="#b3261e" stroke-width="1.8" stroke-dasharray="5 5"', horizon: 'stroke="#0b5c86" stroke-width="2"' }[kind];
      return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke-linecap="round" ${st}/>`;
    };
    function draw() {
      const V1 = [s.v1, s.h], V2 = [s.v2, s.h];
      const A = [s.x, s.y - s.half], B = [s.x, s.y + s.half], t = 0.34;
      const C = along(A, V1, t), D = along(B, V1, t), E = along(A, V2, t), F = along(B, V2, t);
      // When a face lies on the horizon it is seen edge-on: its far corner is on the horizon too.
      let G = meet(C, V2, E, V1), J = meet(D, V2, F, V1);
      if (!G) G = [J[0], s.h];
      if (!J) J = [G[0], s.h];
      const top = A[1] > s.h + 0.5, under = B[1] < s.h - 0.5;
      lines.innerHTML =
        ln([0, s.h], [640, s.h], "horizon") +
        [[A, V1], [B, V1], [A, V2], [B, V2], [C, V2], [E, V1], [D, V2], [F, V1]].map((l) => ln(...l, "guide")).join("") +
        ln(C, G, top ? "edge" : "hidden") + ln(E, G, top ? "edge" : "hidden") +
        ln(D, J, under ? "edge" : "hidden") + ln(F, J, under ? "edge" : "hidden") + ln(G, J, "hidden") +
        [[A, C], [B, D], [A, E], [B, F], [C, D], [E, F]].map((l) => ln(...l, "edge")).join("") + ln(A, B, "near");
      place(v1, ...V1); place(v2, ...V2); place(edge, s.x, s.y);
      const text = top ? "La boîte est sous l’horizon : on voit le dessus." : under ? "La boîte est au-dessus de l’horizon : on voit le dessous." : "L’horizon traverse la boîte : ni dessus, ni dessous.";
      if (out.textContent !== text) out.textContent = text;
    }
    draw();
  });
})();
