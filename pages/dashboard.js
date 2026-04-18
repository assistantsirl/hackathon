import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaSignOutAlt, FaPlus, FaEdit, FaTrash, FaSearch, FaInfoCircle, FaBook } from 'react-icons/fa';

const initialHelplines = [
  {
    id: 1,
    title: 'Mental Health Support',
    details: 'Talk to a trained counselor for emotional support and crisis care.',
    phone: '+1 (800) 123-4567',
    category: 'Counseling',
    status: 'Ready',
  },
  {
    id: 2,
    title: 'Emergency Rescue',
    details: 'Immediate help for accidents, fires, or urgent danger.',
    phone: '+1 (800) 911-0000',
    category: 'Emergency',
    status: 'Active',
  },
  {
    id: 3,
    title: 'Community Advice Line',
    details: 'Get connected with local support groups and resources.',
    phone: '+1 (800) 555-9876',
    category: 'Community',
    status: 'Live',
  },
];

export default function Dashboard() {
  const [helplines, setHelplines] = useState(initialHelplines);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Support');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('helplines');
    if (saved) {
      setHelplines(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('helplines', JSON.stringify(helplines));
  }, [helplines]);

  const filteredHelplines = helplines.filter((item) =>
    [item.title, item.details, item.category, item.phone]
      .join(' ')
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const addHelpline = (event) => {
    event.preventDefault();
    if (!title.trim() || !details.trim() || !phone.trim()) return;

    if (editingId) {
      setHelplines((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, title: title.trim(), details: details.trim(), phone: phone.trim(), category }
            : item
        )
      );
      setEditingId(null);
    } else {
      const nextId = helplines.length ? Math.max(...helplines.map((item) => item.id)) + 1 : 1;
      setHelplines([
        {
          id: nextId,
          title: title.trim(),
          details: details.trim(),
          phone: phone.trim(),
          category,
          status: 'New',
        },
        ...helplines,
      ]);
    }

    setTitle('');
    setDetails('');
    setPhone('');
    setCategory('Support');
    setShowModal(false);
  };

  const editHelpline = (id) => {
    const item = helplines.find((h) => h.id === id);
    if (item) {
      setTitle(item.title);
      setDetails(item.details);
      setPhone(item.phone);
      setCategory(item.category);
      setEditingId(id);
      setShowModal(true);
    }
  };

  const cancelEdit = () => {
    setTitle('');
    setDetails('');
    setPhone('');
    setCategory('Support');
    setEditingId(null);
    setShowModal(false);
  };

  const removeHelpline = (id) => {
    setHelplines((current) => current.filter((item) => item.id !== id));
  };

  const toggleStatus = (id) => {
    setHelplines((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = item.status === 'Ready' ? 'Active' : item.status === 'Active' ? 'Live' : 'Ready';
        return { ...item, status: nextStatus };
      })
    );
  };

  const totalActive = helplines.filter((item) => item.status !== 'Resolved').length;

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
        <Link href="/" className="nav-pill">
          <FaSignOutAlt /> Logout
        </Link>
      </div>
      <header className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Helpline Central</span>
          <h1>Stay connected, supported, and safe.</h1>
          <p>
            Discover trusted helplines for emotional support, emergencies, and community care. Add your own
            contacts, manage statuses, and keep help at your fingertips.
          </p>
          <div className="hero-actions">
            <a href="#manage" className="hero-button">
              Explore helplines
            </a>
            <a href="#add" className="hero-button hero-button-secondary">
              Add new contact
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="stats-card">
            <p className="stats-label">Live helplines</p>
            <p className="stats-value">{helplines.length}</p>
            <p className="stats-note">{totalActive} active resources ready to help.</p>
          </div>
        </div>
      </header>

      <main className="main-grid">
        <section className="panel search-panel">
          <div className="panel-heading">
            <div>
              <h2>Search & filter</h2>
              <p>Quickly find the right helpline by category, title, or phone number.</p>
            </div>
          </div>
          <div className="panel-body">
            <input
              type="search"
              placeholder="Search helplines..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field"
            />
            <div className="quick-info">
              <div>
                <span>Total contacts</span>
                <strong>{helplines.length}</strong>
              </div>
              <div>
                <span>Current live</span>
                <strong>{totalActive}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="panel" id="add">
          <div className="panel-heading">
            <div>
              <h2>Manage helplines</h2>
              <p>Add, edit, or remove contacts from your personal directory.</p>
            </div>
            <button type="button" className="add-button" onClick={() => setShowModal(true)}>
              <FaPlus /> Add new
            </button>
          </div>
        </section>

        <section className="panel panel-full" id="manage">
          <div className="panel-heading">
            <div>
              <h2>Helpline directory</h2>
              <p>Manage each contact with easy action buttons and status updates.</p>
            </div>
          </div>
          <div className="helpline-grid">
            {filteredHelplines.length ? (
              filteredHelplines.map((item) => (
                <article key={item.id} className="helpline-card">
                  <div className="card-header">
                    <div>
                      <p className="pill">{item.category}</p>
                      <h3>{item.title}</h3>
                    </div>
                    <span className={`status-badge status-${item.status.toLowerCase()}`}>{item.status}</span>
                  </div>
                  <p className="card-detail">{item.details}</p>
                  <p className="contact-line">Phone: <strong>{item.phone}</strong></p>
                  <div className="card-actions">
                    <button type="button" className="action-button" onClick={() => toggleStatus(item.id)}>
                      Cycle status
                    </button>
                    <button type="button" className="action-button action-button-edit" onClick={() => editHelpline(item.id)}>
                      <FaEdit /> Edit
                    </button>
                    <button type="button" className="action-button action-button-danger" onClick={() => removeHelpline(item.id)}>
                      <FaTrash /> Delete
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <h3>No helplines match your search.</h3>
                <p>Try clearing the search box or adding a new contact.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit helpline' : 'Add new helpline'}</h3>
              <button type="button" className="close-button" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form className="form-grid" onSubmit={addHelpline}>
              <label className="form-field">
                <span>Title</span>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="E.g. Youth Crisis Line" required />
              </label>
              <label className="form-field">
                <span>Phone</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="E.g. +1 800 234 5678" required />
              </label>
              <label className="form-field form-field-full">
                <span>Details</span>
                <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={3} placeholder="Add a short description" required />
              </label>
              <label className="form-field">
                <span>Category</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option>Support</option>
                  <option>Emergency</option>
                  <option>Community</option>
                  <option>Health</option>
                  <option>Legal</option>
                  <option>Financial</option>
                </select>
              </label>
              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={cancelEdit}>
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  {editingId ? 'Update' : 'Add'} helpline
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>&copy; 2026 Helpline Central. All rights reserved.</p>
      </footer>
    </div>
  );
}
