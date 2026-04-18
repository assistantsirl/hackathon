import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaInfoCircle, FaBook } from 'react-icons/fa';

export default function AboutPage() {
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
        <Link href="/about" className="nav-pill nav-pill-secondary">
          <FaInfoCircle /> About
        </Link>
        <Link href="/resources" className="nav-pill">
          <FaBook /> Resources
        </Link>
      </div>
      <section className="panel about-panel">
        <div className="panel-heading">
          <div>
            <h2>About Helpline Central</h2>
            <p>Learn more about our mission and how we support communities worldwide.</p>
          </div>
        </div>
        <div className="about-content">
          <div className="about-section">
            <h3>Our Mission</h3>
            <p>
              Helpline Central is dedicated to connecting people with the support they need during life's most challenging moments.
              We believe that everyone deserves access to reliable, compassionate help when they need it most.
            </p>
          </div>
          <div className="about-section">
            <h3>What We Do</h3>
            <ul>
              <li>Maintain a comprehensive directory of helplines and support services</li>
              <li>Provide easy access to emergency and crisis resources</li>
              <li>Support community organizations and mental health initiatives</li>
              <li>Educate users about available support options</li>
            </ul>
          </div>
          <div className="about-section">
            <h3>Our Impact</h3>
            <p>
              Since our founding, we've helped connect thousands of people with the resources they need.
              Our platform serves communities across multiple countries, providing 24/7 access to critical support services.
            </p>
          </div>
          <div className="about-section">
            <h3>Get Involved</h3>
            <p>
              Join our mission to support those in need. Whether you're an individual looking to help or an organization
              wanting to list your services, we welcome your participation.
            </p>
            <Link href="/contact" className="cta-link">
              Contact us to learn more
            </Link>
          </div>
        </div>
      </section>
      <footer className="footer">
        <p>&copy; 2026 Helpline Central. All rights reserved.</p>
      </footer>
    </div>
  );
}