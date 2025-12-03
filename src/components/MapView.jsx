import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import locations from "../data/locations.json";
const bounds = [
  [37.0, -123.5],  // Southwest corner
  [38.5, -121.5]   // Northeast corner
];

const iconUrls = {
  "Narcan Access": "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  "Emergency / Narcan Access": "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  "Harm Reduction / Health Center": "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  "Disposal Site": "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  Pharmacy: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-yellow.png",
};

function createIcon(category) {
  const url = iconUrls[category] || iconUrls["Narcan Access"];

  return new L.Icon({
    iconUrl: url,
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
}

export default function MapView() {
  return (
    <div
      style={{
        width: "100%",
        height: "600px",
        margin: "30px auto",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      }}
    >
      <MapContainer
        center={[37.80, -122.28]}
        zoom={11}
        minZoom={10}
        maxBounds={bounds}
        maxBoundsViscosity={1.0}
        style={{
          width: "100vw",
          height: "100%",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap"
        />

        {locations.map((loc, i) => (
          <Marker
            key={i}
            position={[loc.lat, loc.lng]}
            icon={createIcon(loc.category)}
          >
            <Popup>
              <strong>{loc.name}</strong>
              <br />
              {loc.category}
              <br />
              {loc.address}
              <br />
              {loc.website && (
                <a href={loc.website} target="_blank">
                  Website
                </a>
              )}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
