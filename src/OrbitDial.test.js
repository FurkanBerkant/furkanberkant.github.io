import React from "react";
import ReactDOM from "react-dom";
import {act} from "react-dom/test-utils";
import {
  OrbitDial,
  angleDelta,
  atPointer,
  destination,
  rim,
  spinEnd
} from "./OrbitDial";

it("crosses the 180 degree seam in either direction without flipping", () => {
  expect(angleDelta(179, -179)).toBe(2);
  expect(angleDelta(-179, 179)).toBe(-2);
});
it("takes the shortest route to the marker, even after multiple turns", () => {
  for (const from of [-1571, 0, 45, 720]) {
    for (const id of rim) {
      const to = destination(from, id);
      expect(atPointer(to)).toBe(id);
      expect(Math.abs(to - from)).toBeLessThanOrEqual(180);
    }
  }
  expect(spinEnd(18, 0)).toBe(0);
  expect(spinEnd(18, 0.3)).toBe(60);
  expect(spinEnd(0, -10)).toBe(-120);
});
it("supports icon, keyboard and drag selection without motion", () => {
  const root = document.createElement("div");
  document.body.appendChild(root);
  function Demo() {
    const [selected, setSelected] = React.useState("java");
    return (
      <OrbitDial selected={selected} onSelect={setSelected} tr reducedMotion />
    );
  }
  act(() => {
    ReactDOM.render(<Demo />, root);
  });
  const wheel = root.firstChild;
  const active = () => root.querySelector('[aria-pressed="true"]');
  const key = key =>
    act(() => {
      active().dispatchEvent(
        new KeyboardEvent("keydown", {bubbles: true, key})
      );
    });
  expect(
    root.querySelectorAll('button[aria-label] img[src$=".svg"]')
  ).toHaveLength(7);
  key("ArrowRight");
  expect(active().dataset.id).toBe("spring");
  expect(document.activeElement).toBe(active());
  key("Home");
  expect(active().dataset.id).toBe("java");
  wheel.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    width: 200,
    height: 200
  });
  function send(type, clientX, clientY) {
    act(() => {
      wheel.dispatchEvent(
        new MouseEvent(type, {clientX, clientY, bubbles: true, button: 0})
      );
    });
  }
  send("pointerdown", 100, 12);
  send("pointermove", 22, 55);
  send("pointerup", 22, 55);
  expect(active().dataset.id).toBe("postgresql");
  act(() => {
    root.querySelector('[data-id="redis"]').click();
  });
  expect(active().dataset.id).toBe("redis");
  act(() => {
    ReactDOM.unmountComponentAtNode(root);
  });
  root.remove();
});
