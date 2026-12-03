import React from 'react';
import { Search, MapPin, IndianRupee, Sparkles, ShieldCheck } from 'lucide-react';

export default function HeroSection({
  searchQuery,
  onSearchQueryChange,
  locationFilter,
  onLocationChange,
  priceFilter,
  onPriceChange,
  locations,
  totalHomes,
  onQuickCity,
}) {
  return (
    <section className="hero">
      <div className="hero-bg-orbs" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
      </div>

      <div className="container hero-content">
        <div className="hero-eyebrow">
          <Sparkles size={14} />
          <span>Zero Brokerage • Verified Rental Spaces</span>
        </div>

        <h1 className="hero-title">
          Find a home that feels
          <span className="hero-highlight"> unmistakably yours.</span>
        </h1>

        <p className="hero-subtitle">
          Discover sunlit flats, cozy studios, and move-in-ready homes in
          neighborhoods you&apos;ll love—with transparent rent and effortless
          visit scheduling.
        </p>

        <form
          className="search-bar"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="search-field search-field-grow">
            <Search size={18} className="field-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search neighborhood, title, or amenity (e.g. Indiranagar, Pet)..."
              aria-label="Search properties"
            />
          </div>

          <div className="search-divider" />

          <div className="search-field">
            <MapPin size={18} className="field-icon" />
            <select
              value={locationFilter}
              onChange={(e) => onLocationChange(e.target.value)}
              aria-label="Filter by city"
            >
              <option value="all">All Cities</option>
              {locations.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="search-divider" />

          <div className="search-field">
            <IndianRupee size={18} className="field-icon" />
            <select
              value={priceFilter}
              onChange={(e) => onPriceChange(e.target.value)}
              aria-label="Filter by maximum rent"
            >
              <option value="all">Any Budget</option>
              <option value="10000">Under ₹10,000</option>
              <option value="15000">Under ₹15,000</option>
              <option value="20000">Under ₹20,000</option>
              <option value="30000">Under ₹30,000</option>
            </select>
          </div>

          <button type="submit" className="btn btn-accent search-submit">
            <Search size={17} />
            <span>Explore</span>
          </button>
        </form>

        <div className="hero-footer-row">
          <div className="quick-cities">
            <span className="quick-label">Popular:</span>
            {['all', ...locations].map((city) => (
              <button
                key={city}
                type="button"
                className={`city-chip ${locationFilter === city ? 'active' : ''}`}
                onClick={() => onQuickCity(city)}
              >
                {city === 'all' ? 'All Cities' : city}
              </button>
            ))}
          </div>

          <div className="hero-trust">
            <ShieldCheck size={16} />
            <span>
              <strong>{totalHomes}</strong> Verified Listings Live
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
