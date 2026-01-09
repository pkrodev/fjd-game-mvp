import { initMap } from "./map.js";
import { initDraw } from "./draw.js";
import { bindUI } from "./ui.js";

const map = initMap();

map.on("load", () => {
  const { draw, setMode } = initDraw(map);
  bindUI({ map, draw, setMode });
});
