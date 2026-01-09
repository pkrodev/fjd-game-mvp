import {
  MAPTILER_SAT_STYLE,
  FALLBACK_STYLE,
  DEFAULT_CENTER,
  DEFAULT_ZOOM
} from "./config.js";

export function initMap() {
  const map = new maplibregl.Map({
    container: "map",
    style: MAPTILER_SAT_STYLE || FALLBACK_STYLE,
    center: DEFAULT_CENTER,
    zoom: DEFAULT_ZOOM
  });

  map.addControl(new maplibregl.NavigationControl(), "top-right");
  return map;
}
