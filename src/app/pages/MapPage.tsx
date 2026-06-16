import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { destinations } from '../data/destinations';

export function MapPage() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    let L: any;
    let map: any;

    const init = async () => {
      const leaflet = await import('leaflet');
      await import('leaflet/dist/leaflet.css');
      L = leaflet.default;

      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });

      map = L.map(mapRef.current!).setView([20.845, 107.11], 11);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      destinations.forEach((dest) => {
        const marker = L.marker(dest.coordinates).addTo(map);
        marker.bindPopup(`
          <div style="padding:8px;min-width:160px">
            <h3 style="font-weight:600;margin-bottom:4px">${dest.name}</h3>
            <p style="font-size:13px;color:#555;margin-bottom:8px;font-style:italic">${dest.subtitle}</p>
            <a href="/destination/${dest.id}" style="color:#CC5500;font-size:13px;text-decoration:none">
              Xem bài viết →
            </a>
          </div>
        `);
      });
    };

    init();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-center mb-2 text-[var(--navy)]">
          Bản đồ du lịch Vịnh Hạ Long
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Khám phá vị trí các điểm du lịch nổi tiếng tại Vịnh Hạ Long
        </p>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div ref={mapRef} style={{ height: '600px', width: '100%' }} />
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-[var(--navy)] text-white rounded-md hover:opacity-90 transition-opacity"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
