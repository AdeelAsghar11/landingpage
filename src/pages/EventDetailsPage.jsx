import React, { useState } from 'react';
import { Calendar, MapPin, ExternalLink, ShieldCheck, FileText } from 'lucide-react';
import { FacebookIcon, TwitterIcon, LinkedinIcon } from '../components/BrandIcons';
import { organizers } from '../data/organizers';

export default function EventDetailsPage({ onNavigateToMain }) {
  const [activeBio, setActiveBio] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bevy-event-page">
      <div className="bevy-container">
        {/* Top Chapter/Event Banner Image */}
        <div className="bevy-banner-box">
          <img src="/chapter_banner.jpg" alt="Google Developer Groups Chapter Banner" className="bevy-banner-img" />
        </div>

        {/* Hero Event Details */}
        <div className="bevy-hero-info">
          <h1 className="bevy-event-title">Algothon: Workshop + Hackathon</h1>

          <p className="bevy-address-line">
            B26 Seminar Hall, COMSATS University Islamabad, Wah Campus, Quaid Avenue, Wah Cantt, 47040
          </p>

          <p className="bevy-chapter-line">
            <button onClick={onNavigateToMain} className="chapter-link-btn">
              Google Developer Groups on Campus (GDGoC) — Wah
            </button>
          </p>

          <p className="bevy-excerpt">
            Algothon is a two-day immersive technology event designed to empower students, developers, and tech enthusiasts...
          </p>

          {/* Social Icons Row */}
          <div className="bevy-social-share-row">
            <button onClick={handleShare} className="social-circle-btn" title="Facebook">
              <FacebookIcon size={14} />
            </button>
            <button onClick={handleShare} className="social-circle-btn" title="X (Twitter)">
              <TwitterIcon size={14} />
            </button>
            <button onClick={handleShare} className="social-circle-btn" title="LinkedIn">
              <LinkedinIcon size={14} />
            </button>
            <button onClick={handleShare} className="social-circle-btn" title="Email">
              &#9993;
            </button>
            {copied && <span className="copied-toast">Link copied!</span>}
          </div>
        </div>
      </div>

      {/* Sticky Full-width Date & RSVP Gray Bar */}
      <div className="bevy-gray-info-bar">
        <div className="bevy-container bar-content">
          <span className="date-time-text">Sep 29 – Sep 30, 10:00 AM – 4:00 PM (GMT+5)</span>
          <span className="rsvp-text">95 RSVP'd</span>
        </div>
      </div>

      <div className="bevy-container">
        {/* About Section Grid */}
        <div className="bevy-about-grid">
          {/* Left Column: Key Themes */}
          <div className="about-left-col">
            <h3 className="key-themes-title">Key Themes</h3>
            <div className="key-themes-pills">
              <span className="theme-pill">Workshop</span>
              <span className="theme-pill">Hackathon</span>
              <span className="theme-pill">Skill Development</span>
              <span className="theme-pill">Community Building</span>
            </div>
          </div>

          {/* Right Column: About Text */}
          <div className="about-right-col">
            <h2 className="about-heading">About this event</h2>

            <div className="about-text-content">
              <p className="exclusive-note-banner">
                <strong>Note:</strong> <em>This event is exclusively organized for the students of COMSATS University Islamabad, Wah Campus (CUI Wah).</em>
              </p>

              <h3 className="sub-heading">Algothon: Workshop + Hackathon</h3>
              <p className="sub-tagline">Organized by Google Developer Groups on Campus (GDGoC) — Wah</p>

              <p>
                <strong>Algothon</strong> is a two-day immersive technology event designed to empower students, developers, 
                and tech enthusiasts through a combination of hands-on learning and competitive innovation. The event brings 
                together a technical workshop and a hackathon experience, creating a platform where participants can learn new 
                skills, collaborate with peers, and transform ideas into impactful solutions.
              </p>

              <p>
                The first phase of the event focuses on a guided workshop where participants will explore essential technical 
                concepts, tools, and industry-relevant practices. Through interactive sessions and practical demonstrations, 
                attendees will gain the knowledge and confidence needed to approach real-world challenges.
              </p>

              <p>
                Following the workshop, participants will enter the hackathon phase, where they will apply their skills to 
                solve creative problems, build innovative projects, and showcase their technical abilities. The hackathon 
                encourages teamwork, problem-solving, and experimentation while providing an opportunity for students to 
                experience the environment of real-world development.
              </p>

              <p>
                Algothon aims to strengthen the local developer ecosystem by connecting students, mentors, and technology 
                enthusiasts. It promotes a culture of continuous learning, collaboration, and innovation while helping 
                participants enhance their technical skills, creativity, and confidence.
              </p>

              <p>
                Through this initiative, <strong>GDGoC Wah</strong> strives to create meaningful opportunities for students to 
                explore emerging technologies, build solutions, and become future-ready developers and innovators.
              </p>

              <p className="highlight-callout">
                Join us at <strong>Algothon: Workshop + Hackathon</strong> — where learning meets innovation and ideas turn into reality.
              </p>
            </div>
          </div>
        </div>

        {/* Code of Conduct Card */}
        <div className="bevy-coc-card">
          <div className="coc-header flex-items-center gap-2">
            <ShieldCheck size={26} color="#1a73e8" />
            <h2 className="coc-title">Code of Conduct</h2>
          </div>
          <p className="coc-sub">
            Algothon: Workshop + Hackathon • Google Developer Groups on Campus (GDGoC) — Wah
          </p>

          <p className="coc-intro">
            Google Developer Groups on Campus (GDGoC) — Wah is committed to providing a welcoming, inclusive, 
            and respectful environment for all participants, speakers, mentors, organizers, volunteers, and guests 
            during Algothon: Workshop + Hackathon. By participating in this event, all attendees agree to follow these guidelines:
          </p>

          <div className="coc-rules-grid">
            <div className="coc-rule-item">
              <h4>1. Respect and Inclusion</h4>
              <ul>
                <li>Treat all participants, organizers, speakers, and volunteers with respect and professionalism.</li>
                <li>Welcome people of all backgrounds, experiences, and skill levels.</li>
                <li>Encourage a positive learning environment where everyone feels comfortable participating.</li>
              </ul>
            </div>

            <div className="coc-rule-item">
              <h4>2. Professional Conduct</h4>
              <ul>
                <li>Maintain respectful communication and behavior throughout the event.</li>
                <li>Avoid harassment, discrimination, bullying, or any form of inappropriate conduct.</li>
                <li>Respect different opinions, ideas, and approaches during discussions and teamwork.</li>
              </ul>
            </div>

            <div className="coc-rule-item">
              <h4>3. Collaboration and Learning</h4>
              <ul>
                <li>Promote teamwork, knowledge sharing, and constructive feedback.</li>
                <li>Support fellow participants and encourage a community-driven learning experience.</li>
                <li>Give credit to others for their ideas, contributions, and work.</li>
              </ul>
            </div>

            <div className="coc-rule-item">
              <h4>4. Hackathon Guidelines</h4>
              <ul>
                <li>Participants must follow fair-play practices and demonstrate originality in their submissions.</li>
                <li>Do not engage in plagiarism, cheating, or unauthorized use of others' work.</li>
                <li>Respect judging criteria and decisions made by the organizing and judging panels.</li>
              </ul>
            </div>

            <div className="coc-rule-item">
              <h4>5. Safety and Responsibility</h4>
              <ul>
                <li>Follow all venue rules, event instructions, and safety guidelines.</li>
                <li>Respect event facilities, equipment, and resources.</li>
                <li>Report any concerns or violations to the organizers.</li>
              </ul>
            </div>

            <div className="coc-rule-item">
              <h4>6. Online and Offline Behavior</h4>
              <ul>
                <li>Maintain professionalism in all event-related communication channels, including social media, online groups, and during physical sessions.</li>
                <li>Do not share harmful, offensive, or inappropriate content related to the event.</li>
              </ul>
            </div>

            <div className="coc-rule-item col-span-full">
              <h4>7. Reporting Violations</h4>
              <p>
                If you experience or witness behavior that violates this Code of Conduct, please contact the event organizers. 
                All concerns will be handled responsibly and with respect for privacy.
              </p>
              <p className="coc-footer-note mt-2">
                GDGoC Wah reserves the right to take appropriate action, including removal from the event, against individuals who violate this Code of Conduct.
                <br />
                <em>Together, we aim to build a safe, inclusive, and innovative community where everyone can learn, create, and grow.</em>
              </p>
            </div>
          </div>
        </div>

        {/* When & Where Gray Box */}
        <div className="bevy-when-where-box">
          <div className="when-col">
            <div className="icon-circle">
              <Calendar size={18} />
            </div>
            <div>
              <h4 className="when-where-title">When</h4>
              <p className="when-text">Tuesday &amp; Wednesday, September 29 – 30, 2026</p>
              <p className="when-subtext">10:00 AM – 4:00 PM (GMT+5)</p>
            </div>
          </div>

          <div className="where-col">
            <div className="icon-circle">
              <MapPin size={18} />
            </div>
            <div>
              <h4 className="when-where-title">Where</h4>
              <p className="where-text">B26 Seminar Hall, COMSATS University Islamabad, Wah Campus</p>
              <p className="where-subtext">Quaid Avenue</p>
              <p className="where-subtext">Wah Cantt, Punjab 47040</p>
            </div>
          </div>

          <div className="map-col">
            <div className="mini-map-preview">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=B26%20Seminar%20Hall%2C%20COMSATS%20University%20Islamabad%2C%20Wah%20Campus%20Quaid%20Avenue%20Wah%20Cantt%2C%20Punjab%2047040" 
                target="_blank" 
                rel="noreferrer"
                className="maps-link-tag"
              >
                Maps <ExternalLink size={12} />
              </a>
              <div className="map-pin-red">&bull;</div>
            </div>
          </div>
        </div>

        {/* Discussions Section */}
        <div className="bevy-discussions-section">
          <div className="discussions-top flex-between">
            <h3 className="discussions-title">Discussions</h3>
            <button className="bevy-outline-btn">Login to add discussion</button>
          </div>

          <div className="discussions-empty-box">
            <p>No discussions are currently posted</p>
            <button className="bevy-primary-btn mt-3">Login to add discussion</button>
          </div>
        </div>

        {/* Organizers Section */}
        <div className="bevy-organizers-section">
          <h2 className="organizers-main-heading">Organizers</h2>

          <div className="bevy-organizers-grid">
            {organizers.map((org) => (
              <div key={org.id} className="bevy-organizer-card">
                <div className="avatar-wrapper">
                  <img src={org.avatar} alt={org.name} className="circle-avatar-img" />
                  {org.twitter && org.twitter !== '#' && (
                    <div className="avatar-social-badge" title="Twitter">
                      <TwitterIcon size={12} />
                    </div>
                  )}
                </div>

                <h3 className="org-name">{org.name}</h3>
                <p className="org-role">{org.role}</p>

                <button 
                  className="see-bio-btn"
                  onClick={() => setActiveBio(activeBio === org.id ? null : org.id)}
                >
                  {activeBio === org.id ? 'Hide bio' : 'See bio'}
                </button>

                {activeBio === org.id && (
                  <div className="bio-popover">
                    <p>{org.bio}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
