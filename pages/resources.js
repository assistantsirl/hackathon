import Link from 'next/link';
import { FaHome, FaTachometerAlt, FaEnvelope, FaInfoCircle, FaBook } from 'react-icons/fa';

const resources = [
  {
    title: 'Mental Health First Aid',
    description: 'Learn how to recognize and respond to mental health crises.',
    link: '#',
    category: 'Education',
  },
  {
    title: 'Crisis Intervention Guide',
    description: 'Step-by-step guidance for handling emergency situations.',
    link: '#',
    category: 'Emergency',
  },
  {
    title: 'Support Group Directory',
    description: 'Find local and online support groups for various conditions.',
    link: '#',
    category: 'Community',
  },
  {
    title: 'Wellness Resources',
    description: 'Articles and tools for maintaining mental and emotional health.',
    link: '#',
    category: 'Self-Care',
  },
  {
    title: 'Legal Aid Resources',
    description: 'Information on legal support and rights advocacy.',
    link: '#',
    category: 'Legal',
  },
  {
    title: 'Financial Counseling',
    description: 'Resources for financial stress and debt management.',
    link: '#',
    category: 'Financial',
  },
];

export default function ResourcesPage() {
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
        <Link href="/resources" className="nav-pill nav-pill-secondary">
          <FaBook /> Resources
        </Link>
      </div>
      <section className="panel resources-panel">
        <div className="panel-heading">
          <div>
            <h2>Helpful Resources</h2>
            <p>Explore articles, guides, and tools to support your well-being journey.</p>
          </div>
        </div>
        <div className="resources-grid">
          {resources.map((resource, index) => (
            <article key={index} className="resource-card">
              <div className="resource-header">
                <span className="resource-category">{resource.category}</span>
                <h3>{resource.title}</h3>
              </div>
              <p>{resource.description}</p>
              <a href={resource.link} className="resource-link">
                Learn more →
              </a>
            </article>
          ))}
        </div>
      </section>
      <footer className="footer">
        <p>&copy; 2026 Helpline Central. All rights reserved.</p>
      </footer>
    </div>
  );
}