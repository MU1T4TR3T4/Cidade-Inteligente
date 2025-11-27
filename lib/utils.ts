import { format, formatDistanceToNow } from 'date-fns';

// Format date for display
export function formatDate(date: string | Date): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return format(dateObj, "dd/MM/yyyy 'às' HH:mm");
}

// Format relative time
export function formatRelativeTime(date: string | Date): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
}

// Calculate average resolution time
export function calculateAverageResolutionTime(reports: any[]): string {
    const completedReports = reports.filter(r => r.status === 'concluido');

    if (completedReports.length === 0) {
        return 'Sem dados';
    }

    const totalTime = completedReports.reduce((sum, report) => {
        const created = new Date(report.created_at).getTime();
        const updated = new Date(report.updated_at).getTime();
        return sum + (updated - created);
    }, 0);

    const avgTime = totalTime / completedReports.length;
    const days = Math.floor(avgTime / (1000 * 60 * 60 * 24));

    if (days === 0) {
        const hours = Math.floor(avgTime / (1000 * 60 * 60));
        return `${hours} hora${hours !== 1 ? 's' : ''}`;
    }

    return `${days} dia${days !== 1 ? 's' : ''}`;
}

// Compress image to base64
export async function compressImage(file: File, maxWidth: number = 1200): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            const img = new Image();

            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);

                const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
                resolve(compressedBase64);
            };

            img.onerror = reject;
            img.src = e.target?.result as string;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Get user location
export function getUserLocation(): Promise<{ latitude: number; longitude: number }> {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocalização não suportada'));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
            },
            (error) => {
                reject(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });
}

// Reverse geocode (simplified - in production use a real API)
export async function reverseGeocode(lat: number, lng: number): Promise<string> {
    try {
        // Using Nominatim (OpenStreetMap) for reverse geocoding
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`
        );

        if (!response.ok) {
            throw new Error('Erro ao buscar endereço');
        }

        const data = await response.json();

        const address = data.address;
        const parts = [];

        if (address.road) parts.push(address.road);
        if (address.house_number) parts.push(address.house_number);
        if (address.suburb) parts.push(address.suburb);
        if (address.city || address.town) parts.push(address.city || address.town);

        return parts.join(', ') || data.display_name;
    } catch (error) {
        console.error('Erro ao buscar endereço:', error);
        return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    }
}

// Extract district from address
export function extractDistrict(address: string): string {
    // Simple extraction - in production, use a proper mapping
    const parts = address.split(',');
    return parts[parts.length - 2]?.trim() || 'Não identificado';
}

// Class name helper
export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}
