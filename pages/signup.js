import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaInfoCircle, FaBook } from 'react-icons/fa';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setMessage('Please complete all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    setLoading(true);
    setMessage('Creating account...');
    // Simulate API call
    setTimeout(() => {
      setMessage('Signup successful. Redirecting to dashboard...');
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
            <h2>Sign Up</h2>
            <p>Create an account to save, manage, and personalize your helpline resources.</p>
          </div>
        </div>
        <div className="auth-card">
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-field">
              <span>Full name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </label>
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
                placeholder="Choose a password"
              />
            </label>
            <label className="form-field">
              <span>Confirm password</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat your password"
              />
            </label>
            {message ? <p className="auth-message">{message}</p> : null}
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Signing up...' : 'Sign up'}
            </button>
          </form>
          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link href="/login" className="alt-link">
                Login instead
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
