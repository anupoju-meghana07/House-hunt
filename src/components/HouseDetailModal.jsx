import React, { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Maximize2,
  Star,
  BadgeCheck,
  Calendar,
  User,
  CheckCircle2,
  Trash2,
  Heart,
  Lock,
} from 'lucide-react';
import SmartPropertyImage from './PropertyFallbackArt';

export default function HouseDetailModal({
  house,
  currentUser,
  onClose,
  onBookVisit,
  onToggleFavorite,
  onDeleteHouse,
  onRequireAuth,
}) {
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [visitDate, setVisitDate] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setBooked(false);
    setConfirmDelete(false);
    setName(currentUser?.name || '');
    setPhone(currentUser?.phone || '');
  }, [house?.id, currentUser]);

  if (!house) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !visitDate) return;

    setSubmitting(true);
    try {
      await onBookVisit({
        houseId: house.id,
        houseTitle: house.title,
        location: `${house.neighborhood || house.location}, ${house.location}`,
        price: house.price,
        visitorName: name.trim(),
        phone: phone.trim(),
        visitDate,
        note: note.trim(),
        createdAt: new Date().toISOString(),
      });
      setBooked(true);
      setName('');
      setPhone('');
      setVisitDate('');
      setNote('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card modal-detail"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        <div className="detail-grid">
          <div className="detail-left">
            <div className="detail-media">
              <SmartPropertyImage
                src={house.image}
                alt={house.title}
                id={house.id}
                className="detail-img"
              />
              <button
                type="button"
                className={`fav-btn detail-fav ${house.isFavorite ? 'is-fav' : ''}`}
                onClick={() => onToggleFavorite(house)}
                aria-label="Toggle favorite"
              >
                <Heart
                  size={18}
                  fill={house.isFavorite ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <div className="detail-info">
              <div className="detail-badges">
                <span className="badge badge-type">{house.type}</span>
                <span className="badge badge-soft">{house.furnishing}</span>
                {house.verified && (
                  <span className="badge badge-verified">
                    <BadgeCheck size={13} /> Verified Home
                  </span>
                )}
              </div>

              <h2 className="detail-title">{house.title}</h2>
              <p className="detail-location">
                <MapPin size={15} />
                {house.neighborhood || house.location}, {house.location}
              </p>

              <div className="detail-stats-bar">
                <div>
                  <span className="stat-label">Monthly Rent</span>
                  <strong className="stat-val accent">
                    ₹{Number(house.price).toLocaleString('en-IN')}
                  </strong>
                </div>
                <div>
                  <span className="stat-label">Carpet Area</span>
                  <strong className="stat-val">
                    <Maximize2 size={14} /> {house.sqft || 650} sq.ft
                  </strong>
                </div>
                <div>
                  <span className="stat-label">Rating</span>
                  <strong className="stat-val">
                    <Star size={14} fill="#f59e0b" color="#f59e0b" />{' '}
                    {house.rating || 4.6} ({house.reviews || 12})
                  </strong>
                </div>
              </div>

              <p className="detail-desc">{house.description}</p>

              <div className="detail-amenities">
                <h4>Included Amenities</h4>
                <div className="amenities-row wrap">
                  {(house.amenities || []).map((item) => (
                    <span key={item} className="amenity-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-owner-row">
                <div className="owner-badge">
                  <span className="owner-avatar">
                    <User size={16} />
                  </span>
                  <div>
                    <small>Property Owner</small>
                    <strong>{house.owner || 'Verified Owner'}</strong>
                  </div>
                </div>

                {currentUser && (
                  !confirmDelete ? (
                    <button
                      type="button"
                      className="btn-danger-ghost"
                      onClick={() => setConfirmDelete(true)}
                    >
                      <Trash2 size={15} />
                      <span>Delete</span>
                    </button>
                  ) : (
                    <div className="confirm-delete-row">
                      <button
                        type="button"
                        className="btn-danger-solid"
                        onClick={() => onDeleteHouse(house.id)}
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        className="btn-ghost-sm"
                        onClick={() => setConfirmDelete(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="detail-right">
            <div className="booking-box">
              <div className="booking-header">
                <Calendar size={18} />
                <div>
                  <h3>Schedule a Visit</h3>
                  <p>Available from {house.availableFrom || 'Immediate'}</p>
                </div>
              </div>

              {!currentUser ? (
                <div className="booking-auth-gate">
                  <span className="gate-lock-icon">
                    <Lock size={26} />
                  </span>
                  <h4>Sign in to book a visit</h4>
                  <p>
                    You must be logged in to schedule a tour or contact the
                    property owner.
                  </p>
                  <div className="gate-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-full"
                      onClick={() => onRequireAuth('login', house)}
                    >
                      Sign In to Book
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-full"
                      onClick={() => onRequireAuth('register', house)}
                    >
                      Create Free Account
                    </button>
                  </div>
                </div>
              ) : booked ? (
                <div className="booking-success">
                  <CheckCircle2 size={38} />
                  <h4>Visit Request Saved!</h4>
                  <p>
                    Your tour request has been confirmed. View all scheduled
                    visits anytime in the <strong>Visits</strong> tab.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setBooked(false)}
                  >
                    Schedule Another Time
                  </button>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleSubmit}>
                  <label>
                    Full Name
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarav Patel"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>

                  <label>
                    Phone Number
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>

                  <label>
                    Preferred Visit Date
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                    />
                  </label>

                  <label>
                    Note for Owner (Optional)
                    <textarea
                      rows={3}
                      placeholder="Any questions about parking, deposit, or move-in?"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn btn-accent btn-full"
                    disabled={submitting}
                  >
                    {submitting ? 'Booking Visit...' : 'Confirm Visit Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
