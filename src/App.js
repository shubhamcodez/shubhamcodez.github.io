import React, { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import Quant from './components/Quant';
import Resume from './components/Resume';
import Casual from './components/Casual';
import Team from './components/Team';
import Research from './components/Research';
import Coding from './components/quant/Coding';
import Resources from './components/quant/Resources';
import Puzzles from './components/quant/Puzzles';
import SEO from './components/SEO';
import CompaniesDropdown from './components/CompaniesDropdown';
import PaperDetail from './components/PaperDetail';
import About, { JourneyChart } from './components/About';
import SpaceFractalBackdrop, { FRACTAL_MODES } from './components/SpaceFractalBackdrop';

const FRACTAL_EQUATIONS = {
  apollonian: '(k₁ + k₂ + k₃ + k₄)² = 2(k₁² + k₂² + k₃² + k₄²)',
  julia: 'zₙ₊₁ = zₙ² − 0.745 + 0.186i',
  attractor: 'dx/dt = σ(y − x),  dy/dt = x(ρ − z) − y',
  harmonic: 'r = sin(6θ),  θₖ = 71° · k (mod 360°)',
};

const featuredNotes = [
  {
    id: 28,
    date: 'Jan 2026',
    tag: 'Simulation',
    title: 'Predicting the Winner of the Candidates Tournament 2026',
  },
  {
    id: 26,
    date: 'Dec 2025',
    tag: 'Film',
    title: '28 Years Later — A Bold, Thoughtful Reinvention of the Zombie Saga',
  },
  {
    id: 23,
    date: 'Nov 2025',
    tag: 'Equities',
    title: 'What I am holding: Lucid Group, Inc. (LCID)',
  },
  {
    id: 15,
    date: 'Nov 2025',
    tag: 'Books',
    title: 'Animal Farm: Book Review',
  },
  {
    id: 19,
    date: 'Jul 2024',
    tag: 'Build Log',
    title: 'Qualcomm LM Studio Hackathon: Building AutoDoc for Codebases',
  },
];

function HomePage({ fractalMode, setFractalMode }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    const email = 'shubham.singh@nyu.edu';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  const eq = FRACTAL_EQUATIONS[fractalMode] || FRACTAL_EQUATIONS.apollonian;

  return (
    <div className="home-page-content">
      {/* Hero */}
      <section className="hero-section" aria-label="Introduction">
        <div className="hero-copy">
          <div className="hero-identity-row">
            <img
              src={`${process.env.PUBLIC_URL}/santacruz2.jpeg`}
              alt="Shubham Singh"
              className="hero-avatar"
            />
            <div className="hero-identity-meta">
              <div className="hero-status">
                <span className="status-pulse" aria-hidden="true" />
                <span>SpaceX · Post-Training &amp; Evals</span>
              </div>
              <span className="hero-coords">36.97° N, 122.03° W</span>
            </div>
          </div>

          <h1 className="hero-headline">
            Obsessed with figuring out how complex things work — then building simpler ones.
          </h1>

          <p className="hero-bio">
            I&apos;m Shubham, an engineer and researcher splitting time between AI systems, market
            mechanics, and hardware. Currently at{' '}
            <a href="https://www.spacex.com" target="_blank" rel="noopener noreferrer" className="inline-accent-link">
              SpaceX
            </a>{' '}
            working on post-training &amp; evals — building RL environments and data pipelines to
            make RSI for financial markets. Previously founded <strong>Exituity</strong> (wrapped up
            Dec 2026), worked on post-training &amp; human data at <strong>xAI</strong>, and did
            quantitative research at <strong>Blockhouse</strong> &amp; <strong>GoQuant</strong>{' '}
            after grad school at <strong>NYU</strong>.
          </p>

          <p className="hero-bio hero-bio-secondary">
            Most days involve some mix of code, math, road miles, rapid chess, and questionable
            puns.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`email-chip${copied ? ' is-copied' : ''}`}
              title="Click to copy email address"
            >
              <span className="email-chip-dot" aria-hidden="true" />
              <span>{copied ? 'Copied to clipboard' : 'shubham.singh@nyu.edu'}</span>
            </button>

            <div className="hero-quick-links">
              <a href="https://github.com/shubhamcodez" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a
                href="https://scholar.google.com/citations?user=YTCnYh4AAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
              >
                Scholar ↗
              </a>
              <a href="https://x.com/peakshubham" target="_blank" rel="noopener noreferrer">
                X ↗
              </a>
              <a href="https://www.linkedin.com/in/therealshubham" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <Link to="/resume">Resume →</Link>
            </div>
          </div>
        </div>

        {/* Right column: open cosmic fractal stage + sleek segmented switcher */}
        <div className="hero-fractal-dock">
          <div className="fractal-stage-window" aria-hidden="true" />
          <div className="fractal-tuner" role="group" aria-label="Select mathematical pattern">
            <div className="fractal-segmented">
              {FRACTAL_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFractalMode(m.id)}
                  className={`fractal-seg-btn${fractalMode === m.id ? ' is-active' : ''}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="fractal-eq-caption">{eq}</div>
          </div>
        </div>
      </section>

      {/* Modular Focus Cards */}
      <JourneyChart />

      {/* Recent Writing */}
      <section className="home-ledger-section" aria-label="Recent writing">
        <div className="section-bar">
          <div className="section-bar-left">
            <span className="section-index">04 · Writing</span>
            <h2 className="section-heading">Casual Inference</h2>
          </div>
          <Link to="/blog" className="section-all-link">
            All 28 entries →
          </Link>
        </div>

        <div className="ledger-list">
          {featuredNotes.map((note) => (
            <Link
              key={note.id}
              to={`/blog?post=${note.id}`}
              className="ledger-row ledger-row-note"
            >
              <span className="ledger-date">{note.date}</span>
              <div className="ledger-main">
                <span className="ledger-title">{note.title}</span>
              </div>
              <div className="ledger-meta">
                <span className="venue-badge">{note.tag}</span>
                <span className="ledger-arrow" aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Selected Research */}
      <Research hideTitle={true} compact={true} />
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const [fractalMode, setFractalMode] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('fractal');
    return FRACTAL_MODES.some((m) => m.id === q) ? q : 'apollonian';
  });

  const getSEOConfig = () => {
    const baseUrl = 'https://shubhamcodez.github.io/website';

    switch (path) {
      case '/':
        return {
          title: 'Shubham Singh | Engineer & Researcher',
          description:
            'Shubham Singh — NYU graduate, engineer, and researcher. Working at SpaceX on post-training, evals, RL environments, and data pipelines to make RSI for financial markets. Previously founded Exituity (wrapped up Dec 2026) and worked on Post-Training & Human Data at xAI.',
          keywords:
            'Shubham Singh, Shubham Singh NYU, Shubham Singh SpaceX, Shubham Singh DAV Kharghar, Shubham Singh Bharati Vidyapeeth, post-training, evals, RL environments, RSI, financial markets, quantitative researcher, machine learning, algorithmic trading, LLM alignment, SpaceX, xAI, Exituity',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'profile',
        };
      case '/quant':
        return {
          title: 'Quantitative Finance Notes | Shubham Singh',
          description:
            'Quantitative finance coding challenges, brain teasers, and reading lists compiled by Shubham Singh.',
          keywords:
            'Shubham Singh, quantitative finance resources, quant coding challenges, trading puzzles',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/quant/coding':
        return {
          title: 'Quant Coding Problems | Shubham Singh',
          description:
            'Practice coding challenges and interview problems for quantitative finance and algorithmic trading.',
          keywords: 'Shubham Singh, quant coding challenges, algorithmic trading coding',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/quant/resources':
        return {
          title: 'Quant Reading & Resources | Shubham Singh',
          description:
            'Books, papers, courses, and libraries for quantitative finance and machine learning.',
          keywords: 'Shubham Singh, quantitative finance books, quant learning resources',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/quant/puzzles':
        return {
          title: 'Quant Puzzles | Shubham Singh',
          description: 'Probability, statistics, and finance puzzles for quantitative interviews.',
          keywords: 'Shubham Singh, quant puzzles, finance brain teasers',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/resume':
        return {
          title: 'Resume | Shubham Singh',
          description: 'Resume and CV of Shubham Singh.',
          keywords: 'Shubham Singh resume, quantitative researcher CV',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'profile',
        };
      case '/research':
        return {
          title: 'Research | Shubham Singh',
          description:
            'Research papers and preprints by Shubham Singh on LLM alignment, factor models, and machine learning.',
          keywords: 'Shubham Singh, quantitative finance research, LLM alignment, arXiv preprints',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/blog':
        return {
          title: 'Casual Inference — Writing | Shubham Singh',
          description:
            'Essays, simulations, book & film notes, and build logs by Shubham Singh.',
          keywords: 'Shubham Singh, Casual Inference, blog, quantitative finance, machine learning',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/team':
        return {
          title: 'Team | Shubham Singh',
          description: 'Collaborators and background.',
          keywords: 'Shubham Singh, research collaborators',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
      case '/about':
        return {
          title: 'About | Shubham Singh',
          description:
            'Background, curiosities, and projects of Shubham Singh — Post-training & evals at SpaceX; previously founded Exituity (wrapped up Dec 2026) and worked at xAI.',
          keywords: 'Shubham Singh, about, SpaceX, xAI, Exituity, NYU, post-training, RL environments, RSI',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'profile',
        };
      default:
        if (path.startsWith('/research/')) {
          return {
            title: 'Research Paper | Shubham Singh',
            description: 'Research publication by Shubham Singh.',
            keywords: 'Shubham Singh, research paper, machine learning, quantitative finance',
            image: `${baseUrl}/img_nvidia.png`,
            type: 'article',
          };
        }
        return {
          title: 'Shubham Singh',
          description: 'Personal workbench, writing, and research of Shubham Singh.',
          keywords: 'Shubham Singh, SpaceX, xAI, NYU, post-training, RL environments, machine learning, quantitative finance',
          image: `${baseUrl}/img_nvidia.png`,
          type: 'website',
        };
    }
  };

  const seoConfig = getSEOConfig();

  return (
    <div className="App">
      <SpaceFractalBackdrop mode={fractalMode} />
      <SEO {...seoConfig} />

      <div className="app-shell">
        <header className="site-header">
          <Link to="/" className="site-brand" aria-label="Shubham Singh home">
            <span className="brand-orb" aria-hidden="true" />
            <span className="site-brand-name">Shubham Singh</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <ul>
              <li>
                <NavLink to="/" end>
                  Index
                </NavLink>
              </li>
              <li>
                <NavLink to="/research">Research</NavLink>
              </li>
              <li>
                <NavLink to="/blog">Writing</NavLink>
              </li>
              <li>
                <NavLink to="/quant">Quant</NavLink>
              </li>
              <CompaniesDropdown />
            </ul>
          </nav>
        </header>

        <main className="site-main">
          <Routes>
            <Route
              path="/"
              element={<HomePage fractalMode={fractalMode} setFractalMode={setFractalMode} />}
            />
            <Route path="/quant" element={<Quant />} />
            <Route path="/quant/coding" element={<Coding />} />
            <Route path="/quant/resources" element={<Resources />} />
            <Route path="/quant/puzzles" element={<Puzzles />} />
            <Route path="/research" element={<Research />} />
            <Route path="/research/:paperId" element={<PaperDetail />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Casual />} />
            <Route path="/team" element={<Team />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="site-footer-left">
            <span className="brand-orb brand-orb-sm" aria-hidden="true" />
            <span className="footer-copy">Shubham Singh</span>
            <span className="footer-sep" aria-hidden="true">·</span>
            <span className="footer-note">Deep space &amp; side quests</span>
          </div>

          <div className="social-links" aria-label="External profiles">
            <a
              href="https://github.com/shubhamcodez"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <i className="fab fa-github" />
            </a>
            <a
              href="https://scholar.google.com/citations?user=YTCnYh4AAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Google Scholar"
              title="Google Scholar"
            >
              <i className="fas fa-graduation-cap" />
            </a>
            <a
              href="https://x.com/peakshubham"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="X"
              title="X"
            >
              <i className="fab fa-twitter" />
            </a>
            <a
              href="https://www.linkedin.com/in/therealshubham"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <i className="fab fa-linkedin" />
            </a>
            <a
              href="https://www.kaggle.com/shubhamcodez"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Kaggle"
              title="Kaggle"
            >
              <i className="fab fa-kaggle" />
            </a>
            <a
              href="https://www.youtube.com/ShubhamSinghYoutube"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="YouTube"
              title="YouTube"
            >
              <i className="fab fa-youtube" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <AppContent />
    </Router>
  );
}

export default App;
