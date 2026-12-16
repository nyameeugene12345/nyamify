import { useNavigate } from 'react-router-dom';
import {
  BarChart3, Boxes, FileText, Users, CalendarDays, BriefcaseBusiness, ShieldCheck,
  GraduationCap, ArrowRight, LockKeyhole, Sparkles
} from 'lucide-react';

const sections = {
  tools: {
    eyebrow: 'BUSINESS MANAGEMENT',
    title: 'Business Tools',
    description: 'Practical tools to help entrepreneurs organise and understand their businesses.',
    cards: [
      { title: 'Sales Tracker', description: 'Record sales, monitor payments and manage customer balances.', icon: BarChart3, action: 'sales' },
      { title: 'Stock Manager', description: 'Organise products and monitor available inventory.', icon: Boxes, status: 'Coming soon' },
      { title: 'Invoice Generator', description: 'Prepare professional invoices for your customers.', icon: FileText, status: 'Coming soon' }
    ]
  },
  connect: {
    eyebrow: 'THE NYAMIFY NETWORK',
    title: 'NYAMIFY Connect',
    description: 'A place for entrepreneurs, professionals and creative people to meet and exchange ideas.',
    cards: [
      { title: 'Discover People', description: 'Find entrepreneurs, professionals and creators.', icon: Users, status: 'In development' },
      { title: 'Business Profiles', description: 'Give your business a place to introduce its products and services.', icon: BriefcaseBusiness, status: 'In development' },
      { title: 'Community Feed', description: 'Share updates, ideas and useful knowledge.', icon: Sparkles, status: 'In development' }
    ]
  },
  events: {
    eyebrow: 'MEET. SHARE. COLLABORATE.',
    title: 'Events',
    description: 'Discover business gatherings, learning sessions and social events.',
    cards: [
      { title: 'Discover Events', description: 'Explore events organised by the NYAMIFY community.', icon: CalendarDays, status: 'In development' },
      { title: 'Create an Event', description: 'Plan an event and invite friends, customers or business contacts.', icon: Users, status: 'In development' }
    ]
  },
  learning: {
    eyebrow: 'LEARN WITHOUT LIMITS',
    title: 'AI Learning',
    description: 'Learn practical digital skills and discover how technology can support everyday work.',
    cards: [
      { title: 'AI Fundamentals', description: 'Understand AI concepts and everyday applications.', icon: GraduationCap, status: 'Coming soon' },
      { title: 'AI for Business', description: 'Explore ways to use AI in business operations.', icon: Sparkles, status: 'Coming soon' }
    ]
  },
  account: {
    eyebrow: 'YOUR PERSONAL SPACE',
    title: 'My Account',
    description: 'Your profile, membership and account preferences will be managed here.',
    cards: [
      { title: 'Personal Profile', description: 'Manage your personal information and profile.', icon: Users, status: 'Login not connected' },
      { title: 'Business Profile', description: 'Manage your business identity and details.', icon: BriefcaseBusiness, status: 'Coming soon' },
      { title: 'Membership', description: 'Manage access to NYAMIFY Business Tools.', icon: LockKeyhole, status: 'Payments not connected' }
    ]
  },
  admin: {
    eyebrow: 'PLATFORM MANAGEMENT',
    title: 'Admin Dashboard',
    description: 'The future control centre for managing users, community activity and platform operations.',
    cards: [
      { title: 'User Management', description: 'Review and manage platform accounts.', icon: Users, status: 'Not connected' },
      { title: 'Membership Management', description: 'Monitor subscriptions and access.', icon: LockKeyhole, status: 'Not connected' },
      { title: 'Community Moderation', description: 'Review reports and manage community safety.', icon: ShieldCheck, status: 'Not connected' }
    ]
  }
};

export default function PlatformSection({ section }) {
  const navigate = useNavigate();
  const page = sections[section];

  return (
    <section className="platform-section">
      <div className="platform-section-heading">
        <span>{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </div>

      {section === 'admin' && (
        <div className="platform-notice">
          <LockKeyhole size={19} />
          <div>
            <strong>Admin preview only</strong>
            <p>Administrator sign-in and permissions have not been connected yet. This page does not provide real admin access.</p>
          </div>
        </div>
      )}

      {section === 'account' && (
        <div className="platform-notice">
          <LockKeyhole size={19} />
          <div>
            <strong>Account services are not active yet</strong>
            <p>Sign-in, profile storage and membership payments will be connected in a later development stage.</p>
          </div>
        </div>
      )}

      <div className="platform-card-grid">
        {page.cards.map(card => {
          const Icon = card.icon;
          return (
            <article className="platform-feature-card" key={card.title}>
              <div className="platform-feature-icon"><Icon size={23} /></div>
              <span className="platform-card-status">{card.status || 'Available'}</span>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              {card.action === 'sales' ? (
                <button onClick={() => navigate('/sales-tracker')}>
                  Open Sales Tracker <ArrowRight size={16} />
                </button>
              ) : (
                <span className="platform-card-upcoming">{card.status}</span>
              )}
            </article>
          );
        })}
      </div>

      <div className="platform-bottom-note">
        <Sparkles size={17} />
        <span>NYAMIFY — Imagine. Create. Innovate.</span>
      </div>
    </section>
  );
}

