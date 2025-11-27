'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { getUserLocation, reverseGeocode } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in Next.js
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface LocationPickerProps {
    latitude: number | null;
    longitude: number | null;
    address: string;
    onLocationChange: (lat: number, lng: number, address: string) => void;
}

function MapClickHandler({ onLocationChange }: { onLocationChange: (lat: number, lng: number) => void }) {
    useMapEvents({
        click: (e) => {
            onLocationChange(e.latlng.lat, e.latlng.lng);
        },
    });
    return null;
}

export default function LocationPicker({ latitude, longitude, address, onLocationChange }: LocationPickerProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Auto-detect user location when component mounts
        if (!latitude && !longitude) {
            handleAutoDetect();
        }
    }, []);

    const handleAutoDetect = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const location = await getUserLocation();
            const addr = await reverseGeocode(location.latitude, location.longitude);
            onLocationChange(location.latitude, location.longitude, addr);
        } catch (err) {
            console.error('Erro ao obter localização:', err);
            setError('Não foi possível obter sua localização. Por favor, clique no mapa para selecionar manualmente.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleMapClick = async (lat: number, lng: number) => {
        const addr = await reverseGeocode(lat, lng);
        onLocationChange(lat, lng, addr);
    };

    // Default to Parobé-RS coordinates if no location
    const defaultLat = latitude || -29.6289;
    const defaultLng = longitude || -50.8357;

    return (
        <div className="location-picker">
            <label className="form-label">Localização do problema *</label>

            <div className="location-actions">
                <button
                    type="button"
                    onClick={handleAutoDetect}
                    disabled={isLoading}
                    className="btn btn-primary btn-small"
                >
                    {isLoading ? (
                        <>
                            <div className="loading"></div>
                            Detectando...
                        </>
                    ) : (
                        <>
                            📍 Usar minha localização
                        </>
                    )}
                </button>

                {latitude && longitude && (
                    <span className="location-coords">
                        {latitude.toFixed(6)}, {longitude.toFixed(6)}
                    </span>
                )}
            </div>

            {error && (
                <div className="error-message">
                    ⚠️ {error}
                </div>
            )}

            {mounted && (
                <div className="map-container">
                    <MapContainer
                        center={[defaultLat, defaultLng]}
                        zoom={latitude && longitude ? 16 : 13}
                        style={{ height: '400px', width: '100%', borderRadius: 'var(--radius-lg)' }}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {latitude && longitude && (
                            <Marker position={[latitude, longitude]} />
                        )}
                        <MapClickHandler onLocationChange={handleMapClick} />
                    </MapContainer>
                    <p className="map-hint">💡 Clique no mapa para ajustar a localização</p>
                </div>
            )}

            {address && (
                <div className="address-display">
                    <strong>Endereço:</strong> {address}
                </div>
            )}

            <style jsx>{`
        .location-picker {
          margin-bottom: var(--spacing-lg);
        }
        
        .location-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-md);
          flex-wrap: wrap;
        }
        
        .location-coords {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          font-family: monospace;
        }
        
        .error-message {
          padding: var(--spacing-md);
          background-color: #FEE;
          color: var(--color-error);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-md);
          font-size: var(--font-size-sm);
        }
        
        .map-container {
          margin-bottom: var(--spacing-md);
        }
        
        .map-hint {
          margin-top: var(--spacing-sm);
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          text-align: center;
        }
        
        .address-display {
          padding: var(--spacing-md);
          background-color: var(--color-gray-1);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
        }
        
        .address-display strong {
          color: var(--color-secondary);
        }
      `}</style>
        </div>
    );
}
