export const STORAGE_KEY = "farm_mvp_fields_v1";

// Wklej tu swój klucz MapTiler (albo zostaw pusty)
export const MAPTILER_KEY = "";

// Styl satelitarny MapTiler (jeśli masz key)
export const MAPTILER_SAT_STYLE = MAPTILER_KEY
  ? `https://api.maptiler.com/maps/satellite/style.json?key=${MAPTILER_KEY}`
  : null;

// Fallback (żeby działało bez klucza)
export const FALLBACK_STYLE = "https://tiles.openfreemap.org/styles/bright";

// Startowa pozycja mapy
export const DEFAULT_CENTER = [21.0122, 52.2297]; // [lng, lat]
export const DEFAULT_ZOOM = 14;
