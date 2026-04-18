import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaSignInAlt, FaUserPlus, FaInfoCircle, FaBook } from 'react-icons/fa';

export default function LandingPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <Link href="/" className="nav-pill">
          <FaHome /> Home
        </Link>
        <Link href="/dashboard" className="nav-pill">
          <FaTachometerAlt /> Admin Dashboard
        </Link>
        <Link href="/contact" className="nav-pill nav-pill-secondary">
          <FaEnvelope /> Contact
        </Link>
        <Link href="/about" className="nav-pill">
          <FaInfoCircle /> About
        </Link>
        <Link href="/resources" className="nav-pill">
          <FaBook /> Resources
        </Link>
        <Link href="/login" className="nav-pill">
          <FaSignInAlt /> Login
        </Link>
        <Link href="/signup" className="nav-pill nav-pill-secondary">
          <FaUserPlus /> Sign Up
        </Link>
      </div>

      <main className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Welcome to Helpline Central</span>
          <h1>Your support network starts with a secure sign-in.</h1>
          <p>
            Log in or create an account to access the full helpline dashboard, manage contacts, and save your
            trusted resources.
          </p>
          <div className="hero-actions">
            <Link href="/login" className="hero-button">
              Login
            </Link>
            <Link href="/signup" className="hero-button hero-button-secondary">
              Sign Up
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="stats-card">
            <p className="stats-label">Secure access</p>
            <p className="stats-value">Dashboard ready</p>
            <p className="stats-note">Login or signup first to continue.</p>
          </div>
        </div>
      </main>
      <footer className="footer">
        <p>&copy; 2026 Helpline Central. All rights reserved.</p>
      </footer>
    </div>
  );
}
