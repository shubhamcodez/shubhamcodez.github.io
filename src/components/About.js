import React from 'react';
import { Navigate } from 'react-router-dom';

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

const offDutyItems = [
  {
    key: 'Bench',
    text: 'Wiring sensors, microcontrollers, and low-level code. Physical electrons do not care about Ctrl+Z.',
  },
  {
    key: 'Miles',
    text: 'Unplugged road runs, which have untangled more stubborn bugs for me than any profiler.',
  },
  {
    key: 'Board',
    text: 'Late-night rapid chess, where my rating is strictly inversely correlated with how past midnight it is.',
  },
  {
    key: 'Aside',
    text: 'Sci-fi movies with teeth, coining unnecessary words mid-conversation, and testing friends with bad jokes.',
  },
];

export const JourneyChart = () => {
  return (
    <section id="about" className="workbench-section" aria-label="Interests and off-duty">
      <div className="workbench-grid">
        {/* Card 01 */}
        <article className="module-card">
          <header className="module-header">
            <span className="module-index">01 · Horizons</span>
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

        {/* Card 02 */}
        <article className="module-card">
          <header className="module-header">
            <span className="module-index">02 · Off-Duty</span>
            <h2 className="module-title">Off the Clock</h2>
          </header>

          <ul className="bench-list">
            {offDutyItems.map((item) => (
              <li key={item.key} className="bench-row">
                <span className="bench-key">{item.key}</span>
                <span className="bench-val">{item.text}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};

const About = () => <Navigate to="/#about" replace />;

export default About;
