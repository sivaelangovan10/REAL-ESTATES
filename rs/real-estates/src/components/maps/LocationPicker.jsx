
import { useState, useEffect } from 'react';

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents
} from 'react-leaflet';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icons in Vite
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Default position: Chennai
const DEFAULT_POSITION = [13.0827, 80.2707];

// Move map when the selected position changes
function MapUpdater({ position }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 15);
  }, [position, map]);

  return null;
}

// Handle manual map clicks
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect({
        lat: event.latlng.lat,
        lng: event.latlng.lng
      });
    }
  });

  return null;
}

export default function LocationPicker({
  address = '',
  initialPosition,
  onLocationSelect
}) {
  const [position, setPosition] = useState(
    initialPosition || DEFAULT_POSITION
  );

  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');
  const [foundAddress, setFoundAddress] = useState('');

  // Load saved coordinates when editing a property
  useEffect(() => {
    if (
      initialPosition &&
      initialPosition.length === 2 &&
      initialPosition.every(Number.isFinite)
    ) {
      setPosition(initialPosition);
    }
  }, [initialPosition]);

  // Update selected location
  function handleSelect(location) {
    const newPosition = [location.lat, location.lng];

    setPosition(newPosition);
    setError('');

    onLocationSelect?.({
      lat: location.lat,
      lng: location.lng
    });
  }

  // Search address using OpenStreetMap Nominatim
  async function searchAddress() {
    if (!address.trim()) {
      setError('Please enter a property address first.');
      return;
    }

    setSearching(true);
    setError('');

    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(address)}`;

      const response = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          'Accept-Language': 'en'
        }
      });

      if (!response.ok) {
        throw new Error('Address search failed. Please try again.');
      }

      const results = await response.json();

      if (!results.length) {
        setError(
          'Address not found. Try entering a more complete address.'
        );
        return;
      }

      const result = results[0];

      const location = {
        lat: Number(result.lat),
        lng: Number(result.lon)
      };

      handleSelect(location);
      setFoundAddress(result.display_name);
    } catch (err) {
      setError(err.message || 'Unable to search this address.');
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="location-picker space-y-4">

      <div className="location-picker-header">
        <h3 className="text-lg font-semibold">
          Property Map Location
        </h3>

        <p className="text-sm text-gray-500">
          Search the property address to display its location on the map.
        </p>
      </div>

      {/* ADDRESS SEARCH */}
      <div className="flex flex-col gap-3 sm:flex-row">

        <button
          type="button"
          onClick={searchAddress}
          disabled={searching || !address.trim()}
          className="rounded-lg bg-[#7D6430] px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {searching ? 'Searching...' : 'Search Address'}
        </button>

      </div>

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}

      {foundAddress && (
        <p className="text-sm text-green-700">
          Location found: {foundAddress}
        </p>
      )}

      {/* MAP */}
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{
          height: '400px',
          width: '100%',
          borderRadius: '12px',
          zIndex: 1
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater position={position} />

        <MapClickHandler
          onLocationSelect={handleSelect}
        />

        <Marker position={position}>
          <Popup>
            Selected Property Location
          </Popup>
        </Marker>
      </MapContainer>

      {/* COORDINATES */}
      <div className="grid grid-cols-2 gap-4 rounded-lg bg-gray-100 p-4">

        <div>
          <span className="block text-xs text-gray-500">
            Latitude
          </span>

          <strong className="text-sm">
            {position[0].toFixed(6)}
          </strong>
        </div>

        <div>
          <span className="block text-xs text-gray-500">
            Longitude
          </span>

          <strong className="text-sm">
            {position[1].toFixed(6)}
          </strong>
        </div>

      </div>

      <p className="text-xs text-gray-500">
        Search the address first. You can also click anywhere on the map
        to adjust the property marker.
      </p>

    </div>
  );
}
