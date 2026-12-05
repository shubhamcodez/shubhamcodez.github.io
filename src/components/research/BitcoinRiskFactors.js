import React from 'react';

// Exact OLS fit & diagnostic statistics from Appendix Tables 1 & 7 of Singh (2024, arXiv:2406.19401)
const MODEL_FIT_STATS = [
  { stat: 'R-squared (R²)', w1: '0.005', w10: '0.131', w20: '0.184', w52: '0.352', highlight52: true },
  { stat: 'Adjusted R-squared', w1: '−0.003', w10: '0.123', w20: '0.177', w52: '0.346', highlight52: true },
  { stat: 'F-statistic', w1: '0.5735', w10: '18.14', w20: '26.61', w52: '59.95', highlight52: true },
  { stat: 'Prob (F-statistic)', w1: '0.682', w10: '6.83 × 10⁻¹⁴', w20: '6.36 × 10⁻²⁰', w52: '2.05 × 10⁻⁴⁰', highlight52: true },
  { stat: 'Log-Likelihood', w1: '416.67', w10: '807.15', w20: '867.00', w52: '944.51', highlight52: false },
  { stat: 'AIC / BIC', w1: '−823.3 / −802.3', w10: '−1604 / −1583', w20: '−1724 / −1703', w52: '−1879 / −1859', highlight52: false },
  { stat: 'Residual Degrees of Freedom', w1: '492', w10: '483', w20: '473', w52: '441', highlight52: false },
  { stat: 'Omnibus (Prob)', w1: '11.726 (0.003)', w10: '1.650 (0.438)', w20: '19.473 (0.000)', w52: '10.002 (0.007)', highlight52: false },
  { stat: 'Jarque–Bera (Prob)', w1: '16.691 (2.4e−4)', w10: '1.664 (0.435)', w20: '17.348 (1.7e−4)', w52: '10.370 (0.0056)', highlight52: false },
  { stat: 'Skew / Kurtosis', w1: '0.200 / 3.803', w10: '−0.089 / 2.777', w20: '−0.402 / 2.525', w52: '−0.372 / 2.928', highlight52: false },
  { stat: 'Durbin–Watson', w1: '1.687', w10: '0.118', w20: '0.054', w52: '0.031', highlight52: false },
  { stat: 'Condition Number', w1: '2.56', w10: '3.91', w20: '6.05', w52: '11.2', highlight52: false },
];

// Exact coefficient estimates from Appendix Tables 2–6 of Singh (2024, arXiv:2406.19401)
const FACTOR_COEFFICIENTS = [
  {
    factor: 'Intercept (α)',
    desc: 'Unexplained excess return',
    c1: '−0.0133 (0.005)', t1: '−2.800 (p=0.005)',
    c10: '−0.0145 (0.002)', t10: '−6.323 (<1e−4)',
    c20: '−0.0154 (0.002)', t20: '−7.055 (<1e−4)',
    c52: '−0.0147 (0.002)', t52: '−6.771 (<1e−4)',
    sig52: true,
  },
  {
    factor: 'Market Premium (Rm − Rf, β)',
    desc: 'Broad equity market beta',
    c1: '0.0019 (0.002)', t1: '0.956 (p=0.340)',
    c10: '0.0145 (0.004)', t10: '3.827 (<1e−4)',
    c20: '0.0253 (0.005)', t20: '4.720 (<1e−4)',
    c52: '0.0357 (0.007)', t52: '4.853 (<1e−4)',
    sig52: true,
  },
  {
    factor: 'Size Factor (SMB, σ)',
    desc: 'Small-cap minus large-cap',
    c1: '0.0021 (0.004)', t1: '0.603 (p=0.547)',
    c10: '0.0260 (0.006)', t10: '4.579 (<1e−4)',
    c20: '0.0352 (0.007)', t20: '4.989 (<1e−4)',
    c52: '0.0567 (0.010)', t52: '5.675 (<1e−4)',
    sig52: true,
  },
  {
    factor: 'Value Factor (HML, h)',
    desc: 'High minus low book-to-market',
    c1: '0.0012 (0.002)', t1: '0.529 (p=0.597)',
    c10: '0.0030 (0.003)', t10: '0.917 (p=0.360)',
    c20: '0.0073 (0.004)', t20: '1.852 (p=0.065)',
    c52: '0.0367 (0.005)', t52: '6.710 (<1e−4)',
    sig52: true,
  },
  {
    factor: 'Momentum Factor (MOM, k)',
    desc: 'Past winners minus losers',
    c1: '−0.0027 (0.005)', t1: '−0.555 (p=0.579)',
    c10: '0.0180 (0.008)', t10: '2.302 (p=0.022)',
    c20: '0.0234 (0.010)', t20: '2.245 (p=0.025)',
    c52: '−0.0182 (0.015)', t52: '−1.248 (p=0.213)',
    sig52: false,
  },
];

const BitcoinRiskFactors = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline Bitcoin risk-factor empirical metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.005 → 0.352</span>
          <span className="paper-kpi-label">70× increase in OLS R² from raw weekly returns to 52-week moving average</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">F = 59.95</span>
          <span className="paper-kpi-label">52-week MA model significance (p = 2.05 × 10⁻⁴⁰ vs. weekly p = 0.682)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">σ_SMB = +0.0567</span>
          <span className="paper-kpi-label">Largest 52-week factor loading (t = 5.675), alongside HML (+0.0367, t = 6.710)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">Sep 2014 – Mar 2024</span>
          <span className="paper-kpi-label">Nearly 10 years of weekly excess Bitcoin returns (df = 492 weekly observations)</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Research Questions &amp; Econometric Specification</h2>
        <p>
          Following institutional adoption and the January 2024 approval of spot Bitcoin ETFs, understanding whether Bitcoin behaves
          independently of traditional equity risk premia is central to portfolio construction and systemic risk modeling. Using weekly
          excess returns from <strong>September 2014 through March 2024</strong> across raw weekly, 10-week, 20-week, and 52-week moving-average (MA)
          windows, the study estimates a Carhart-extended Fama–French four-factor OLS regression:
        </p>
        <div className="formula">
          R<sub>Bitcoin,t</sub> − R<sub>f,t</sub> = α + β(R<sub>m,t</sub> − R<sub>f,t</sub>) + σ · SMB<sub>t</sub> + h · HML<sub>t</sub> + k · MOM<sub>t</sub> + ε<sub>t</sub>
        </div>
      </section>

      <section className="paper-section">
        <h2>Empirical Horizon Scaling &amp; Factor Significance</h2>
        <p>
          At the noisy weekly horizon, equity risk factors explain virtually none of Bitcoin&apos;s variance (<code>R² = 0.005, p = 0.682</code>).
          Smoothing idiosyncratic microstructure and sentiment noise across 10-, 20-, and 52-week moving averages reveals strong, statistically
          significant co-movement with <strong>Market (Rm − Rf)</strong>, <strong>Size (SMB)</strong>, and long-horizon <strong>Value (HML)</strong> premia, while <strong>Momentum (MOM)</strong> acts only at intermediate 10- to 20-week horizons:
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 286"
              role="img"
              aria-label="Two-panel chart showing R-squared growth from 0.005 to 0.352 and OLS factor coefficient evolution across weekly, 10-week, 20-week, and 52-week moving averages"
            >
              {/* Panel A: R2 & Adj R2 */}
              <g transform="translate(18, 16)">
                <rect x="0" y="0" width="404" height="254" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  A · MODEL EXPLANATORY POWER (R² &amp; ADJ. R²) · TABLE 1
                </text>
                <text x="16" y="39" fill="#8A94A6" fontSize="10.5">
                  Variance explained rises 70× as high-frequency noise is filtered
                </text>

                {[0, 0.1, 0.2, 0.3, 0.4].map((v) => {
                  const y = 212 - (v / 0.4) * 148;
                  return (
                    <g key={v}>
                      <line x1="48" y1={y} x2="384" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                      <text x="42" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.2">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {[
                  { label: 'Weekly', r2: 0.005, f: 'F = 0.57', x: 68 },
                  { label: '10W MA', r2: 0.131, f: 'F = 18.1', x: 148 },
                  { label: '20W MA', r2: 0.184, f: 'F = 26.6', x: 228 },
                  { label: '52W MA', r2: 0.352, f: 'F = 60.0', x: 308 },
                ].map((b, idx) => {
                  const h = Math.max(2, (b.r2 / 0.4) * 148);
                  const isTop = idx === 3;
                  return (
                    <g key={b.label}>
                      <rect
                        x={b.x}
                        y={212 - h}
                        width="48"
                        height={h}
                        rx="3"
                        fill={isTop ? 'rgba(229,184,105,0.34)' : 'rgba(156,192,249,0.22)'}
                        stroke={isTop ? '#E5B869' : '#9CC0F9'}
                        strokeWidth="1.2"
                      />
                      <text x={b.x + 24} y={212 - h - 17} textAnchor="middle" fill={isTop ? '#E5B869' : '#E6EAF2'} fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                        {b.r2.toFixed(3)}
                      </text>
                      <text x={b.x + 24} y={212 - h - 5} textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.6">
                        {b.f}
                      </text>
                      <text x={b.x + 24} y="230" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.6">
                        {b.label}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Panel B: Factor Coefficients Evolution */}
              <g transform="translate(440, 16)">
                <rect x="0" y="0" width="422" height="254" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  B · ESTIMATED FACTOR LOADINGS ACROSS HORIZONS · TABLES 3–6
                </text>

                {/* Legend */}
                <g transform="translate(16, 33)">
                  <circle cx="5" cy="5" r="3.5" fill="#E5B869" />
                  <text x="13" y="8.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9">SMB (Size)</text>
                  <circle cx="88" cy="5" r="3.5" fill="#9CC0F9" />
                  <text x="96" y="8.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9">HML (Value)</text>
                  <circle cx="176" cy="5" r="3.5" fill="#CBD5E1" />
                  <text x="184" y="8.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9">Mkt−RF</text>
                  <circle cx="246" cy="5" r="3.5" fill="#D98A7C" />
                  <text x="254" y="8.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9">MOM (Momentum)</text>
                </g>

                {/* Y scale -0.025 to +0.065 -> range 0.090 over height 148 (y=212 down to 64) */}
                {[-0.02, 0.00, 0.02, 0.04, 0.06].map((v) => {
                  const y = 212 - ((v + 0.025) / 0.09) * 148;
                  return (
                    <g key={v}>
                      <line
                        x1="54"
                        y1={y}
                        x2="398"
                        y2={y}
                        stroke={v === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.065)'}
                        strokeDasharray={v === 0 ? undefined : '3 3'}
                      />
                      <text x="48" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                        {v >= 0 ? `+${v.toFixed(2)}` : v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {/* X positions: Weekly=84, 10W=178, 20W=272, 52W=366 */}
                {[
                  { name: 'SMB', color: '#E5B869', dash: undefined, vals: [0.0021, 0.0260, 0.0352, 0.0567] },
                  { name: 'HML', color: '#9CC0F9', dash: undefined, vals: [0.0012, 0.0030, 0.0073, 0.0367] },
                  { name: 'Mkt', color: '#CBD5E1', dash: '4 2', vals: [0.0019, 0.0145, 0.0253, 0.0357] },
                  { name: 'MOM', color: '#D98A7C', dash: '3 3', vals: [-0.0027, 0.0180, 0.0234, -0.0182] },
                ].map((s) => {
                  const xs = [84, 178, 272, 366];
                  const pts = s.vals
                    .map((v, i) => `${xs[i]},${(212 - ((v + 0.025) / 0.09) * 148).toFixed(1)}`)
                    .join(' ');
                  return (
                    <g key={s.name}>
                      <polyline fill="none" stroke={s.color} strokeWidth="2" strokeDasharray={s.dash} points={pts} />
                      {s.vals.map((v, i) => (
                        <circle key={i} cx={xs[i]} cy={212 - ((v + 0.025) / 0.09) * 148} r="3.6" fill={s.color} />
                      ))}
                    </g>
                  );
                })}

                {[
                  { label: 'Weekly', x: 84 },
                  { label: '10W MA', x: 178 },
                  { label: '20W MA', x: 272 },
                  { label: '52W MA', x: 366 },
                ].map((t) => (
                  <text key={t.label} x={t.x} y="230" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.6">
                    {t.label}
                  </text>
                ))}
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1</span>
            OLS explanatory fit and factor loading trajectories across moving-average smoothing windows (Sep 2014 – Mar 2024). <strong>(A)</strong> Model R² climbs from <code>0.005</code> on raw weekly returns to <code>0.352</code> at the 52-week MA (<code>F = 59.95, p = 2.05 × 10⁻⁴⁰</code>). <strong>(B)</strong> Size (<code>SMB</code>), Value (<code>HML</code>), and Market (<code>Rm − Rf</code>) exposures strengthen monotonically with horizon length, whereas Momentum (<code>MOM</code>) is transiently positive at 10W–20W and insignificant at 52W.
          </figcaption>
        </figure>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 232"
              role="img"
              aria-label="Grouped bar chart of absolute OLS t-statistics across weekly, 10-week, 20-week, and 52-week horizons relative to 5% and 0.1% significance thresholds"
            >
              <text x="56" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                STATISTICAL SIGNIFICANCE PROFILE (|t|-STATISTIC VS. CRITICAL THRESHOLDS) · APPENDIX TABLES 3–6
              </text>

              {/* Legend */}
              <g transform="translate(546, 10)">
                <rect x="0" y="3" width="9" height="9" rx="2" fill="#E5B869" />
                <text x="14" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">SMB</text>
                <rect x="56" y="3" width="9" height="9" rx="2" fill="#9CC0F9" />
                <text x="70" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">HML</text>
                <rect x="114" y="3" width="9" height="9" rx="2" fill="#CBD5E1" />
                <text x="128" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">Mkt−RF</text>
                <rect x="190" y="3" width="9" height="9" rx="2" fill="#D98A7C" />
                <text x="204" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">MOM</text>
              </g>

              {/* Y axis 0 to 7.0 -> y=194 down to 44 (150px) */}
              {[0, 2, 4, 6].map((tv) => {
                const y = 194 - (tv / 7.0) * 150;
                return (
                  <g key={tv}>
                    <line x1="56" y1={y} x2="842" y2={y} stroke="rgba(255,255,255,0.065)" strokeDasharray={tv === 0 ? undefined : '3 3'} />
                    <text x="48" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                      {tv.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Critical t thresholds: 1.96 (p=0.05) and 3.29 (p=0.001) */}
              <line x1="56" y1={194 - (1.96 / 7.0) * 150} x2="842" y2={194 - (1.96 / 7.0) * 150} stroke="#9CC0F9" strokeWidth="1.1" strokeDasharray="4 3" />
              <text x="838" y={194 - (1.96 / 7.0) * 150 - 5} textAnchor="end" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="8.8">
                |t| = 1.96 (p = 0.05)
              </text>
              <line x1="56" y1={194 - (3.29 / 7.0) * 150} x2="842" y2={194 - (3.29 / 7.0) * 150} stroke="#E5B869" strokeWidth="1.1" strokeDasharray="4 3" />
              <text x="838" y={194 - (3.29 / 7.0) * 150 - 5} textAnchor="end" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="8.8">
                |t| = 3.29 (p = 0.001)
              </text>

              {[
                { horizon: 'Weekly Data', x: 96, vals: [0.603, 0.529, 0.956, 0.555] },
                { horizon: '10-Week MA', x: 286, vals: [4.579, 0.917, 3.827, 2.302] },
                { horizon: '20-Week MA', x: 476, vals: [4.989, 1.852, 4.720, 2.245] },
                { horizon: '52-Week MA', x: 666, vals: [5.675, 6.710, 4.853, 1.248] },
              ].map((grp) => {
                const colors = ['#E5B869', '#9CC0F9', '#CBD5E1', '#D98A7C'];
                const fills = ['rgba(229,184,105,0.34)', 'rgba(156,192,249,0.28)', 'rgba(203,213,225,0.24)', 'rgba(217,138,124,0.28)'];
                return (
                  <g key={grp.horizon}>
                    {grp.vals.map((tv, bi) => {
                      const h = (tv / 7.0) * 150;
                      const bx = grp.x + bi * 26;
                      return (
                        <g key={bi}>
                          <rect x={bx} y={194 - h} width="21" height={h} rx="2" fill={fills[bi]} stroke={colors[bi]} strokeWidth="1" />
                          <text x={bx + 10.5} y={194 - h - 5} textAnchor="middle" fill={colors[bi]} fontFamily="var(--font-mono)" fontSize="8.3">
                            {tv.toFixed(1)}
                          </text>
                        </g>
                      );
                    })}
                    <text x={grp.x + 49} y="214" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.6">
                      {grp.horizon}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2</span>
            Absolute OLS t-statistics across horizons compared against two-sided <code>p = 0.05</code> (<code>|t| = 1.96</code>) and <code>p = 0.001</code> (<code>|t| = 3.29</code>) thresholds. Value (<code>HML</code>) remains statistically indistinguishable from zero at weekly and 10-week scales before surging to <code>t = 6.710</code> at the 52-week horizon, whereas Momentum (<code>MOM</code>) crosses <code>p &lt; 0.05</code> solely in the 10-week (<code>t = 2.302</code>) and 20-week (<code>t = 2.245</code>) windows.
          </figcaption>
        </figure>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 (Appendix Tables 2–6) · OLS Factor Coefficients, Standard Errors &amp; t-Statistics Across Moving Averages</div>
          <table>
            <thead>
              <tr>
                <th>Factor / Parameter</th>
                <th className="paper-num">Weekly</th>
                <th className="paper-num">10-Week MA</th>
                <th className="paper-num">20-Week MA</th>
                <th className="paper-num">52-Week MA</th>
              </tr>
            </thead>
            <tbody>
              {FACTOR_COEFFICIENTS.map((f) => (
                <tr key={f.factor}>
                  <td>
                    <strong>{f.factor}</strong>
                    <div className="paper-muted-val" style={{ fontSize: '0.74rem' }}>{f.desc}</div>
                  </td>
                  <td className="paper-num">
                    <div>{f.c1}</div>
                    <div className="paper-muted-val" style={{ fontSize: '0.72rem' }}>{f.t1}</div>
                  </td>
                  <td className="paper-num">
                    <div>{f.c10}</div>
                    <div className="paper-muted-val" style={{ fontSize: '0.72rem' }}>{f.t10}</div>
                  </td>
                  <td className="paper-num">
                    <div>{f.c20}</div>
                    <div className="paper-muted-val" style={{ fontSize: '0.72rem' }}>{f.t20}</div>
                  </td>
                  <td className={`paper-num ${f.sig52 ? 'paper-best' : ''}`}>
                    <div>{f.c52}</div>
                    <div className="paper-muted-val" style={{ fontSize: '0.72rem' }}>{f.t52}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="paper-table-note">
            Top line per cell reports estimated OLS coefficient with standard error in parentheses; second line reports t-statistic and two-sided p-value.
          </div>
        </div>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 2 (Appendix Tables 1 &amp; 7) · Goodness-of-Fit &amp; Residual Diagnostic Statistics</div>
          <table>
            <thead>
              <tr>
                <th>Statistic / Diagnostic</th>
                <th className="paper-num">Weekly Data</th>
                <th className="paper-num">10-Week MA</th>
                <th className="paper-num">20-Week MA</th>
                <th className="paper-num">52-Week MA</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_FIT_STATS.map((s) => (
                <tr key={s.stat}>
                  <td><strong>{s.stat}</strong></td>
                  <td className="paper-num">{s.w1}</td>
                  <td className="paper-num">{s.w10}</td>
                  <td className="paper-num">{s.w20}</td>
                  <td className={`paper-num ${s.highlight52 ? 'paper-best' : ''}`}>{s.w52}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="paper-section">
        <h2>Economic Interpretation &amp; Econometric Caveats</h2>
        <ul>
          <li>
            <strong>Small-Cap &amp; Long-Horizon Value Coupling:</strong> Significant positive loadings on <code>SMB (+0.0567)</code> and 52-week <code>HML (+0.0367)</code> indicate that over multi-quarter horizons Bitcoin shares systemic risk channels with higher-volatility, liquidity-sensitive equity segments rather than acting as an uncorrelated hedge.
          </li>
          <li>
            <strong>Persistent Negative Alpha:</strong> Statistically significant negative intercepts (<code>−0.0133</code> to <code>−0.0154</code>) indicate residual return dynamics not spanned by equity factors alone.
          </li>
          <li>
            <strong>Overlapping-Window Autocorrelation:</strong> As documented in Table 2, smoothing with overlapping 10-, 20-, and 52-week moving averages mechanically depresses Durbin–Watson statistics from <code>1.687</code> (weekly) down to <code>0.031</code> (52-week MA), motivating Newey–West HAC inference and crypto-native sentiment/liquidity factors in extensions.
          </li>
        </ul>
      </section>
    </>
  );
};

export default BitcoinRiskFactors;
