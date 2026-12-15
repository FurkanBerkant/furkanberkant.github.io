import React from "react";
import {technologies} from "./portfolioData";

export const rim = [
  "spring",
  "postgresql",
  "redis",
  "docker",
  "kubernetes",
  "grafana"
];

const step = 360 / rim.length;
const mod = (x, m) => ((x % m) + m) % m;
export const angleDelta = (a, b) => mod(b - a + 180, 360) - 180;
export const atPointer = angle =>
  rim[mod(Math.round(-angle / step), rim.length)];
export function destination(angle, id) {
  const target = !rim.includes(id) ? 0 : -rim.indexOf(id) * step;
  return angle + angleDelta(angle, target);
}
export function spinEnd(position, velocity) {
  const extra = Math.max(-112, Math.min(112, velocity * 142));
  return step * Math.round((position + extra) / step);
}
// Express positions as fractions of the visible ellipse. Moving only the
// button centers keeps the colored SVGs upright at every angular position.
export function OrbitDial({selected, onSelect, tr, reducedMotion}) {
  const ids = [rim.includes(selected) ? "java" : selected, ...rim];
  const wheel = React.useRef(null);
  const nodes = React.useRef([]);
  const angle = React.useRef(destination(0, selected));
  const motion = React.useRef(null);
  const pointer = React.useRef(null);
  const ignore = React.useRef(false);
  const paint = React.useCallback(deg => {
    angle.current = deg;
    wheel.current.style.setProperty("--rotation", deg + "deg");
    for (let i = 1; i < nodes.current.length; i++) {
      const b = nodes.current[i];
      if (!b) continue;
      const a = ((deg + (i - 1) * step) * Math.PI) / 180;
      b.style.setProperty("--x", Math.sin(a) * 32.41 + "%");
      b.style.setProperty("--y", -Math.cos(a) * 32.41 + "%");
    }
  }, []);
  const stop = React.useCallback(() => {
    cancelAnimationFrame(motion.current);
    motion.current = null;
  }, []);
  React.useLayoutEffect(() => {
    paint(angle.current);
    return stop;
  }, [paint, stop]);
  const internal = React.useRef(null);
  React.useLayoutEffect(() => {
    if (reducedMotion || internal.current !== selected) {
      stop();
      paint(destination(angle.current, selected));
    }
    internal.current = selected;
  }, [selected, reducedMotion, paint, stop]);
  function settle(to, id) {
    stop();
    const start = angle.current;
    const delta = to - start;
    internal.current = id;
    onSelect(id);
    if (reducedMotion || Math.abs(delta) < 0.3) {
      paint(to);
      return;
    }
    const duration = 460 + Math.min(300, Math.abs(delta) * 1.45);
    const begin = performance.now();
    const tick = now => {
      const t = Math.min(1, Math.max(0, (now - begin) / duration));
      const u = 1 - t;
      // A shallow overshoot is damped over the final part of the travel.
      paint(to - delta * u * u * (1 - 1.44 * t));
      if (t < 1) motion.current = requestAnimationFrame(tick);
      else motion.current = null;
    };
    motion.current = requestAnimationFrame(tick);
  }
  function choose(id) {
    settle(destination(angle.current, id), id);
  }
  function polar(e, rect) {
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    return Math.hypot(x, y) < 0.115 ? null : (Math.atan2(y, x) * 180) / Math.PI;
  }
  function down(e) {
    if (e.isPrimary === false || e.button !== 0 || pointer.current) return;
    ignore.current = false;
    const rect = wheel.current.getBoundingClientRect();
    const start = polar(e, rect);
    if (start === null) return;
    const node = e.target.closest("button") || wheel.current;
    node.setPointerCapture?.(e.pointerId);
    pointer.current = {
      id: e.pointerId,
      rect,
      node,
      start,
      x: e.clientX,
      y: e.clientY,
      last: e.timeStamp,
      speed: 0,
      dragging: false
    };
  }
  function move(e) {
    const p = pointer.current;
    if (!p || e.pointerId !== p.id) return;
    if (!p.dragging && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 5) return;
    if (!p.dragging) {
      stop();
      p.dragging = true;
      wheel.current.dataset.moving = "true";
    }
    const a = polar(e, p.rect);
    if (a !== null && p.start !== null) {
      const d = angleDelta(p.start, a),
        dt = Math.max(8, e.timeStamp - p.last);
      p.speed = dt > 95 ? 0 : 0.55 * p.speed + (0.45 * d) / dt;
      paint(angle.current + d);
    }
    p.start = a;
    p.last = e.timeStamp;
  }
  function release(e, cancel = false) {
    const p = pointer.current;
    if (!p || e.pointerId !== p.id) return;
    pointer.current = null;
    delete wheel.current.dataset.moving;
    if (p.node.hasPointerCapture?.(p.id)) p.node.releasePointerCapture(p.id);
    if (!p.dragging) return;
    ignore.current = true;
    const speed =
      e.timeStamp - p.last > 86 || reducedMotion || cancel ? 0 : p.speed;
    const target = spinEnd(angle.current, speed);
    settle(target, atPointer(target));
  }
  function key(e) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const index = ids.indexOf(selected);
    const id =
      e.key === "Home"
        ? ids[0]
        : e.key === "End"
        ? rim[rim.length - 1]
        : ids[mod(index + (e.key === "ArrowRight" ? 1 : -1), ids.length)];
    choose(id);
    nodes.current[ids.indexOf(id)].focus({preventScroll: true});
  }
  return (
    <div
      className="dial-select"
      ref={wheel}
      role="group"
      aria-label={tr ? "Teknoloji kadranı" : "Technology dial"}
      onKeyDown={key}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={e => release(e, true)}
      onLostPointerCapture={e => release(e, true)}
    >
      <div aria-hidden="true" className="orbit-track" />
      <span className="orbit-marker" aria-hidden="true" />
      {ids.map((id, i) => (
        <button
          type="button"
          key={id}
          ref={b => (nodes.current[i] = b)}
          data-id={id}
          title={technologies[id].name}
          aria-label={technologies[id].name}
          aria-pressed={id === selected}
          onClick={e => {
            if (ignore.current && e.detail !== 0) {
              ignore.current = false;
              return;
            }
            choose(id);
          }}
        >
          <img src={technologies[id].icon} alt="" draggable="false" />
        </button>
      ))}
    </div>
  );
}
