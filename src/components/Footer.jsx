import React from 'react';
import GdgLogo from './GdgLogo';
import { TwitterIcon, LinkedinIcon, YoutubeIcon } from './BrandIcons';

export default function Footer({ onNavigateToMain }) {
  return (
    <footer className="bevy-footer">
      <div className="bevy-footer-container">
        <div className="bevy-footer-grid">
          {/* Col 1: Brand */}
          <div className="footer-col-brand" onClick={onNavigateToMain} style={{ cursor: 'pointer' }}>
            <GdgLogo size={22} />
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="quick-links-list">
              <li><a href="https://developers.google.com/community/gdg" target="_blank" rel="noreferrer">&rsaquo; About GDG</a></li>
              <li><button onClick={onNavigateToMain} className="footer-link-btn">&rsaquo; Chapters</button></li>
              <li><button onClick={onNavigateToMain} className="footer-link-btn">&rsaquo; Upcoming Events</button></li>
              <li><a href="https://developers.google.com/terms/site-terms" target="_blank" rel="noreferrer">&rsaquo; Participation Terms</a></li>
              <li><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">&rsaquo; Privacy</a></li>
              <li><a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">&rsaquo; Terms</a></li>
            </ul>
          </div>

          {/* Col 3: Social Links */}
          <div className="footer-col-social">
            <h4 className="footer-title">Social</h4>
            <div className="bevy-social-icons">
              <a href="https://twitter.com/googledevgroups" target="_blank" rel="noreferrer" title="X (Twitter)">
                <TwitterIcon size={16} />
              </a>
              <a href="https://www.linkedin.com/showcase/community-groups-program-gdg/" target="_blank" rel="noreferrer" title="LinkedIn">
                <LinkedinIcon size={16} />
              </a>
              <a href="https://www.youtube.com/gdgs" target="_blank" rel="noreferrer" title="YouTube">
                <YoutubeIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="bevy-footer-bottom">
          <div className="footer-copy">
            © 2026 Google • <button onClick={onNavigateToMain} className="footer-inline-link">Upcoming Events</button>
          </div>
          <div className="footer-bevy-credit">
            Powered by <span className="bevy-badge-pill">Bevy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
