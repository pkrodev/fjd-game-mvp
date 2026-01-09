import { MAPTILER_KEY } from "./config.js";
import { saveSnapshot, loadSnapshot, clearSnapshot } from "./storage.js";

export function bindUI({ map, draw, setMode }) {
  const statusEl = document.getElementById("status");
  const hintEl = document.getElementById("hint");
  const countEl = document.getElementById("count");

  const btnPolygon = document.getElementById("btnPolygon");
  const btnSelect = document.getElementById("btnSelect");
  const btnDeleteSel = document.getElementById("btnDeleteSel");
  const btnClear = document.getElementById("btnClear");
  const btnGo = document.getElementById("btnGo");

  const latInput = document.getElementById("lat");
  const lngInput = document.getElementById("lng");

  function setStatus(mode) {
    statusEl.textContent = `Tryb: ${mode}`;
  }

  function updateCount(snapshot) {
    const polygons = (snapshot || []).filter(f => f?.geometry?.type === "Polygon").length;
    countEl.textContent = String(polygons);
  }

  function persist() {
    const snapshot = draw.getSnapshot();
    saveSnapshot(snapshot);
    updateCount(snapshot);
  }

  function restore() {
    const snapshot = loadSnapshot();
    if (snapshot?.length) {
      draw.clear();
      draw.addFeatures(snapshot);
      updateCount(snapshot);
    } else {
      updateCount([]);
    }
  }

  // Zmiany rysunku => auto-zapis
  draw.on("change", () => persist());

  // Przyciski trybów
  btnPolygon.onclick = () => { setMode("polygon"); setStatus("polygon"); };
  btnSelect.onclick = () => { setMode("select"); setStatus("select"); };
  btnDeleteSel.onclick = () => { setMode("delete-selection"); setStatus("delete-selection"); };

  btnClear.onclick = () => {
    if (!confirm("Usunąć wszystkie pola?")) return;
    draw.clear();
    clearSnapshot();
    updateCount([]);
    setMode("select");
    setStatus("select");
  };

  // Skok do lat/lng
  btnGo.onclick = () => {
    const lat = parseFloat((latInput.value || "").replace(",", "."));
    const lng = parseFloat((lngInput.value || "").replace(",", "."));
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      map.flyTo({ center: [lng, lat], zoom: 16 });
    }
  };

  // Hint
  hintEl.textContent = MAPTILER_KEY
    ? "Satelita włączona. Rysuj pola jako poligony."
    : "Brak klucza MapTiler → działa styl zastępczy. Wklej klucz, aby mieć satelitę.";

  // Start
  restore();
  setMode("select");
  setStatus("select");
}
