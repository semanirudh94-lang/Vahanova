"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CITY_CENTER } from "@/lib/geo";

const pin = (color) =>
  L.divIcon({
    className: "",
    html: `<div class="vp-marker vp-marker--pin" style="background:${color}"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

function useLeaflet(el, onClick) {
  const g = useRef({});
  const clickRef = useRef(onClick);
  clickRef.current = onClick;

  useEffect(() => {
    if (!el.current || g.current.map) return;
    const map = L.map(el.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);
    map.on("click", (e) => clickRef.current?.([Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5))]));
    g.current.map = map;
    setTimeout(() => map.invalidateSize(), 200);
    const onResize = () => map.invalidateSize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      map.remove();
      g.current = {};
    };
  }, []);

  return g;
}

export default function TrackMap({ from, to, route, fromLabel = "Provider base", toLabel = "Your location", clickable = false, height = "h-72 sm:h-96" }) {
  const el = useRef(null);
  const g = useLeaflet(el, clickable ? (p) => g.current.onChange?.(p) : null);
  const path = route && route.length > 1 ? route : null;

  useEffect(() => {
    const map = g.current.map;
    if (!map) return;
    if (g.current.layer) map.removeLayer(g.current.layer);
    const layer = L.layerGroup().addTo(map);
    g.current.layer = layer;
    const bounds = [];
    if (to) {
      L.marker(to, { icon: pin("#D9A441") }).bindTooltip(toLabel, { direction: "top" }).addTo(layer);
      bounds.push(to);
    }
    if (from) {
      L.marker(from, { icon: pin("#176E70") }).bindTooltip(fromLabel, { direction: "top" }).addTo(layer);
      bounds.push(from);
    }
    if (path) {
      L.polyline(path, { color: "#27877F", weight: 5, opacity: 0.9 }).addTo(layer);
      bounds.push(...path);
    }
    if (bounds.length > 1) map.fitBounds(L.latLngBounds(bounds).pad(0.15));
    else if (bounds.length === 1) map.setView(bounds[0], 15);
  }, [JSON.stringify(from), JSON.stringify(to), JSON.stringify(path), fromLabel, toLabel]);

  useEffect(() => {
    if (clickable && to && g.current.map) g.current.map.setView(to, 15);
  }, [clickable]);

  return <div ref={el} className={`vp-map ${height} w-full overflow-hidden rounded-2xl border border-navy-border`} />;
}

export function PinPicker({ point, onChange, center = CITY_CENTER, height = "h-56", emptyHint = "Tap the map where customers should find you." }) {
  const el = useRef(null);
  const g = useLeaflet(el, (p) => onChange(p));

  useEffect(() => {
    const map = g.current.map;
    if (!map) return;
    if (g.current.drag) map.removeLayer(g.current.drag);
    if (point) {
      const m = L.marker(point, { icon: pin("#176E70"), draggable: true }).addTo(map);
      m.on("dragend", () => {
        const p = m.getLatLng();
        onChange([Number(p.lat.toFixed(5)), Number(p.lng.toFixed(5))]);
      });
      map.setView(point, 15);
      g.current.drag = m;
    } else {
      map.setView(center, 13);
    }
  }, [JSON.stringify(point)]);

  return (
    <div>
      <div ref={el} className={`vp-map ${height} w-full overflow-hidden rounded-xl border border-navy-border`} />
      <p className="mt-2 text-xs text-gray-500">{point ? "Drag the pin or tap another spot to move it." : emptyHint}</p>
    </div>
  );
}
