import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  calcUrgencyScore,
  urgencyColor,
  timeRemaining,
} from '../utils/aiScoring';

const NYC_CENTER = [40.7484, -73.9857];

const PIN_COLORS = {
  red: '#EF4444',
  orange: '#F97316',
  green: '#22C55E',
  gray: '#94A3B8',
  blue: '#3B82F6',
};

function validCoords(item) {
  return Number.isFinite(item?.lat) && Number.isFinite(item?.lng);
}

function makePinIcon(color, emoji) {
  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;width:34px;height:44px;">
        <svg width="34" height="44" viewBox="0 0 34 44">
          <path d="M17 0C7.6 0 0 7.6 0 17c0 12.75 17 27 17 27s17-14.25 17-27C34 7.6 26.4 0 17 0z" fill="${color}"/>
          <circle cx="17" cy="16" r="11" fill="white"/>
        </svg>
        <div style="position:absolute;top:6px;left:0;width:34px;text-align:center;font-size:13px;line-height:20px;">${emoji}</div>
      </div>`,
    iconSize: [34, 44],
    iconAnchor: [17, 44],
    popupAnchor: [0, -40],
  });
}

export default function MapView({ donations, shelters, onClaim, center = NYC_CENTER, zoom = 12 }) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="w-full h-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {donations.filter(validCoords).map((donation) => {
        const urgency = calcUrgencyScore(donation.expiry);
        const color = donation.claimedBy
          ? PIN_COLORS.gray
          : PIN_COLORS[urgencyColor(urgency)];
        return (
          <Marker
            key={donation.id}
            position={[donation.lat, donation.lng]}
            icon={makePinIcon(color, '🍱')}
          >
            <Popup>
              <div className="min-w-[200px]">
                <p className="font-bold text-sm mb-1">{donation.foodName}</p>
                <p className="text-xs text-slate-600 mb-0.5">
                  {donation.quantity} {donation.unit} · from {donation.donorName}
                </p>
                <p className="text-xs mb-0.5">
                  <strong>Urgency:</strong> {urgency}/10 ·{' '}
                  {timeRemaining(donation.expiry)}
                </p>
                {donation.tags.length > 0 && (
                  <p className="text-xs mb-1">
                    <strong>Tags:</strong> {donation.tags.join(', ')}
                  </p>
                )}
                {donation.claimedBy ? (
                  <p className="text-xs font-bold text-green-600">
                    ✓ Claimed by {donation.claimedBy}
                  </p>
                ) : (
                  <button
                    onClick={() => onClaim?.(donation)}
                    className="mt-1 w-full py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                  >
                    Claim
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        );
      })}

      {shelters.filter(validCoords).map((shelter) => (
        <Marker
          key={shelter.id}
          position={[shelter.lat, shelter.lng]}
          icon={makePinIcon(PIN_COLORS.blue, '🏠')}
        >
          <Popup>
            <div className="min-w-[180px]">
              <p className="font-bold text-sm mb-1">{shelter.name}</p>
              <p className="text-xs text-slate-600 mb-0.5">{shelter.address}</p>
              <p className="text-xs">
                <strong>{shelter.residents}</strong> residents
              </p>
              {shelter.tags.length > 0 && (
                <p className="text-xs">
                  <strong>Needs:</strong> {shelter.tags.join(', ')}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
