import React, { useEffect, useState } from 'react';
import { X, PlusCircle } from 'lucide-react';

const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
];

const AMENITY_CHOICES = [
  'Wi-Fi',
  'AC',
  'Parking',
  'Gym',
  'Balcony',
  'Pet Friendly',
  'Security',
  'Power Backup',
];

export default function AddHouseModal({
  isOpen,
  currentUser,
  onClose,
  onCreateHouse,
}) {
  const [form, setForm] = useState({
    title: '',
    location: 'Hyderabad',
    neighborhood: '',
    price: '',
    type: '2BHK',
    sqft: '950',
    furnishing: 'Semi-Furnished',
    owner: currentUser?.name || '',
    availableFrom: 'Immediate',
    description: '',
    image: PRESET_IMAGES[0],
  });

  useEffect(() => {
    if (isOpen && currentUser?.name) {
      setForm((prev) =>
        prev.owner ? prev : { ...prev, owner: currentUser.name }
      );
    }
  }, [isOpen, currentUser]);
  const [selectedAmenities, setSelectedAmenities] = useState(['Wi-Fi', 'Parking']);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const toggleAmenity = (item) => {
    setSelectedAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.price) return;

    setSubmitting(true);
    try {
      await onCreateHouse({
        title: form.title.trim(),
        location: form.location.trim(),
        neighborhood: form.neighborhood.trim() || form.location.trim(),
        price: Number(form.price),
        type: form.type,
        sqft: Number(form.sqft) || 850,
        furnishing: form.furnishing,
        rating: 4.8,
        reviews: 1,
        verified: true,
        featured: false,
        isFavorite: false,
        availableFrom: form.availableFrom.trim() || 'Immediate',
        owner: form.owner.trim() || 'Property Owner',
        amenities: selectedAmenities.length ? selectedAmenities : ['Wi-Fi'],
        description:
          form.description.trim() ||
          'Well-maintained modern rental property with abundant natural light and convenient transit access.',
        image: form.image.trim() || PRESET_IMAGES[0],
      });
      setForm({
        title: '',
        location: 'Hyderabad',
        neighborhood: '',
        price: '',
        type: '2BHK',
        sqft: '950',
        furnishing: 'Semi-Furnished',
        owner: '',
        availableFrom: 'Immediate',
        description: '',
        image: PRESET_IMAGES[0],
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-form" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-icon">
            <PlusCircle size={22} />
          </span>
          <div>
            <h2>List a Rental Property</h2>
            <p>Share your space with verified tenants in minutes</p>
          </div>
        </div>

        <form className="add-house-form" onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <label className="span-2">
              Property Title *
              <input
                type="text"
                required
                placeholder="e.g. Sunlit Corner 2BHK near Cyber Towers"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </label>

            <label>
              City *
              <input
                type="text"
                required
                placeholder="e.g. Hyderabad, Bangalore, Pune"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </label>

            <label>
              Neighborhood *
              <input
                type="text"
                required
                placeholder="e.g. Kondapur, Indiranagar"
                value={form.neighborhood}
                onChange={(e) =>
                  setForm({ ...form, neighborhood: e.target.value })
                }
              />
            </label>

            <label>
              Monthly Rent (₹) *
              <input
                type="number"
                required
                min="2000"
                step="500"
                placeholder="e.g. 14000"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </label>

            <label>
              BHK Type
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="1BHK">1BHK</option>
                <option value="2BHK">2BHK</option>
                <option value="3BHK">3BHK</option>
              </select>
            </label>

            <label>
              Area (sq.ft)
              <input
                type="number"
                min="250"
                value={form.sqft}
                onChange={(e) => setForm({ ...form, sqft: e.target.value })}
              />
            </label>

            <label>
              Furnishing
              <select
                value={form.furnishing}
                onChange={(e) =>
                  setForm({ ...form, furnishing: e.target.value })
                }
              >
                <option value="Fully Furnished">Fully Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </label>

            <label>
              Owner Name
              <input
                type="text"
                placeholder="e.g. Neha Kapoor"
                value={form.owner}
                onChange={(e) => setForm({ ...form, owner: e.target.value })}
              />
            </label>

            <label>
              Available From
              <input
                type="text"
                placeholder="Immediate / 1 Jan"
                value={form.availableFrom}
                onChange={(e) =>
                  setForm({ ...form, availableFrom: e.target.value })
                }
              />
            </label>

            <div className="span-2">
              <span className="field-label-sm">Select Amenities</span>
              <div className="amenity-picker">
                {AMENITY_CHOICES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`amenity-choice ${
                      selectedAmenities.includes(item) ? 'selected' : ''
                    }`}
                    onClick={() => toggleAmenity(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="span-2">
              <span className="field-label-sm">Cover Photo Preset or URL</span>
              <div className="preset-thumbs">
                {PRESET_IMAGES.map((url, idx) => (
                  <button
                    key={url}
                    type="button"
                    className={`preset-thumb ${form.image === url ? 'active' : ''}`}
                    onClick={() => setForm({ ...form, image: url })}
                  >
                    <img src={url} alt={`Preset ${idx + 1}`} />
                  </button>
                ))}
              </div>
              <input
                type="url"
                placeholder="Or paste custom image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <label className="span-2">
              Description
              <textarea
                rows={2}
                placeholder="Highlight natural lighting, metro proximity, or society perks..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Publishing...' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
