import React from 'react';
import { CalendarCheck, MapPin, Phone, User, ArrowRight } from 'lucide-react';

export default function VisitsView({ inquiries, onExploreClick }) {
  if (!inquiries.length) {
    return (
      <div className="empty-state">
        <CalendarCheck size={42} />
        <h3>No property visits scheduled yet</h3>
        <p>
          Open any home card and fill out the &ldquo;Schedule a Visit&rdquo; form to
          book a personal tour with the owner.
        </p>
        <button type="button" className="btn btn-primary" onClick={onExploreClick}>
          Explore Homes <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="visits-grid">
      {inquiries.map((item) => (
        <div key={item.id} className="visit-card">
          <div className="visit-top">
            <span className="visit-status">Scheduled</span>
            <span className="visit-date">{item.visitDate}</span>
          </div>
          <h3>{item.houseTitle}</h3>
          <p className="visit-loc">
            <MapPin size={14} /> {item.location}
          </p>
          <div className="visit-meta">
            <span>
              <User size={14} /> {item.visitorName}
            </span>
            <span>
              <Phone size={14} /> {item.phone}
            </span>
          </div>
          {item.note && <p className="visit-note">&ldquo;{item.note}&rdquo;</p>}
          <div className="visit-price">
            ₹{Number(item.price).toLocaleString('en-IN')}/mo
          </div>
        </div>
      ))}
    </div>
  );
}
