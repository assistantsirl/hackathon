import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaInfoCircle, FaBook } from 'react-icons/fa';

export default function ContactPage() {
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
      </div>
      <section className="panel contact-panel">
        <div className="panel-heading">
          <div>
            <h2>Contact Us</h2>
            <p>Get in touch with our helpline support team.</p>
          </div>
        </div>
        <div className="contact-card">
          <form className="contact-form">
            <label className="form-field">
              <span>Name</span>
              <input type="text" placeholder="Your name" />
            </label>
            <label className="form-field">
              <span>Email</span>
              <input type="email" placeholder="your@email.com" />
            </label>
            <label className="form-field form-field-full">
              <span>Message</span>
              <textarea rows={5} placeholder="How can we help?" />
            </label>
            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
          <div className="contact-info">
            <h3>Helpline Support</h3>
            <p>Phone: +1 (800) 123-4567</p>
            <p>Email: support@helplinecentral.com</p>
            <p>Address: 123 Support St, Help City, HC 12345</p>
          </div>
        </div>
      </section>
      <footer className="footer">
        <p>&copy; 2026 Helpline Central. All rights reserved.</p>
      </footer>
    </div>
  );
}