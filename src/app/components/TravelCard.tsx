import { Link } from 'react-router';
import { Destination } from '../data/destinations';

interface TravelCardProps {
  destination: Destination;
}

export function TravelCard({ destination }: TravelCardProps) {
  return (
    <Link 
      to={`/destination/${destination.id}`}
      className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold mb-1">{destination.name}</h3>
        <p className="text-sm text-gray-600 mb-2 italic">{destination.subtitle}</p>
        <p className="text-sm text-gray-700 line-clamp-2">{destination.description}</p>
      </div>
    </Link>
  );
}
