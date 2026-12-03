import React from 'react';
import {
  Heart,
  MapPin,
  Maximize2,
  Star,
  BadgeCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import SmartPropertyImage from './PropertyFallbackArt';

export default function HouseCard({ house, onSelect, onToggleFavorite }) {
  const formattedPrice = Number(house.price).toLocaleString('en-IN');

  return (
    <article
      className="house-card"
      onClick={() => onSelect(house)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(house);
        }
      }}
    >
      <div className="house-media">
        <SmartPropertyImage
          src={house.image}
          alt={house.title}
          id={house.id}
          className="house-img"
        />
        <div className="media-gradient" />

        <div className="media-top-row">
          <div className="badge-stack">
            <span className="badge badge-type">{house.type}</span>
            {house.featured && (
              <span className="badge badge-featured">
                <Sparkles size={11} /> Featured
              </span>
            )}
          </div>

          <button
            type="button"
            className={`fav-btn ${house.isFavorite ? 'is-fav' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(house);
            }}
            aria-label={
              house.isFavorite ? 'Remove from saved homes' : 'Save home'
            }
          >
            <Heart
              size={18}
              fill={house.isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <div className="media-bottom-row">
          <div className="price-tag">
            <span className="price-amount">₹{formattedPrice}</span>
            <span className="price-period">/month</span>
          </div>

          {house.verified && (
            <span className="verified-chip">
              <BadgeCheck size={14} /> Verified
            </span>
          )}
        </div>
      </div>

      <div className="house-body">
        <div className="house-location-row">
          <span className="location-text">
            <MapPin size={14} />
            {house.neighborhood || house.location}, {house.location}
          </span>
          <span className="rating-pill">
            <Star size={13} fill="currentColor" />
            {house.rating || '4.6'}
          </span>
        </div>

        <h3 className="house-title">{house.title}</h3>

        <div className="house-specs">
          <span>
            <Maximize2 size={13} /> {house.sqft || 650} sq.ft
          </span>
          <span className="dot">•</span>
          <span>{house.furnishing || 'Semi-Furnished'}</span>
          <span className="dot">•</span>
          <span>Avail: {house.availableFrom || 'Immediate'}</span>
        </div>

        <div className="amenities-row">
          {(house.amenities || []).slice(0, 3).map((item) => (
            <span key={item} className="amenity-tag">
              {item}
            </span>
          ))}
          {(house.amenities || []).length > 3 && (
            <span className="amenity-tag muted">
              +{house.amenities.length - 3}
            </span>
          )}
        </div>

        <div className="house-card-footer">
          <span className="owner-mini">Listed by {house.owner || 'Owner'}</span>
          <span className="explore-link">
            View & Book <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </article>
  );
}
