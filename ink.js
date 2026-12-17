// Ink wipe: a black field with a torn brush edge sweeping across an element.
// "cover" inks the element in reading direction; "uncover" pulls the ink off the same way.
// The torn fringe rides the hard edge and leaves the element completely before the end.
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TEX = 'url("assets/tex/ink-v.png")';

  function makeLayer(host) {
    let el = host.querySelector(":scope > .ink-wipe");
    if (!el) {
      el = document.createElement("div");
      el.className = "ink-wipe";
      el.setAttribute("aria-hidden", "true");
      Object.assign(el.style, {
        position: "absolute", inset: "0", zIndex: "20", background: "#0b0b0b", pointerEvents: "none"
      });
      host.appendChild(el);
    }
    return el;
  }

  function setMask(el, p, mode, back) {
    const w = el.clientWidth || 1;
    const fw = Math.max(80, w * 0.22);          // fringe width
    const edge = -fw + p * (w + 2 * fw);         // hard edge, from left (or right when back)
    let grad, tx;
    if (mode === "cover") {
      // ink fills [0, edge]; fringe reaches ahead of the edge
      grad = `linear-gradient(${back ? 270 : 90}deg, #000 0 ${edge}px, transparent ${edge}px)`;
      tx = back ? w - edge - fw : edge;
    } else {
      // ink fills [edge, w]; fringe trails behind the edge
      grad = `linear-gradient(${back ? 270 : 90}deg, transparent 0 ${edge}px, #000 ${edge}px)`;
      tx = back ? w - edge : edge - fw;
    }
    const val = `${TEX} ${tx}px 50% / ${fw}px 140% no-repeat, ${grad}`;
    el.style.webkitMask = val;
    el.style.mask = val;
  }

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const easeIn = (t) => t * t;

  window.inkWipe = function (host, mode, dur = 620, back = false) {
    const el = makeLayer(host);
    el.style.display = "block";
    if (reduce) {
      el.style.mask = el.style.webkitMask = "none";
      el.style.display = mode === "cover" ? "block" : "none";
      return Promise.resolve();
    }
    return new Promise((res) => {
      const t0 = performance.now();
      const f = mode === "cover" ? easeIn : ease;
      let done = false;
      const finish = () => {
        if (done) return; done = true;
        setMask(el, 1, mode, back);
        if (mode === "uncover") el.style.display = "none";
        res();
      };
      // never leave content inked over if frames are throttled (background tab, slow device)
      setTimeout(finish, dur + 250);
      (function step(now) {
        if (done) return;
        const t = Math.min(1, (now - t0) / dur);
        setMask(el, f(t), mode, back);
        if (t < 1) requestAnimationFrame(step); else finish();
      })(t0);
    });
  };
})();
