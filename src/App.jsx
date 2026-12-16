import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Menu, X, Sparkles, BrainCircuit,
  Code2, Palette, Users, BriefcaseBusiness, BarChart3,
  FileText, Boxes, Lightbulb, Zap, Globe2, ChevronRight
} from 'lucide-react';
import './App.css';
import SalesTracker from './pages/SalesTracker';

const services = [
  { icon: BrainCircuit, title: 'AI & Automation', text: 'Discover practical ways artificial intelligence can simplify everyday work and business operations.', tag: 'WORK SMARTER' },
  { icon: Code2, title: 'Technology', text: 'Turn ideas into websites, applications and digital solutions that solve real problems.', tag: 'BUILD THE FUTURE' },
  { icon: Palette, title: 'Creative Studio', text: 'Bring your ideas to life through design, branding, content and creative collaboration.', tag: 'CREATE SOMETHING' },
  { icon: Users, title: 'Entrepreneur Network', text: 'Connect with people, exchange ideas and discover opportunities to collaborate.', tag: 'GROW TOGETHER' }
];

const tools = [
  { icon: BarChart3, title: 'Sales Tracker', text: 'Understand your sales and monitor your business performance.' },
  { icon: Boxes, title: 'Stock Manager', text: 'Keep track of products, inventory and available stock.' },
  { icon: FileText, title: 'Invoice Generator', text: 'Create clear, professional invoices for your customers.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Everyone');
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span>NYAMIFY<small>DIGITAL INNOVATIONS</small></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#ecosystem" onClick={closeMenu}>Explore</a>
          <a href="#tools" onClick={closeMenu}>Business Tools</a>
          <a href="#workspace" onClick={closeMenu}>Workspace</a>
          <a href="#community" onClick={closeMenu}>Community</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </div>

        <a href="#join" className="nav-cta">Get Started <ArrowUpRight size={16}/></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-glow"></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse"></span> A NEW WAY TO EXPERIENCE TECHNOLOGY</div>
          <h1>Technology should<br/>be for <span>everyone.</span></h1>
          <p className="hero-description">
            Discover AI. Build smarter businesses. Create without limits.
            Connect with people who believe in turning ideas into reality.
          </p>
          <div className="hero-actions">
            <a href="#ecosystem" className="button-primary">Explore NYAMIFY <ArrowRight size={18}/></a>
            <a href="#about" className="button-secondary">Discover our mission</a>
          </div>
          <div className="hero-note"><Sparkles size={15}/> Imagine. Create. Innovate.</div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="hero-symbol">N</div>
          <div className="floating-card card-ai"><BrainCircuit/><span><b>AI for everyone</b><small>Make everyday work smarter</small></span></div>
          <div className="floating-card card-ideas"><Lightbulb/><span><b>Ideas into action</b><small>Build something meaningful</small></span></div>
          <div className="visual-caption">THE DIGITAL INNOVATION ECOSYSTEM</div>
        </div>
        <div className="hero-bottom"><span>01 / INNOVATION</span><span>BUILT FOR PEOPLE. POWERED BY IDEAS.</span><span>SCROLL TO EXPLORE ?</span></div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-label">01 — WHY NYAMIFY</div>
        <div className="intro-grid">
          <h2>Bringing the power of technology <span>closer to you.</span></h2>
          <div className="intro-copy">
            <p>Technology is changing the world, but many individuals and small businesses still struggle to access or understand the tools that could make their work easier.</p>
            <p>NYAMIFY exists to help close that gap. We make digital innovation practical, accessible and useful in everyday life.</p>
            <a href="#ecosystem" className="text-link">Explore our vision <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="ecosystem-section" id="ecosystem">
        <div className="section-heading">
          <div><div className="section-label">02 — THE ECOSYSTEM</div><h2>One platform.<br/><span>Endless possibilities.</span></h2></div>
          <p>Whether you're building a business, exploring AI or creating something new, there's a place for you here.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return <article className="service-card" key={service.title}>
              <div className="service-top"><span>0{index + 1}</span><Icon size={25}/></div>
              <div className="service-tag">{service.tag}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#join" aria-label={`Explore ${service.title}`}><ArrowUpRight/></a>
            </article>;
          })}
        </div>
      </section>

      <section className="tools-section" id="tools">
        <div className="tools-copy">
          <div className="section-label">03 — PRACTICAL TECHNOLOGY</div>
          <h2>Less confusion.<br/><span>More business clarity.</span></h2>
          <p>You don't need to be a technology expert to run a smarter business. NYAMIFY aims to put useful digital tools within reach of everyday entrepreneurs.</p>
          <a href="#join" className="button-dark">Discover business tools <ArrowRight size={17}/></a>
        </div>
        <div className="tool-list">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return <button type="button" className="tool-item" key={tool.title} onClick={() => { if (tool.title === 'Sales Tracker') navigate('/sales-tracker'); }}>
              <div className="tool-icon"><Icon size={23}/></div>
              <div><span>BUSINESS TOOL 0{index + 1}</span><h3>{tool.title}</h3><p>{tool.text}</p></div>
              <ChevronRight/>
            </button>;
          })}
          <div className="tools-footnote"><Zap size={15}/> Practical solutions for real business challenges.</div>
        </div>
      </section>

      <section className="workspace-section" id="workspace">
        <div className="workspace-art">
          <div className="workspace-window">
            <div className="window-top"><span></span><span></span><span></span><small>NYAMIFY WORKSPACE</small></div>
            <div className="workspace-body">
              <div className="workspace-sidebar"><b>N.</b><i></i><i></i><i></i><i></i></div>
              <div className="workspace-main">
                <small>YOUR CREATIVE SPACE</small><h3>Ideas in progress.</h3>
                <div className="mock-task"><span></span><div><b>Brand identity project</b><small>Design & creative</small></div><em>IN PROGRESS</em></div>
                <div className="mock-task"><span></span><div><b>Business launch plan</b><small>Strategy & planning</small></div><em>PLANNING</em></div>
                <div className="mock-task"><span></span><div><b>New product concept</b><small>Research & ideas</small></div><em>IDEA</em></div>
              </div>
            </div>
          </div>
        </div>
        <div className="workspace-copy">
          <div className="section-label">04 — YOUR CREATIVE SPACE</div>
          <h2>Think freely.<br/><span>Build together.</span></h2>
          <p>A digital workspace designed to help creative minds and entrepreneurs organise projects, develop ideas and work towards something bigger.</p>
          <a href="#join" className="text-link">Discover the workspace <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section className="community-section" id="community">
        <div className="community-content">
          <div className="section-label">05 — THE PEOPLE BEHIND IDEAS</div>
          <h2>Good ideas grow<br/>when <span>people connect.</span></h2>
          <p>Meet entrepreneurs, creatives and innovators. Share what you're working on, ask questions and find people who can help move your ideas forward.</p>
          <div className="community-tabs">
            {['Everyone','Entrepreneurs','Creators'].map(tab => <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>)}
          </div>
          <div className="community-message"><Users size={20}/><div><b>{activeTab === 'Everyone' ? 'A community for curious minds.' : activeTab === 'Entrepreneurs' ? 'A space for business builders.' : 'A home for creative thinkers.'}</b><small>Connect, exchange knowledge and grow together.</small></div></div>
          <a href="#join" className="button-primary">Discover the community <ArrowRight size={17}/></a>
        </div>
        <div className="community-visual"><div className="community-ring"><Users size={65}/><span>IDEAS CONNECT HERE</span></div><div className="community-orbit orbit-a"></div><div className="community-orbit orbit-b"></div></div>
      </section>

      <section className="learning-section">
        <div className="learning-icon"><Globe2 size={32}/></div>
        <div><div className="section-label">06 — LEARN WITHOUT LIMITS</div><h2>Understand AI.<br/><span>Use it in real life.</span></h2><p>From creating invoices to tracking sales and improving customer service, learn how technology can support your everyday work.</p></div>
        <a href="#join" className="button-dark">Explore AI learning <ArrowUpRight size={17}/></a>
      </section>

      <section className="join-section" id="join">
        <div className="join-glow"></div>
        <div className="section-label">YOUR IDEAS HAVE A PLACE HERE</div>
        <h2>The future isn't something<br/>we wait for. <span>We create it.</span></h2>
        <p>Join a growing vision to make technology more accessible, useful and meaningful.</p>
        <a href="mailto:hello@nyamify.com" className="button-primary">Connect with NYAMIFY <ArrowRight size={18}/></a>
        <small>NYAMIFY DIGITAL INNOVATIONS · IMAGINE. CREATE. INNOVATE.</small>
      </section>

      <footer className="footer">
        <a href="#home" className="brand"><span className="brand-mark">N</span><span>NYAMIFY<small>DIGITAL INNOVATIONS</small></span></a>
        <p>Bringing technology closer to everyone.</p>
        <div className="footer-links"><a href="#about">About</a><a href="#ecosystem">Explore</a><a href="#tools">Business Tools</a><a href="#community">Community</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NYAMIFY Digital Innovations.</span><span>Imagine. Create. Innovate.</span></div>
      </footer>
    </main>
  );
}

export default App;


