"use client";
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Dynamic import for routing control to avoid SSR issues
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

function RoutingMachine({ start, end }: { start: [number, number]; end: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (!end) return;

    let routingControl: any;
    
    import('leaflet-routing-machine').then(() => {
      // @ts-ignore
      routingControl = L.Routing.control({
        waypoints: [
          L.latLng(start[0], start[1]),
          L.latLng(end[0], end[1])
        ],
        lineOptions: {
          styles: [{ color: '#3b82f6', weight: 5 }],
          extendToWaypoints: true,
          missingRouteTolerance: 0
        },
        show: false,
        addWaypoints: false,
        routeWhileDragging: false,
        fitSelectedRoutes: true,
        showAlternatives: false,
        // @ts-ignore
        createMarker: function() { return null; }, // Hide default routing markers
      }).addTo(map);
    });

    return () => {
      if (routingControl && map) {
        try { map.removeControl(routingControl); } catch(e) {}
      }
    };
  }, [map, start, end]);

  return null;
}

// Custom colored circle icon for trash bins
const createCircleIcon = (color: string, hex: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">
      <path d="M14 0C6.27 0 0 6.27 0 14c0 9.625 14 22 14 22S28 23.625 28 14C28 6.27 21.73 0 14 0z" fill="${hex}" stroke="white" stroke-width="2"/>
      <circle cx="14" cy="14" r="6" fill="white" opacity="0.9"/>
    </svg>`;
  return new L.DivIcon({
    html: svg,
    className: '',
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36]
  });
};

// Custom "ME" marker icon
const createMeIcon = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="62" viewBox="0 0 52 62">
      <path d="M26 0C11.64 0 0 11.64 0 26c0 17.875 26 36 26 36S52 43.875 52 26C52 11.64 40.36 0 26 0z" fill="#6366f1" stroke="white" stroke-width="2.5"/>
      <circle cx="26" cy="26" r="18" fill="white"/>
      <text x="26" y="31" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6366f1">ME</text>
    </svg>`;
  return new L.DivIcon({
    html: svg,
    className: '',
    iconSize: [52, 62],
    iconAnchor: [26, 62],
    popupAnchor: [0, -62]
  });
};

const typeColors = {
  green: '#22c55e',
  yellow: '#eab308',
  blue: '#3b82f6',
  red: '#ef4444'
};

const createBinIcon = (pin: Pin) => {
  const hex = typeColors[pin.type];
  const capacity = pin.capacity ?? 0;
  
  let capColor = '#22c55e'; // Green
  let capAlert = '';
  if (capacity > 80) {
    capColor = '#ef4444'; // Red
    capAlert = `<circle cx="28" cy="8" r="6" fill="#ef4444" stroke="white" stroke-width="2" />
                <text x="28" y="11" font-size="9" font-weight="bold" fill="white" text-anchor="middle">!</text>`;
  } else if (capacity > 50) {
    capColor = '#eab308'; // Yellow
  }

  // Draw an SVG with a capacity arc/border inside the pin
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="42" viewBox="0 0 36 42" style="overflow:visible">
      <path d="M18 0C9.7 0 3 6.7 3 15c0 10.5 15 25 15 25s15-14.5 15-25c0-8.3-6.7-15-15-15z" fill="${hex}" stroke="rgba(255,255,255,0.8)" stroke-width="2"/>
      <circle cx="18" cy="15" r="9" fill="white" />
      <!-- Capacity bar indicator (simplified as filling a circle from bottom up) -->
      <clipPath id="capClip-${pin.id}">
        <rect x="9" y="${24 - (capacity / 100 * 18)}" width="18" height="18" />
      </clipPath>
      <circle cx="18" cy="15" r="9" fill="${capColor}" clip-path="url(#capClip-${pin.id})" opacity="0.8"/>
      <text x="18" y="18" font-size="8" font-weight="bold" fill="#111" text-anchor="middle">${capacity}%</text>
      ${capAlert}
    </svg>`;

  return new L.DivIcon({
    html: svg,
    className: capacity > 80 ? 'animate-pulse' : '',
    iconSize: [36, 42],
    iconAnchor: [18, 42],
    popupAnchor: [0, -42]
  });
};

// Component to handle map fly-to when location changes
function MapFocus({ location }: { location: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(location, 13, { animate: true, duration: 1.5 });
  }, [location, map]);
  return null;
}

interface Pin {
  id: number;
  type: 'green' | 'yellow' | 'blue' | 'red';
  lat: number;
  lng: number;
  title: string;
  capacity?: number;
  rating?: string;
  nextPickup?: string;
}

interface MapComponentProps {
  userLocation: [number, number];
  pins: Pin[];
  activeFilter: string | null;
  lang?: 'th' | 'en';
}

export default function MapComponent({ userLocation, pins, activeFilter, lang = 'th' }: MapComponentProps) {
  const [targetDestination, setTargetDestination] = useState<[number, number] | null>(null);

  const filteredPins = activeFilter
    ? pins.filter(p => p.type === activeFilter)
    : pins;

  const t = {
    yourLocation: lang === 'th' ? "📍 ตำแหน่งของคุณ" : "📍 Your Location",
    greenBin: lang === 'th' ? '🟢 ขยะเปียก' : '🟢 Organic',
    yellowBin: lang === 'th' ? '🟡 รีไซเคิล' : '🟡 Recycle',
    blueBin: lang === 'th' ? '🔵 ทั่วไป' : '🔵 General',
    redBin: lang === 'th' ? '🔴 อันตราย' : '🔴 Hazard',
    capacity: lang === 'th' ? 'ความจุ' : 'Capacity',
    nextPickup: lang === 'th' ? '🚛 รอบเก็บขยะถัดไป' : '🚛 Next Pickup',
    navigateHere: lang === 'th' ? 'นำทางไปยังจุดนี้ (ในแอป)' : 'Navigate Here (In App)',
    cancelNav: lang === 'th' ? '❌ ยกเลิกการนำทาง' : '❌ Cancel Navigation'
  };

  return (
    <MapContainer
      center={userLocation}
      zoom={6}
      style={{ height: '100%', width: '100%', zIndex: 0 }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Pan to user location when it changes */}
      <MapFocus location={userLocation} />

      {/* User Location Marker with ME label */}
      <Marker position={userLocation} icon={createMeIcon()}>
        <Popup>{t.yourLocation}</Popup>
      </Marker>

      {/* Trash Bin Markers */}
      {filteredPins.map(pin => (
        <Marker
          key={pin.id}
          position={[pin.lat, pin.lng]}
          icon={createBinIcon(pin)}
        >
          <Popup className="custom-popup">
            <div className="flex flex-col gap-3 min-w-[220px] font-sans">
              <div className="flex justify-between items-start mb-1">
                <strong className="text-base text-gray-900 leading-tight">{pin.title}</strong>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full whitespace-nowrap border border-amber-200">
                  <span className="text-sm">⭐</span> {pin.rating}
                </span>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold
                    ${pin.type === 'green' ? 'bg-green-100 text-green-800' :
                      pin.type === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                      pin.type === 'blue' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'}`}>
                    {pin.type === 'green' ? t.greenBin :
                     pin.type === 'yellow' ? t.yellowBin :
                     pin.type === 'blue' ? t.blueBin : t.redBin}
                  </span>
                  <span className="text-xs font-medium text-gray-500">{t.capacity} {pin.capacity}%</span>
                </div>

                {/* Capacity Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1 overflow-hidden">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${pin.capacity! > 80 ? 'bg-red-500' : pin.capacity! > 50 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                    style={{ width: `${pin.capacity}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-blue-50/50 p-2 rounded-lg border border-blue-100/50 flex flex-col gap-1 mt-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-800">
                  <span>{t.nextPickup}</span>
                </div>
                <div className="text-[13px] font-medium text-gray-700 ml-5">
                  {pin.nextPickup}
                </div>
              </div>

              <button 
                className="mt-1 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 active:scale-95"
                onClick={(e) => {
                  e.stopPropagation();
                  setTargetDestination([pin.lat, pin.lng]);
                }}
              >
                {t.navigateHere}
              </button>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Routing Machine */}
      <RoutingMachine start={userLocation} end={targetDestination} />

      {/* Cancel Navigation Button */}
      {targetDestination && (
        <div style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', zIndex: 9999 }}>
          <button 
            onClick={() => setTargetDestination(null)}
            style={{ 
              background: '#ef4444', color: 'white', padding: '12px 24px', 
              borderRadius: 999, fontWeight: 'bold', fontSize: 14,
              boxShadow: '0 4px 12px rgba(239,68,68,0.4)',
              display: 'flex', alignItems: 'center', gap: 6,
              border: '2px solid white'
            }}
          >
            {t.cancelNav}
          </button>
        </div>
      )}
    </MapContainer>
  );
}
