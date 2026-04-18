import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { ServiceCenter } from '../types';

// Use CDN URLs for leaflet default icon to avoid asset and type issues
const markerIconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const markerIconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const markerShadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIconRetinaUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapViewProps {
  centers: ServiceCenter[];
  activeId?: string;
}

export default function MapView({ centers, activeId }: MapViewProps) {
  const centerPosition: [number, number] = [39.7817, -89.6501]; // Springfield, IL

  return (
    <div className="h-full w-full relative z-0">
      <MapContainer 
        center={centerPosition} 
        zoom={13} 
        className="h-full w-full"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {centers.map(center => (
          <Marker 
            key={center.id} 
            position={[center.location.lat, center.location.lng]}
          >
            <Popup>
              <div className="p-1">
                <h4 className="font-bold text-gray-900">{center.name}</h4>
                <p className="text-xs text-gray-600">{center.address}</p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-indigo-600 uppercase">{center.type}</span>
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${center.location.lat},${center.location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-gray-500 underline"
                  >
                    Navigate
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
