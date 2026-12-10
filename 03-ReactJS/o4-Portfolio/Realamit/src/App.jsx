
import React from "react";
import "./App.css";

const LinkItem = ({ icon, title, subtitle, url }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="link-card"
    >
      <div className="link-icon">{icon}</div>

      <div className="link-content">
        <span>{title}</span>
        {subtitle && <small>{subtitle}</small>}
      </div>

      <span className="more">⋮</span>
    </a>
  );
};

const Section = ({ title, children }) => {
  return (
    <section className="link-section">
      <h3>{title}</h3>
      <div className="link-list">{children}</div>
    </section>
  );
};

function App() {
  return (
    <main className="page">

      <div className="profile-container">

        {/* Profile Header */}
        <header className="profile-header">
          <div className="main-avatar">🧑🏻‍💻</div>

          <h1>Core Logic</h1>

          <p>
            Learn. Build. Grow.
            <br />
            Turning ideas into real-world projects.
          </p>

          <div className="social-icons">
            <a href="https://github.com/" target="_blank">GitHub</a>
            <a href="https://youtube.com/" target="_blank">YouTube</a>
            <a href="https://discord.com/" target="_blank">Discord</a>
          </div>
        </header>

        {/* Support Links */}
        <Section title="Support Core Logic">

          <LinkItem
            icon="🥤"
            title="Support Core Logic | via UPI"
            url="https://example.com"
          />

          <LinkItem
            icon="☕"
            title="Buy us a coffee ♡"
            url="https://buymeacoffee.com/"
          />

          <LinkItem
            icon="▶️"
            title="YouTube"
            url="https://youtube.com/"
          />

          <LinkItem
            icon="🎮"
            title="Join our Discord"
            subtitle="Discord Server • Free to join"
            url="https://discord.com/"
          />

          <LinkItem
            icon="💡"
            title="Project discussion submission"
            url="https://forms.google.com/"
          />

          <LinkItem
            icon="📋"
            title="Resume Review, submit it here."
            url="https://forms.google.com/"
          />

        </Section>

        {/* Personal X Handles */}
        <Section title="Personal X handles">

          <LinkItem
            icon="👨🏻‍💻"
            title="Arsh Tiwari"
            url="https://x.com/"
          />

          <LinkItem
            icon="👩🏻"
            title="Priyanshi Bothra"
            url="https://x.com/"
          />

        </Section>

        {/* Portfolios */}
        <Section title="Our portfolios">

          <LinkItem
            icon="👨🏻‍💻"
            title="Portfolio, Arsh"
            url="https://example.com"
          />

          <LinkItem
            icon="👩🏻‍💻"
            title="Portfolio, Priyanshi"
            url="https://example.com"
          />

        </Section>

        {/* GitHub */}
        <Section title="GitHub">

          <LinkItem
            icon="🐙"
            title="Arsh Tiwari · GitHub"
            url="https://github.com/"
          />

          <LinkItem
            icon="💻"
            title="Priyanshi Bothra · GitHub"
            url="https://github.com/"
          />

        </Section>

        {/* LeetCode */}
        <Section title="Leetcode links">

          <LinkItem
            icon="⚫"
            title="Leetcode, Arsh"
            url="https://leetcode.com/"
          />

          <LinkItem
            icon="⚫"
            title="Leetcode, Priyanshi"
            url="https://leetcode.com/"
          />

        </Section>

        {/* YouTube Video */}
        <section className="video-section">
          <div className="video-card">
            <div className="video-heading">
              <span>Core Logic</span>
              <span>▶ Watch Playlist</span>
            </div>

            <iframe
              src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
              title="Core Logic Video"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </section>

        {/* Footer */}
        <footer>
          <h3>Core Logic</h3>
          <p>Keep Learning. Keep Building.</p>
          <span>Made with ❤️</span>
        </footer>

      </div>
    </main>
  );
}

export default App;
