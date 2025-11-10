import { useState, useEffect } from 'react';
import { MapPin, Navigation, Zap } from 'lucide-react';

interface Location {
  lat: number;
  lng: number;
}

interface GPSMapProps {
  userLocation?: Location;
  driverLocation?: Location;
  showDriver?: boolean;
}

export function GPSMap({ userLocation, driverLocation, showDriver = false }: GPSMapProps) {
  const [animatedDriverLocation, setAnimatedDriverLocation] = useState(driverLocation);

  // Simulate driver movement
  useEffect(() => {
    if (!showDriver || !userLocation || !driverLocation) return;

    const interval = setInterval(() => {
      setAnimatedDriverLocation((prev) => {
        if (!prev || !userLocation) return driverLocation;

        // Move driver slightly towards user location
        const latDiff = userLocation.lat - prev.lat;
        const lngDiff = userLocation.lng - prev.lng;
        
        return {
          lat: prev.lat + latDiff * 0.05,
          lng: prev.lng + lngDiff * 0.05
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [showDriver, userLocation, driverLocation]);

  // Default location (Bangalore)
  const defaultLocation = { lat: 12.9716, lng: 77.5946 };
  const center = userLocation || defaultLocation;

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br from-gray-900 to-black">
      {/* Map Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Glowing effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />
      </div>

      {/* Map Content */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* User Location Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            {/* Pulsing ring */}
            <div className="absolute inset-0 -m-4">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 animate-ping" />
            </div>
            <div className="absolute inset-0 -m-2">
              <div className="w-12 h-12 rounded-full bg-cyan-500/30 border border-cyan-400/50" />
            </div>
            {/* Marker */}
            <div className="relative w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <MapPin className="w-5 h-5 text-white fill-white" />
            </div>
          </div>
          <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white border border-cyan-500/30">
              Your Location
            </div>
          </div>
        </div>

        {/* Driver Location Marker */}
        {showDriver && animatedDriverLocation && (
          <div 
            className="absolute z-20 transition-all duration-2000 ease-linear"
            style={{
              top: `${50 - (animatedDriverLocation.lat - center.lat) * 1000}%`,
              left: `${50 + (animatedDriverLocation.lng - center.lng) * 1000}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="relative">
              {/* Pulsing ring */}
              <div className="absolute inset-0 -m-4">
                <div className="w-16 h-16 rounded-full bg-orange-500/20 animate-ping" />
              </div>
              <div className="absolute inset-0 -m-2">
                <div className="w-12 h-12 rounded-full bg-orange-500/30 border border-orange-400/50" />
              </div>
              {/* Marker */}
              <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-500/50">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
            </div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white border border-orange-500/30">
                Delivery Partner
              </div>
            </div>
          </div>
        )}

        {/* Connection Line */}
        {showDriver && animatedDriverLocation && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <line
              x1="50%"
              y1="50%"
              x2={`${50 + (animatedDriverLocation.lng - center.lng) * 1000}%`}
              y2={`${50 - (animatedDriverLocation.lat - center.lat) * 1000}%`}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          </svg>
        )}

        {/* Map Labels */}
        <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Navigation className="w-4 h-4 text-cyan-400" />
            <span>Live Tracking Active</span>
          </div>
        </div>

        {/* Distance Indicator */}
        {showDriver && (
          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-orange-500/30">
            <div className="text-xs text-gray-300">
              Distance: <span className="text-orange-400">~2.3 km</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
