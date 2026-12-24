
"use client";

export default function Home() {
  return (
    <main className="landing-page">
      {/* Background image and royal overlay */}
      <div className="landing-background" aria-hidden="true" />
      <div className="landing-overlay" aria-hidden="true" />

      {/* Centered landing content */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          MODERN IT TICKETING PLATFORM
        </div>

        <h1>
          Support Requests.
          <span> Seamlessly Resolved.</span>
        </h1>

        <p className="hero-subtitle">
          Raise, track and resolve support tickets faster with one
          streamlined platform.
        </p>

        <div className="hero-actions">
          <a href="/admin/login" className="btn btn-admin">
            Admin Login
            <span aria-hidden="true">↗</span>
          </a>

          <a href="/login" className="btn btn-client">
            Client Login
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <a href="/register" className="register-link">
          Register your account
        </a>

        <div className="trust-points">
          <span>Smart Tracking</span>
          <i>•</i>
          <span>Faster Resolution</span>
          <i>•</i>
          <span>Secure</span>
          <i>•</i>
          <span>Easy to Use</span>
        </div>
      </div>

      {/* Fixed bottom footer */}
      <footer className="landing-footer">
        © 2026 Cyrasoft Pvt. Ltd. All rights reserved.
      </footer>
    </main>
  );
}
