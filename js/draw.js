// Uwaga: MaplibreTerradrawControl pochodzi z UMD (global) załadowanego w index.html

export function initDraw(map) {
  const drawControl = new MaplibreTerradrawControl.MaplibreTerradrawControl({
    modes: ["polygon", "select", "delete-selection", "delete"],
    open: true
  });

  map.addControl(drawControl, "top-left");

  const draw = drawControl.getTerraDrawInstance();

  function setMode(mode) {
    draw.setMode(mode);
  }

  return { draw, setMode };
}
