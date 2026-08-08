import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import EventDetailsPage from './pages/EventDetailsPage';
import MainLandingPage from './pages/MainLandingPage';

export default function App() {
  // Requirement: Default view is the 2nd URL (Build With AI event page)
  const [currentView, setCurrentView] = useState('event');

  useEffect(() => {
    // Handle browser back / forward buttons
    const handlePopState = (e) => {
      if (e.state && e.state.view) {
        setCurrentView(e.state.view);
      } else {
        setCurrentView('event');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToMain = () => {
    setCurrentView('main');
    window.history.pushState({ view: 'main' }, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToEvent = () => {
    setCurrentView('event');
    window.history.pushState({ view: 'event' }, '', '/events/details/build-with-ai-vibecoding');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <Header 
        currentView={currentView}
        onNavigateToMain={navigateToMain}
        onNavigateToEvent={navigateToEvent}
      />

      <main className="app-main-content">
        {currentView === 'event' ? (
          <EventDetailsPage onNavigateToMain={navigateToMain} />
        ) : (
          <MainLandingPage onNavigateToEvent={navigateToEvent} />
        )}
      </main>

      <Footer onNavigateToMain={navigateToMain} />
    </div>
  );
}
