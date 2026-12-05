import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';

const workbenchItems = [
  {
    key: 'Day',
    text: 'Post-training & evals, RL environments, and data pipelines to make RSI for financial markets at SpaceX.',
    href: 'https://www.spacex.com',
    highlight: true,
  },
  {
    key: 'Night',
    text: 'Exploring hardware programming — wiring sensors, microcontrollers, and low-level code.',
  },
  {
    key: 'Study',
    text: 'Studying latent-space geometry of LLM alignment and noisy market microstructure.',
  },
  {
    key: 'Reset',
    text: 'Long road runs and rapid chess games that usually go one move too fast.',
  },
];

const horizonThemes = [
  {
    name: 'Multiplanetary expansion',
    note: 'What engineering and infrastructure look like beyond Earth.',
  },
  {
    name: 'Biolongevity & posthumanism',
    note: 'Treating human biology with an engineer’s curiosity.',
  },
  {
    name: 'Economic & market mechanics',
    note: 'How incentives, liquidity, and prices aggregate messy beliefs.',
  },
  {
    name: 'Internal model alignment',
    note: 'Auditing what AI systems represent internally, not just what they refuse.',
  },
];

const fieldNotes = [
  'Hardware programming has taught me humility: physical electrons do not care about Ctrl+Z.',
  'My rapid chess rating is strictly inversely correlated with how past midnight it is.',
  'An 8 km run without headphones has solved more bugs for me than any profiler.',
  'Still trying to get friends to adopt words I made up mid-conversation.',
];

export const JourneyChart = () => {
  const [noteIdx, setNoteIdx] = useState(0);

  return (
    <section id="about" className="workbench-section" aria-label="About and current focus">
      <div className="workbench-grid">
        {/* Card 01 */}
        <article className="module-card">
          <header className="module-header">
            <span className="module-index">01 · Focus</span>
            <h2 className="module-title">What I&apos;m Up To</h2>
          </header>

          <ul className="bench-list">
            {workbenchItems.map((item) => (
              <li key={item.key} className={`bench-row${item.highlight ? ' is-primary' : ''}`}>
                <span className="bench-key">{item.key}</span>
                <span className="bench-val">
                  {item.href ? (
                    <>
                      Post-training &amp; evals, RL environments, and data pipelines to make RSI for
                      financial markets at{' '}
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-accent-link">
                        SpaceX
                      </a>
                      .
                    </>
                  ) : (
                    item.text
                  )}
                </span>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 02 */}
        <article className="module-card">
          <header className="module-header">
            <span className="module-index">02 · Horizons</span>
            <h2 className="module-title">Rabbit Holes</h2>
          </header>

          <ul className="horizon-list">
            {horizonThemes.map((item) => (
              <li key={item.name} className="horizon-row">
                <span className="horizon-name">{item.name}</span>
                <p className="horizon-note">{item.note}</p>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 03 */}
        <article className="module-card">
          <header className="module-header">
            <span className="module-index">03 · Off-Duty</span>
            <h2 className="module-title">Off the Clock</h2>
          </header>

          <p className="module-prose">
            Big fan of running, chess, sci-fi movies with teeth, coining unnecessary new words, and
            bad jokes. Equally happy running Monte Carlo sims on chess tournaments or arguing about
            Orwell.
          </p>

          <div className="quirk-tags" aria-label="Hobbies">
            <span className="retro-chip">Running</span>
            <span className="retro-chip">Rapid Chess</span>
            <span className="retro-chip">Hardware</span>
            <span className="retro-chip">Neologisms</span>
            <span className="retro-chip">Bad Jokes</span>
          </div>

          <div className="bench-note-box">
            <div className="bench-note-top">
              <span className="bench-note-label">Note {noteIdx + 1} / {fieldNotes.length}</span>
              <button
                type="button"
                onClick={() => setNoteIdx((prev) => (prev + 1) % fieldNotes.length)}
                className="bench-note-btn"
                aria-label="Cycle personal note"
              >
                Next ↻
              </button>
            </div>
            <p className="bench-note-text">{fieldNotes[noteIdx]}</p>
          </div>
        </article>
      </div>
    </section>
  );
};

const About = () => <Navigate to="/#about" replace />;

export default About;
