import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaInfoCircle, FaBook } from 'react-icons/fa';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setMessage('Logging in...');
    // Simulate API call
    setTimeout(() => {
      setMessage('Login successful. Redirecting to dashboard...');
      router.push('/dashboard');
    }, 1500);
  };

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
      <section className="panel auth-panel">
        <div className="panel-heading">
          <div>
            <h2>Login</h2>
            <p>Access your helpline dashboard quickly and securely.</p>
          </div>
        </div>
        <div className="auth-card">
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label className="form-field">
              <span>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </label>
            {message ? <p className="auth-message">{message}</p> : null}
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <div className="auth-footer">
            <p>
              New here?{' '}
              <Link href="/signup" className="alt-link">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </section>
      <footer className="footer">
        <p>&copy; 2026 Helpline Central. All rights reserved.</p>
      </footer>
    </div>
  );
}
