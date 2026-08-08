import React, { useState } from 'react';
import { Search, CalendarX, Compass } from 'lucide-react';
import { chaptersByRegion } from '../data/chapters';

export default function MainLandingPage({ onNavigateToEvent }) {
  const [activeRegion, setActiveRegion] = useState('Asia, Oceania');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchLocation, setSearchLocation] = useState('');
  const [chapterSearch, setChapterSearch] = useState('');

  const filterChips = [
    'DevFest',
    'Tech Talk / Meetup',
    'Conference',
    'Workshop / hands-on session',
    'Hackathon',
    'Certification Study Group',
    'Google I/O Extended'
  ];

  const regions = Object.keys(chaptersByRegion);

  const filteredChapters = (chaptersByRegion[activeRegion] || []).filter(c => 
    c.name.toLowerCase().includes(chapterSearch.toLowerCase()) ||
    c.city.toLowerCase().includes(chapterSearch.toLowerCase()) ||
    c.country.toLowerCase().includes(chapterSearch.toLowerCase())
  );

  return (
    <div className="bevy-main-page">
      {/* Dark Hero Banner Frame with user's Banner Image */}
      <section className="bevy-main-hero">
        <div className="bevy-container">
          <div className="hero-dark-frame-banner">
            <img src="/chapter_banner.jpg" alt="Google Developer Groups Chapter Banner" className="hero-banner-img" />
            <div className="hero-overlay-text">
              <h1 className="hero-heading">Connect with local developers</h1>
              <p className="hero-subtext">
                Join a Google Developer Group to build new skills and connect with local developers, 
                online and in person. Whether you're a beginner or a pro, all interested in technology are 
                welcome in this inclusive community.
              </p>
            </div>
          </div>

          <div className="hero-cta-wrapper center-text">
            <button className="bevy-primary-btn big-btn" onClick={() => alert('Sign up flow')}>
              Sign up
            </button>
          </div>
        </div>
      </section>

      {/* 'Find an event near you' Section */}
      <section className="bevy-find-events-section">
        <div className="bevy-container">
          <h2 className="section-title center-text">Find an event near you</h2>

          {/* Search Input Bar */}
          <div className="search-bar-container">
            <div className="search-input-box">
              <input 
                type="text" 
                placeholder="Search for a city to find events" 
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="city-search-input"
              />
              <Search size={20} className="search-icon-right" />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="filter-chips-row">
            <span className="filter-by-label">Filter by:</span>
            <div className="chips-scroll-box">
              {filterChips.map((chip) => (
                <button
                  key={chip}
                  className={`filter-chip ${selectedFilter === chip ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(selectedFilter === chip ? 'All' : chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Empty State Section */}
          <div className="empty-events-box">
            <div className="empty-calendar-icon">
              <CalendarX size={36} color="#EA4335" />
            </div>
            <h3 className="empty-heading">No events available right now</h3>
            <p className="empty-subtext">
              There are currently no public upcoming events listed in this view. Check back soon or search another location!
            </p>

            <button className="bevy-outline-btn mt-3" onClick={onNavigateToEvent}>
              View Algothon: Workshop + Hackathon Details &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 'Explore by region' Section */}
      <section className="bevy-regions-section">
        <div className="bevy-container">
          <div className="regions-header-flex">
            <h2 className="section-title">Explore by region</h2>
            <div className="chapter-search-wrap">
              <Search size={16} className="input-search-icon" />
              <input 
                type="text" 
                placeholder="Search for a city or region" 
                value={chapterSearch}
                onChange={(e) => setChapterSearch(e.target.value)}
                className="region-search-input"
              />
            </div>
          </div>

          {/* Region Tabs */}
          <div className="region-tabs-bar">
            {regions.map((region) => (
              <button
                key={region}
                className={`region-tab ${activeRegion === region ? 'active' : ''}`}
                onClick={() => setActiveRegion(region)}
              >
                {region}
              </button>
            ))}
          </div>

          {/* Chapters Grid */}
          <div className="bevy-chapters-grid">
            {filteredChapters.length > 0 ? (
              filteredChapters.map((ch, idx) => (
                <div 
                  key={idx} 
                  className="bevy-chapter-card"
                  onClick={ch.name.includes('COMSATS') ? onNavigateToEvent : undefined}
                >
                  <div className="chapter-badge-line">
                    <span className="chapter-tag">{ch.tag}</span>
                  </div>
                  <h3 className="chapter-title">{ch.name}</h3>
                  <p className="chapter-city">{ch.city}, {ch.country}</p>
                </div>
              ))
            ) : (
              <div className="no-chapters">
                <Compass size={32} />
                <p>No chapters found matching "{chapterSearch}".</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
