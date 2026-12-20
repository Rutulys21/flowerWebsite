import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Leaflet icon taisymas (Vite problema)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const NAMAI = {
  lat: 55.372329,
  lng: 23.118362,
  adresas: "Vilties g. 15, Raseiniai",
};

function Marsrutas({ userCoords, routeRef }) {
  const map = useMap();

  useEffect(() => {
    if (!userCoords) return;

    if (routeRef.current) {
      routeRef.current.remove();
    }

    const url = `https://router.project-osrm.org/route/v1/driving/${userCoords.lng},${userCoords.lat};${NAMAI.lng},${NAMAI.lat}?overview=full&geometries=geojson`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.routes && data.routes.length > 0) {
          const geojson = data.routes[0].geometry;
          const polyline = L.geoJSON(geojson, {
            style: { color: "#7c3aed", weight: 4, opacity: 0.8 },
          }).addTo(map);

          routeRef.current = polyline;

          map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
        }
      })
      .catch(() => {});
  }, [map, routeRef, userCoords]);

  return null;
}

const ZemelapisWidget = () => {
  const [userCoords, setUserCoords] = useState(null);
  const [statusas, setStatusas] = useState("");
  const [kraunama, setKraunama] = useState(false);
  const routeRef = useRef(null);

  const rodytiKelia = () => {
    if (!navigator.geolocation) {
      setStatusas("Jūsų naršyklė nepalaiko geolokacijos.");
      return;
    }
    setKraunama(true);
    setStatusas("Nustatoma jūsų vieta...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setStatusas("Maršrutas nubraižytas");
        setKraunama(false);
      },
      () => {
        setStatusas(
          "Nepavyko gauti jūsų vietos. Patikrinkite naršyklės leidimus.",
        );
        setKraunama(false);
      },
    );
  };

  const userIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    className: "user-marker",
  });

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold text-gray-700 mb-2">Mūsų vieta</h2>
      <p className="text-sm text-gray-400 mb-3">
        Spustelėkite mygtuką ir pamatykite kelią nuo jūsų namų.
      </p>

      {/* Žemėlapis */}
      <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-3">
        <MapContainer
          center={[NAMAI.lat, NAMAI.lng]}
          zoom={13}
          style={{ height: "380px", width: "100%" }}
        >
          <TileLayer
            attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Parduotuvės markeris */}
          <Marker position={[NAMAI.lat, NAMAI.lng]}>
            <Popup>
              <strong>{NAMAI.adresas}</strong>
            </Popup>
          </Marker>

          {/* Vartotojo markeris */}
          {userCoords && (
            <Marker position={[userCoords.lat, userCoords.lng]} icon={userIcon}>
              <Popup>Jūsų vieta</Popup>
            </Marker>
          )}

          {/* Maršrutas */}
          <Marsrutas userCoords={userCoords} routeRef={routeRef} />
        </MapContainer>
      </div>

      {/* Mygtukas */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={rodytiKelia}
          disabled={kraunama}
          className="px-4 py-2 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 disabled:opacity-50 transition-colors"
        >
          {kraunama ? "Kraunama..." : "Rodyti kelią iki parduotuvės"}
        </button>
        {statusas && <span className="text-xs text-gray-500">{statusas}</span>}
      </div>
    </div>
  );
};

export default ZemelapisWidget;
