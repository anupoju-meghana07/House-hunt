import React from 'react';
import { Home, Heart, CalendarCheck, Plus, LogIn, LogOut } from 'lucide-react';

export default function Navbar({
  activeTab,
  onTabChange,
  savedCount,
  inquiriesCount,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenAddModal,
}) {
  const firstName = currentUser?.name?.split(' ')[0] || 'User';
  const initials = (currentUser?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <button
          type="button"
          className="brand"
          onClick={() => onTabChange('explore')}
        >
          <span className="brand-icon">
            <Home size={20} strokeWidth={2.4} />
          </span>
          <span className="brand-text">
            House<strong>Hunt</strong>
          </span>
        </button>

        <nav className="nav-tabs" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'explore' ? 'active' : ''}`}
            onClick={() => onTabChange('explore')}
          >
            Explore Homes
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => onTabChange('saved')}
          >
            <Heart size={15} />
            Saved
            {savedCount > 0 && <span className="nav-badge">{savedCount}</span>}
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'visits' ? 'active' : ''}`}
            onClick={() => onTabChange('visits')}
          >
            <CalendarCheck size={15} />
            Visits
            {inquiriesCount > 0 && (
              <span className="nav-badge accent">{inquiriesCount}</span>
            )}
          </button>
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <div className="user-menu">
              <span className="user-pill" title={`${currentUser.name} (${currentUser.role})`}>
                <span className="user-avatar-sm">{initials}</span>
                <span className="user-name-sm">{firstName}</span>
              </span>
              <button
                type="button"
                className="btn-icon-ghost"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="auth-nav-group">
              <button
                type="button"
                className={`btn btn-outline btn-sm ${activeTab === 'auth' ? 'active-auth' : ''}`}
                onClick={() => onOpenAuth('login')}
              >
                <LogIn size={15} />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                className="btn btn-soft-accent btn-sm"
                onClick={() => onOpenAuth('register')}
              >
                Register
              </button>
            </div>
          )}

          <button
            type="button"
            className="btn btn-primary"
            onClick={onOpenAddModal}
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>List Property</span>
          </button>
        </div>
      </div>
    </header>
  );
}
