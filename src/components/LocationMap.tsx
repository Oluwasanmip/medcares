"use client";
import { useEffect, useRef, useState } from "react";
import { LocateFixed, MapPin, SquareArrowOutUpRight } from "lucide-react";

export function LocationMap() {
  const [point, setPoint] = useState<{ lat: number; lon: number } | null>(null);
  const [message, setMessage] = useState("");
  const [tracking, setTracking] = useState(false);
  const watch = useRef<number | null>(null);
  const last = useRef(0);
  const stop = () => {
    if (watch.current !== null) navigator.geolocation.clearWatch(watch.current);
    watch.current = null; setTracking(false); setPoint(null); setMessage("Location sharing stopped.");
  };
  useEffect(() => () => { if (watch.current !== null) navigator.geolocation.clearWatch(watch.current); }, []);
  const locate = () => {
    if (!navigator.geolocation) { setMessage("Location is unavailable in this browser."); return; }
    setTracking(true); setMessage("Waiting for your browser’s location permission.");
    watch.current = navigator.geolocation.watchPosition(pos => {
      if (Date.now() - last.current < 15000 && last.current !== 0) return;
      last.current = Date.now();
      setPoint({ lat: Number(pos.coords.latitude.toFixed(3)), lon: Number(pos.coords.longitude.toFixed(3)) });
      setMessage("Map follows your approximate location.");
    }, () => {
      if (watch.current !== null) navigator.geolocation.clearWatch(watch.current);
      watch.current = null; setTracking(false); setMessage("Location could not be accessed. Check browser permissions or explore the map manually.");
    }, { enableHighAccuracy: false, maximumAge: 15000, timeout: 15000 });
  };
  const bbox = point ? [point.lon-.025, point.lat-.015, point.lon+.025, point.lat+.015].join(",") : "-0.155,51.505,-0.095,51.535";
  const src = "https://www.openstreetmap.org/export/embed.html?bbox=" + encodeURIComponent(bbox) + "&layer=map&marker=" + encodeURIComponent(point ? point.lat + "," + point.lon : "51.520,-0.125");
  return <div className="location-map">
    <div className="map-frame"><iframe title="Interactive OpenStreetMap" src={src} loading="lazy" referrerPolicy="no-referrer" /></div>
    <div className="map-controls">
      <div><p className="editorial-kicker">INTERACTIVE MAP</p><h2>Meridian Campus area</h2></div>
      <button type="button" className="care-primary" onClick={tracking ? stop : locate}><LocateFixed size={18}/>{tracking ? "Stop location sharing" : "Use my location"}</button>
    </div>
    <p className="t-caption text-muted" aria-live="polite">{message || "The map shows central London for orientation. Using your location shares approximate coordinates with OpenStreetMap."}</p>
    <a className="editorial-link" href={point ? "https://www.openstreetmap.org/?mlat="+point.lat+"&mlon="+point.lon+"#map=14/"+point.lat+"/"+point.lon : "https://www.openstreetmap.org/"} target="_blank" rel="noreferrer"><MapPin size={17}/> Open larger map <SquareArrowOutUpRight size={16}/></a>
  </div>;
}


