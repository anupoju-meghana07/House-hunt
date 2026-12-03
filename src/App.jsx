import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { RefreshCw, ServerCrash, SearchX, Heart, Lock } from 'lucide-react';
import { housesApi } from './api/housesApi';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FilterBar from './components/FilterBar';
import HouseCard from './components/HouseCard';
import HouseDetailModal from './components/HouseDetailModal';
import AddHouseModal from './components/AddHouseModal';
import VisitsView from './components/VisitsView';
import AuthPage from './components/AuthPage';
import Toast from './components/Toast';

const AUTH_STORAGE_KEY = 'househunt_user';

const loadStoredUser = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function App() {
  const [houses, setHouses] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const [currentUser, setCurrentUser] = useState(loadStoredUser);
  const [authMode, setAuthMode] = useState('login');
  const [pendingHouse, setPendingHouse] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);

  const [activeTab, setActiveTab] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [furnishingFilter, setFurnishingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const [selectedHouse, setSelectedHouse] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setApiError('');
    try {
      const [housesData, inquiriesData] = await Promise.all([
        housesApi.getAll(),
        housesApi.getInquiries(),
      ]);
      setHouses(housesData);
      setInquiries(inquiriesData);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const locations = useMemo(() => {
    const unique = new Set(houses.map((h) => h.location).filter(Boolean));
    return Array.from(unique);
  }, [houses]);

  const userInquiries = useMemo(() => {
    if (!currentUser) return [];
    return inquiries.filter(
      (item) =>
        item.userId === currentUser.id ||
        (!item.userId && currentUser.id === 1)
    );
  }, [inquiries, currentUser]);

  const savedCount = useMemo(
    () => (currentUser ? houses.filter((h) => h.isFavorite).length : 0),
    [houses, currentUser]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    locationFilter !== 'all' ||
    priceFilter !== 'all' ||
    typeFilter !== 'all' ||
    furnishingFilter !== 'all' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setSearchQuery('');
    setLocationFilter('all');
    setPriceFilter('all');
    setTypeFilter('all');
    setFurnishingFilter('all');
    setSortBy('featured');
  };

  const filteredHouses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = houses.filter((house) => {
      if (activeTab === 'saved' && !house.isFavorite) return false;
      if (locationFilter !== 'all' && house.location !== locationFilter) {
        return false;
      }
      if (priceFilter !== 'all' && Number(house.price) > Number(priceFilter)) {
        return false;
      }
      if (typeFilter !== 'all' && house.type !== typeFilter) {
        return false;
      }
      if (
        furnishingFilter !== 'all' &&
        house.furnishing !== furnishingFilter
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          house.title,
          house.location,
          house.neighborhood,
          house.type,
          ...(house.amenities || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [
    houses,
    activeTab,
    searchQuery,
    locationFilter,
    priceFilter,
    typeFilter,
    furnishingFilter,
    sortBy,
  ]);

  const handleToggleFavorite = async (house) => {
    if (!currentUser) {
      setSelectedHouse(null);
      setPendingHouse(house);
      showToast('Please sign in to save homes to your shortlist.', 'error');
      handleOpenAuth('login');
      return;
    }

    const nextFav = !house.isFavorite;
    setHouses((prev) =>
      prev.map((h) => (h.id === house.id ? { ...h, isFavorite: nextFav } : h))
    );
    if (selectedHouse?.id === house.id) {
      setSelectedHouse((prev) => (prev ? { ...prev, isFavorite: nextFav } : null));
    }

    try {
      await housesApi.updateFavorite(house.id, nextFav);
      showToast(
        nextFav ? 'Saved to your shortlist!' : 'Removed from saved homes.'
      );
    } catch (err) {
      // Revert optimistic update on failure
      setHouses((prev) =>
        prev.map((h) =>
          h.id === house.id ? { ...h, isFavorite: house.isFavorite } : h
        )
      );
      showToast(err.message, 'error');
    }
  };

  const handleCreateHouse = async (payload) => {
    if (!currentUser) {
      showToast('Please sign in to list a property.', 'error');
      handleOpenAuth('login');
      return;
    }
    try {
      const created = await housesApi.create({
        ...payload,
        ownerId: currentUser.id,
      });
      setHouses((prev) => [created, ...prev]);
      setActiveTab('explore');
      showToast('New rental listing published!');
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const handleDeleteHouse = async (id) => {
    if (!currentUser) {
      showToast('Please sign in to manage listings.', 'error');
      return;
    }
    try {
      await housesApi.remove(id);
      setHouses((prev) => prev.filter((h) => h.id !== id));
      setSelectedHouse(null);
      showToast('Listing removed.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleBookVisit = async (inquiryPayload) => {
    if (!currentUser) {
      showToast('Please sign in to schedule a visit.', 'error');
      throw new Error('Authentication required');
    }
    try {
      const savedInquiry = await housesApi.createInquiry({
        ...inquiryPayload,
        userId: currentUser.id,
        userEmail: currentUser.email,
      });
      setInquiries((prev) => [savedInquiry, ...prev]);
      showToast('Property visit booked and saved!');
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const handleOpenAuth = (mode = 'login', houseToReopen = null) => {
    setSelectedHouse(null);
    if (houseToReopen) {
      setPendingHouse(houseToReopen);
    }
    setAuthMode(mode);
    setActiveTab('auth');
  };

  const handleOpenAddModal = () => {
    if (!currentUser) {
      setPendingAction('addHouse');
      showToast('Please sign in to list a property.', 'error');
      handleOpenAuth('login');
      return;
    }
    setIsAddOpen(true);
  };

  const handleAuthSuccess = (user, message) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage quota errors
    }
    setActiveTab('explore');
    if (pendingHouse) {
      setSelectedHouse(pendingHouse);
      setPendingHouse(null);
    } else if (pendingAction === 'addHouse') {
      setIsAddOpen(true);
      setPendingAction(null);
    }
    showToast(message);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPendingHouse(null);
    setPendingAction(null);
    setSelectedHouse(null);
    setIsAddOpen(false);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (activeTab === 'auth' || activeTab === 'saved' || activeTab === 'visits') {
      setActiveTab('explore');
    }
    showToast('Signed out successfully.');
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedCount}
        inquiriesCount={userInquiries.length}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
        onOpenAddModal={handleOpenAddModal}
      />

      {activeTab === 'explore' && (
        <HeroSection
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          locationFilter={locationFilter}
          onLocationChange={setLocationFilter}
          priceFilter={priceFilter}
          onPriceChange={setPriceFilter}
          locations={locations}
          totalHomes={houses.length}
          onQuickCity={setLocationFilter}
        />
      )}

      <main className="container main-content">
        {activeTab === 'saved' && (
          <div className="section-heading">
            <div>
              <h2>Your Saved Shortlist</h2>
              <p>Homes you&apos;ve shortlisted for your next move.</p>
            </div>
          </div>
        )}

        {activeTab === 'visits' && (
          <div className="section-heading">
            <div>
              <h2>Scheduled Property Visits</h2>
              <p>Your upcoming home tours and owner inquiries.</p>
            </div>
          </div>
        )}

        {activeTab === 'auth' ? (
          <AuthPage
            key={authMode}
            initialMode={authMode}
            onAuthSuccess={handleAuthSuccess}
            onBackToExplore={() => setActiveTab('explore')}
          />
        ) : apiError ? (
          <div className="api-error-banner">
            <ServerCrash size={36} />
            <h3>JSON Backend Not Reachable</h3>
            <p>{apiError}</p>
            <code>npm run dev</code>
            <button
              type="button"
              className="btn btn-primary"
              onClick={fetchData}
            >
              <RefreshCw size={15} /> Retry Connection
            </button>
          </div>
        ) : (activeTab === 'visits' || activeTab === 'saved') && !currentUser ? (
          <div className="empty-state">
            <Lock size={42} />
            <h3>
              {activeTab === 'visits'
                ? 'Sign in to view your scheduled visits'
                : 'Sign in to view your saved homes'}
            </h3>
            <p>
              Create a free account or sign in to access your personal shortlist
              and property visit bookings.
            </p>
            <div className="empty-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleOpenAuth('login')}
              >
                Sign In
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleOpenAuth('register')}
              >
                Create Account
              </button>
            </div>
          </div>
        ) : activeTab === 'visits' ? (
          <VisitsView
            inquiries={userInquiries}
            onExploreClick={() => setActiveTab('explore')}
          />
        ) : (
          <>
            <FilterBar
              typeFilter={typeFilter}
              onTypeChange={setTypeFilter}
              furnishingFilter={furnishingFilter}
              onFurnishingChange={setFurnishingFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={filteredHouses.length}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={resetFilters}
            />

            {loading ? (
              <div className="houses-grid">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="skeleton-card">
                    <div className="skeleton-media" />
                    <div className="skeleton-line wide" />
                    <div className="skeleton-line" />
                    <div className="skeleton-line short" />
                  </div>
                ))}
              </div>
            ) : filteredHouses.length === 0 ? (
              <div className="empty-state">
                {activeTab === 'saved' ? (
                  <>
                    <Heart size={42} />
                    <h3>No saved homes yet</h3>
                    <p>
                      Tap the heart icon on any property card to save it here.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setActiveTab('explore')}
                    >
                      Browse All Homes
                    </button>
                  </>
                ) : (
                  <>
                    <SearchX size={42} />
                    <h3>No properties match your filters</h3>
                    <p>
                      Try increasing your budget or clearing a filter to see more
                      homes.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={resetFilters}
                    >
                      Reset All Filters
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="houses-grid">
                {filteredHouses.map((house) => (
                  <HouseCard
                    key={house.id}
                    house={house}
                    onSelect={setSelectedHouse}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <HouseDetailModal
        house={selectedHouse}
        currentUser={currentUser}
        onClose={() => setSelectedHouse(null)}
        onBookVisit={handleBookVisit}
        onToggleFavorite={handleToggleFavorite}
        onDeleteHouse={handleDeleteHouse}
        onRequireAuth={handleOpenAuth}
      />

      <AddHouseModal
        isOpen={isAddOpen}
        currentUser={currentUser}
        onClose={() => setIsAddOpen(false)}
        onCreateHouse={handleCreateHouse}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
