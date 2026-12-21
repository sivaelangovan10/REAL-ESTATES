
import L from 'leaflet';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const propertyIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function PropertyLocationMap({ property }) {
  const coordinates = property.location?.coordinates;

  const lat = Number(coordinates?.lat);
  const lng = Number(coordinates?.lng);

  const hasCoordinates =
    coordinates?.lat !== undefined &&
    coordinates?.lat !== null &&
    coordinates?.lng !== undefined &&
    coordinates?.lng !== null &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180;

  const address = [
    property.location?.address,
    property.location?.area,
    property.location?.city,
    property.location?.country,
  ].filter(Boolean).join(', ');

  if (!hasCoordinates) {
    return (
      <div className="mt-6 rounded-xl border border-line bg-stone-50 p-8 text-center">
        <p className="font-medium">Map location unavailable</p>
        <p className="mt-2 text-sm text-stone">
          {address || 'The property location has not been added yet.'}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line">
      <MapContainer
        key={`${lat}-${lng}`}
        center={[lat, lng]}
        zoom={15}
        scrollWheelZoom={false}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[lat, lng]} icon={propertyIcon}>
          <Popup>
            <div>
              <strong>{property.title}</strong>
              <p>{address}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      <div className="bg-white px-4 py-3">
        <p className="text-sm font-medium">Property location</p>
        <p className="mt-1 text-sm text-stone">{address}</p>
        <a
          href={`https://www.google.com/maps?q=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm font-medium text-gold-deep hover:underline"
        >
          Get directions
        </a>
      </div>
    </div>
  );
}
