import React, { useState } from 'react';
import { Search, ChevronDown, Menu, X } from 'lucide-react';
import GdgLogo from './GdgLogo';

export default function Header({ currentView, onNavigateToMain, onNavigateToEvent }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bevy-header">
      <div className="bevy-header-container">
        <div className="bevy-header-left" onClick={onNavigateToMain} role="button" tabIndex={0}>
          <GdgLogo size={22} />
        </div>

        <nav className={`bevy-header-nav ${mobileOpen ? 'open' : ''}`}>
          <div className="bevy-nav-item has-dropdown">
            <a href="https://developers.google.com/community/gdg" target="_blank" rel="noreferrer" className="bevy-nav-link">
              About GDG <ChevronDown size={14} className="caret-icon" />
            </a>
          </div>

          <button onClick={onNavigateToMain} className={`bevy-nav-btn ${currentView === 'main' ? 'active' : ''}`}>
            Chapters
          </button>

          <button onClick={onNavigateToMain} className={`bevy-nav-btn ${currentView === 'main' ? 'active' : ''}`}>
            Upcoming Events
          </button>

          {currentView === 'main' && (
            <button onClick={onNavigateToEvent} className="bevy-featured-btn">
              Featured: Vibecoding Event
            </button>
          )}

          <button className="bevy-search-btn" aria-label="Search">
            <Search size={18} />
          </button>

          <button className="bevy-login-link" onClick={() => alert('Login dialog')}>
            Log in
          </button>
        </nav>

        <button className="bevy-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
