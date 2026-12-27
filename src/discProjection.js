import frames from "./filmFrames";
// Smooth out fast native scroll snaps. A deliberate jump can skip chapters.
export function approach(now, goal, seconds) {
  const gap = goal - now;
  const abs = Math.abs(gap);
  if (abs < 0.001) return goal;
  const advance =
    Math.max(0, seconds) *
    Math.min(3.7, 0.94 + 1.9 * Math.max(0, abs - 0.85), 9 * abs);
  return now + Math.sign(gap) * Math.min(abs, advance);
}

// One camera track, scrubbed in either direction. Only decode a moving window.
export function makeProjector(root, still) {
  const light = window.innerWidth <= 720;
  const saveData = navigator.connection?.saveData;
  const limit = light ? 16 : 44;
  const parallel = light ? 3 : 6;
  const isKeyframe = i => i % 40 === 0;

  const film = root.querySelector(".film");
  const surface = document.createElement("canvas");
  const ctx = window.CanvasRenderingContext2D && surface.getContext("2d");
  film.replaceChildren(surface);
  const ready = new Map(),
    pending = new Set(),
    missing = new Set();
  let wanted = 0,
    shown = -1,
    dir = 1,
    closed = false,
    lastSolid = "",
    queue = [];
  const display = () => {
    if (closed) return;
    let best = -1;
    for (const i of ready.keys()) {
      if (best < 0 || Math.abs(i - wanted) < Math.abs(best - wanted)) best = i;
    }
    if (!wanted) best = 0;
    if (best < 0 || best === shown || (still && best !== wanted)) return;
    if (best && !ready.has(best)) return;
    if (best && !ctx) film.replaceChildren(ready.get(best));
    if (best && ctx) {
      const image = ready.get(best);
      if (image.naturalWidth > surface.width) {
        surface.width = image.naturalWidth;
        surface.height = image.naturalHeight;
      }
      ctx.globalCompositeOperation = "copy";
      ctx.drawImage(image, 0, 0, surface.width, surface.height);
    }
    const solid = String(Math.min(1, best / 3));
    if (solid !== lastSolid) {
      root.style.setProperty("--solid", solid);
      lastSolid = solid;
    }
    film.dataset.frame = String(best);
    shown = best;
  };
  function requestFrame(i) {
    const im = new Image();
    im.alt = "";
    im.draggable = false;
    pending.add(i);
    im.onload = async () => {
      try {
        if (im.decode) await im.decode();
      } catch {}
      if (closed) return;
      ready.set(i, im);
      pending.delete(i);
      display();
      while (ready.size > limit) {
        let far = -1;
        for (const k of ready.keys())
          if (
            k !== shown &&
            !isKeyframe(k) &&
            (far < 0 || Math.abs(k - wanted) > Math.abs(far - wanted))
          )
            far = k;
        if (far < 0) break;
        ready.delete(far);
      }
      fill();
    };
    im.onerror = () => {
      pending.delete(i);
      missing.add(i);
      if (i === 120) film.dataset.unavailable = "true";
      fill();
    };
    im.src = frames[i];
  }
  const fill = () => {
    while (!closed && pending.size < parallel && queue.length) {
      const i = queue.shift();
      if (
        i < 1 ||
        i >= frames.length ||
        missing.has(i) ||
        ready.has(i) ||
        pending.has(i)
      )
        continue;
      requestFrame(i);
    }
  };
  return {
    draw(p) {
      const next = saveData ? Math.round(p) * 40 : Math.round(40 * p);
      if (next === wanted && shown !== -1) return;
      if (next !== wanted) dir = next > wanted ? 1 : -1;
      wanted = next;
      queue = [wanted];
      if (wanted && !still && !saveData) {
        for (let n = 1; n <= (light ? 3 : 8); n++) {
          queue.push(wanted + dir * n);
          if (n < 5 || (wanted % 40 === 0 && n < 7))
            queue.push(wanted - dir * n);
        }
      }
      display();
      fill();
    },
    dispose() {
      closed = true;
      ready.clear();
      film.replaceChildren();
      delete film.dataset.frame;
      delete film.dataset.unavailable;
      root.style.removeProperty("--solid");
    }
  };
}
