import React from 'react';

// Exact values from Tables 1, 2, and 3 of Wang & Singh (ACM ICAIF '24, arXiv:2408.02694)
const ASSET_PRICING_RESULTS = [
  {
    metric: 'Total R² (%)',
    role: 'In-sample cross-sectional explanatory power',
    ff1: '< 0', ff3: '< 0', ff6: '< 0',
    ca1: '11.06', ca3: '11.39', ca6: '11.29',
    kan1: '11.02', kan3: '11.26', kan6: '11.32',
    best6: 'kan',
  },
  {
    metric: 'Predictive R² (%)',
    role: 'Out-of-sample excess return forecast accuracy',
    ff1: '< 0', ff3: '< 0', ff6: '< 0',
    ca1: '0.202', ca3: '0.168', ca6: '0.188',
    kan1: '0.203', kan3: '0.203', kan6: '0.214',
    best6: 'kan',
  },
  {
    metric: 'Long-Short Sharpe Ratio',
    role: 'Economic utility of decile spread portfolios',
    ff1: 'N/A', ff3: 'N/A', ff6: 'N/A',
    ca1: '0.84', ca3: '0.87', ca6: '0.91',
    kan1: '0.86', kan3: '0.86', kan6: '0.96',
    best6: 'kan',
  },
];

// Epoch 0..8 loss trajectories from Appendix Figures 2, 3, and 4 (page 7 of arXiv:2408.02694)
const LOSS_CURVES = [
  {
    title: 'Fig. 2 · K = 1 Factor',
    kanTrain: [49.4, 48.1, 47.8, 47.6, 47.55, 47.5, 47.48, 47.45, 47.43],
    mlpTrain: [49.6, 48.5, 48.2, 48.08, 48.02, 48.0, 47.98, 47.97, 47.96],
    kanVal: [44.2, 43.4, 43.9, 43.3, 44.1, 43.35, 43.6, 43.28, 43.25],
    mlpVal: [44.1, 43.45, 43.38, 43.35, 43.33, 43.32, 43.31, 43.30, 43.30],
  },
  {
    title: 'Fig. 3 · K = 3 Factors',
    kanTrain: [49.3, 48.2, 47.9, 47.78, 47.72, 47.69, 47.66, 47.64, 47.62],
    mlpTrain: [49.5, 48.4, 48.15, 48.06, 48.02, 47.99, 47.98, 47.97, 47.96],
    kanVal: [44.0, 43.5, 43.42, 43.38, 43.35, 43.33, 43.30, 43.28, 43.26],
    mlpVal: [44.2, 43.55, 43.48, 43.40, 43.52, 43.38, 43.44, 43.34, 43.33],
  },
  {
    title: 'Fig. 4 · K = 6 Factors',
    kanTrain: [49.2, 48.0, 47.65, 47.48, 47.40, 47.35, 47.32, 47.30, 47.28],
    mlpTrain: [49.5, 48.4, 48.12, 48.02, 47.97, 47.95, 47.93, 47.92, 47.91],
    kanVal: [43.9, 43.4, 43.32, 43.28, 44.25, 43.32, 43.25, 43.22, 43.20],
    mlpVal: [44.1, 43.5, 43.42, 43.36, 43.45, 43.34, 43.38, 43.26, 43.25],
  },
];

const toLossPolyline = (vals, x0, w, yBottom, h) =>
  vals
    .map((v, i) => {
      const x = x0 + (i / (vals.length - 1)) * w;
      // Map [43.0, 50.0] to [yBottom, yBottom - h]
      const y = yBottom - ((v - 43.0) / 7.0) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

const KANAutoencoders = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline KAN-CA empirical asset pricing metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">11.32% Total R²</span>
          <span className="paper-kpi-label">6-factor cross-sectional explanatory fit on 60 years of CRSP equities</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.214% Pred. R²</span>
          <span className="paper-kpi-label">Out-of-sample predictive R² (+13.8% relative gain over 6-factor MLP-CA)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.96 Sharpe</span>
          <span className="paper-kpi-label">Long-short portfolio Sharpe ratio for 6-factor KAN-CA (vs. 0.91 MLP-CA)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">~30,000 Stocks</span>
          <span className="paper-kpi-label">CRSP NYSE, AMEX &amp; NASDAQ universe (1957–2016, &gt; 6,200 avg. stocks/mo)</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Background &amp; Motivation</h2>
        <p>
          Classical linear factor models (CAPM, Fama–French) rely on predetermined characteristic portfolios and impose strict linearity
          between firm covariates and risk exposures, while PCA statistical factor models ignore firm-level characteristics altogether.
          Conditional autoencoder asset pricing models (Gu, Kelly &amp; Xiu, 2021) learn latent factors jointly with characteristic-driven
          exposures <code>r<sub>t</sub> = β(Z<sub>t−1</sub>) f<sub>t</sub> + ε<sub>t</sub></code>, yet standard ReLU Multilayer Perceptrons (MLPs) approximate smooth nonlinear exposure surfaces inefficiently and act as opaque black boxes.
        </p>
        <p>
          Grounded in the <strong>Kolmogorov–Arnold representation theorem</strong>, Kolmogorov–Arnold Networks (KANs) replace fixed node
          activations and dense weight matrices with <strong>learnable univariate spline functions on every edge</strong>, offering both
          smoother functional approximation and direct univariate interpretability of how each firm characteristic shapes factor beta.
        </p>
      </section>

      <section className="paper-section">
        <h2>Methodology: KAN-Based Conditional Autoencoder (KAN-CA)</h2>
        <div className="formula">
          β(z<sub>i,t−1</sub>) = Γ<sub>out</sub> (Φ<sub>L−1</sub> ∘ ⋯ ∘ Φ<sub>0</sub>) Γ<sub>in</sub> z<sub>i,t−1</sub>, &nbsp;&nbsp;
          x<sub>t</sub> = (Z<sub>t−1</sub><sup>⊤</sup> Z<sub>t−1</sub> + λI)<sup>−1</sup> Z<sub>t−1</sub><sup>⊤</sup> r<sub>t</sub>, &nbsp;&nbsp;
          r̂<sub>t</sub> = KAN(Z<sub>t−1</sub>) W<sub>0</sub> x<sub>t</sub>
        </div>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 284"
              role="img"
              aria-label="Dual-branch architecture of the KAN-based Conditional Autoencoder for Factor Asset Pricing"
            >
              <defs>
                <marker id="kanArrGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E5B869" />
                </marker>
                <marker id="kanArrIce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#9CC0F9" />
                </marker>
              </defs>

              <text x="20" y="24" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                KAN-CA DUAL-NETWORK ARCHITECTURE &amp; ROLLING SAMPLE SPLIT (CRSP 1957–2016)
              </text>

              {/* Top Branch: Beta Network (KAN) */}
              <rect x="20" y="44" width="150" height="68" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(229,184,105,0.3)" />
              <text x="34" y="67" fill="#F4F6FA" fontSize="12" fontWeight="500">Lagged Covariates</text>
              <text x="34" y="84" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5">Z(t−1) ∈ ℝ^(N×P)</text>
              <text x="34" y="100" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.2">1m / 4m / 12m lags</text>

              <line x1="170" y1="78" x2="202" y2="78" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#kanArrGold)" />

              <rect x="204" y="44" width="124" height="68" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(255,255,255,0.13)" />
              <text x="218" y="68" fill="#F4F6FA" fontSize="11.5" fontWeight="500">Linear Embed</text>
              <text x="218" y="86" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="10.5">Γ_in · z(i,t−1)</text>
              <text x="218" y="101" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">Latent projection</text>

              <line x1="328" y1="78" x2="360" y2="78" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#kanArrGold)" />

              <rect x="362" y="38" width="218" height="80" rx="8" fill="rgba(229,184,105,0.09)" stroke="#E5B869" strokeWidth="1.3" />
              <text x="378" y="60" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">KAN SPLINE BETA LAYERS</text>
              <text x="378" y="79" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="11">Φ(L−1) ∘ ⋯ ∘ Φ(1) ∘ Φ(0)</text>
              <text x="378" y="96" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="9.6">y_i = Σ_j w_ij · Spline(x_j)</text>
              <text x="378" y="110" fill="#8A94A6" fontSize="9.2">Learnable 1D B-splines → Γ_out</text>

              <line x1="580" y1="78" x2="622" y2="115" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#kanArrGold)" />

              {/* Bottom Branch: Factor Network */}
              <rect x="20" y="142" width="150" height="68" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(156,192,249,0.3)" />
              <text x="34" y="165" fill="#F4F6FA" fontSize="12" fontWeight="500">Excess Returns</text>
              <text x="34" y="182" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10.5">r(t) ∈ ℝ^(N×1)</text>
              <text x="34" y="198" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.2">CRSP − T-bill rate</text>

              <line x1="170" y1="176" x2="202" y2="176" stroke="#9CC0F9" strokeWidth="1.4" markerEnd="url(#kanArrIce)" />

              <rect x="204" y="142" width="208" height="68" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(156,192,249,0.28)" />
              <text x="218" y="164" fill="#F4F6FA" fontSize="11.5" fontWeight="500">Ridge Characteristic Portfolios</text>
              <text x="218" y="182" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10">(Z⊤Z + λI)⁻¹ Z⊤ r(t) = x(t)</text>
              <text x="218" y="198" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">Handles rank-deficient covariates</text>

              <line x1="412" y1="176" x2="444" y2="176" stroke="#9CC0F9" strokeWidth="1.4" markerEnd="url(#kanArrIce)" />

              <rect x="446" y="142" width="134" height="68" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(156,192,249,0.28)" />
              <text x="460" y="165" fill="#F4F6FA" fontSize="11.5" fontWeight="500">Latent Factors</text>
              <text x="460" y="183" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10.5">f(t) = W₀ · x(t)</text>
              <text x="460" y="198" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">K ∈ {'{'}1, 3, 6{'}'} factors</text>

              <line x1="580" y1="176" x2="622" y2="142" stroke="#9CC0F9" strokeWidth="1.4" markerEnd="url(#kanArrIce)" />

              {/* Output Inner Product */}
              <rect x="626" y="88" width="234" height="80" rx="8" fill="rgba(16,20,30,0.95)" stroke="rgba(229,184,105,0.4)" />
              <text x="642" y="111" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">RETURN RECONSTRUCTION</text>
              <text x="642" y="131" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="12">r̂(t) = β(Z(t−1)) · f(t)</text>
              <text x="642" y="150" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.5">Joint MSE Loss: ‖r(t) − r̂(t)‖₂²</text>

              {/* Bottom Timeline Bar */}
              <rect x="20" y="232" width="420" height="34" rx="5" fill="rgba(148,163,184,0.14)" stroke="rgba(148,163,184,0.3)" />
              <text x="230" y="253" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">
                Training Window: 1957 – 1987 (30 yrs, annual expanding refit)
              </text>
              <rect x="446" y="232" width="186" height="34" rx="5" fill="rgba(156,192,249,0.12)" stroke="rgba(156,192,249,0.3)" />
              <text x="539" y="253" textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10">
                Validation: 1987 – 1999 (12y)
              </text>
              <rect x="638" y="232" width="222" height="34" rx="5" fill="rgba(229,184,105,0.14)" stroke="rgba(229,184,105,0.36)" />
              <text x="749" y="253" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10">
                OOS Test: 2000 – 2016 (17 yrs)
              </text>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1</span>
            KAN-CA model architecture and out-of-sample evaluation protocol. Lagged firm characteristics pass through linear embeddings and compositional B-spline KAN layers to form nonlinear factor exposures <code>β(Z<sub>t−1</sub>)</code>, while Ridge-regularized characteristic portfolios compress cross-sectional returns into <code>K</code> latent factors <code>f<sub>t</sub></code>.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Empirical Asset Pricing &amp; Portfolio Results</h2>
        <p>
          Across 60 years of monthly CRSP stock returns (nearly 30,000 total firms; over 6,200 active stocks per month on average),
          <strong> KAN-CA</strong> consistently outperforms Fama–French linear models and surpasses standard ReLU MLP Conditional Autoencoders (<code>CA</code>) in out-of-sample predictive R² and long-short portfolio Sharpe ratio, with its largest advantage emerging in the highest-complexity 6-factor specification:
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 (Paper Tables 1–3) · Statistical Fit, Out-of-Sample Predictive R² &amp; Portfolio Sharpe Ratio Across Factor Dimensions</div>
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th className="paper-num">FF (K=1/3/6)</th>
                <th className="paper-num">MLP-CA (K=1)</th>
                <th className="paper-num">KAN-CA (K=1)</th>
                <th className="paper-num">MLP-CA (K=3)</th>
                <th className="paper-num">KAN-CA (K=3)</th>
                <th className="paper-num">MLP-CA (K=6)</th>
                <th className="paper-num">KAN-CA (K=6)</th>
              </tr>
            </thead>
            <tbody>
              {ASSET_PRICING_RESULTS.map((r) => (
                <tr key={r.metric}>
                  <td>
                    <strong>{r.metric}</strong>
                    <div className="paper-muted-val" style={{ fontSize: '0.74rem' }}>{r.role}</div>
                  </td>
                  <td className="paper-num paper-muted-val">{r.ff1}</td>
                  <td className="paper-num">{r.ca1}</td>
                  <td className={`paper-num ${parseFloat(r.kan1) > parseFloat(r.ca1) ? 'paper-best' : ''}`}>{r.kan1}</td>
                  <td className="paper-num">{r.ca3}</td>
                  <td className={`paper-num ${parseFloat(r.kan3) > parseFloat(r.ca3) ? 'paper-best' : ''}`}>{r.kan3}</td>
                  <td className="paper-num">{r.ca6}</td>
                  <td className="paper-num paper-best">{r.kan6}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 278"
              role="img"
              aria-label="Comparison of Total R2, Out-of-Sample Predictive R2, and Long-Short Sharpe Ratio between KAN-CA and MLP-CA for 1, 3, and 6 latent factors"
            >
              {/* Legend */}
              <g transform="translate(620, 10)">
                <rect x="0" y="2" width="11" height="11" rx="2" fill="rgba(229,184,105,0.36)" stroke="#E5B869" />
                <text x="17" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">KAN-CA (Ours)</text>
                <rect x="128" y="2" width="11" height="11" rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                <text x="145" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">MLP-CA Baseline</text>
              </g>

              {/* Panel A: Predictive R2 (%) */}
              <g transform="translate(18, 32)">
                <rect x="0" y="0" width="414" height="232" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  A · OUT-OF-SAMPLE PREDICTIVE R² (%) · TABLE 2
                </text>
                <text x="16" y="39" fill="#8A94A6" fontSize="10.5">
                  MLP-CA dips as K grows; KAN-CA scales monotonically to 0.214%
                </text>

                {/* Y scale 0.14 to 0.23 -> height 140 (y=196 down to 56) */}
                {[0.14, 0.17, 0.20, 0.23].map((v) => {
                  const y = 196 - ((v - 0.14) / 0.09) * 140;
                  return (
                    <g key={v}>
                      <line x1="48" y1={y} x2="394" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0.14 ? undefined : '3 3'} />
                      <text x="42" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.2">
                        {v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {[
                  { k: 'K = 1 Factor', ca: 0.202, kan: 0.203, x: 84 },
                  { k: 'K = 3 Factors', ca: 0.168, kan: 0.203, x: 194 },
                  { k: 'K = 6 Factors', ca: 0.188, kan: 0.214, x: 304 },
                ].map((g) => {
                  const hCa = ((g.ca - 0.14) / 0.09) * 140;
                  const hKan = ((g.kan - 0.14) / 0.09) * 140;
                  return (
                    <g key={g.k}>
                      <rect x={g.x} y={196 - hCa} width="30" height={hCa} rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                      <text x={g.x + 15} y={196 - hCa - 6} textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.2">
                        {g.ca.toFixed(3)}
                      </text>
                      <rect x={g.x + 35} y={196 - hKan} width="30" height={hKan} rx="2" fill="rgba(229,184,105,0.34)" stroke="#E5B869" />
                      <text x={g.x + 50} y={196 - hKan - 6} textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.2" fontWeight="600">
                        {g.kan.toFixed(3)}
                      </text>
                      <text x={g.x + 32.5} y="215" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.8">
                        {g.k}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Panel B: Long-Short Sharpe Ratio */}
              <g transform="translate(448, 32)">
                <rect x="0" y="0" width="414" height="232" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  B · LONG-SHORT PORTFOLIO SHARPE RATIO · TABLE 3
                </text>
                <text x="16" y="39" fill="#8A94A6" fontSize="10.5">
                  6-factor KAN-CA reaches 0.96 Sharpe vs. 0.91 for MLP-CA
                </text>

                {/* Y scale 0.75 to 1.00 -> height 140 */}
                {[0.75, 0.80, 0.85, 0.90, 0.95, 1.00].map((v) => {
                  const y = 196 - ((v - 0.75) / 0.25) * 140;
                  return (
                    <g key={v}>
                      <line x1="48" y1={y} x2="394" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0.75 ? undefined : '3 3'} />
                      <text x="42" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.2">
                        {v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {[
                  { k: 'K = 1 Factor', ca: 0.84, kan: 0.86, x: 84 },
                  { k: 'K = 3 Factors', ca: 0.87, kan: 0.86, x: 194 },
                  { k: 'K = 6 Factors', ca: 0.91, kan: 0.96, x: 304 },
                ].map((g) => {
                  const hCa = ((g.ca - 0.75) / 0.25) * 140;
                  const hKan = ((g.kan - 0.75) / 0.25) * 140;
                  return (
                    <g key={g.k}>
                      <rect x={g.x} y={196 - hCa} width="30" height={hCa} rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                      <text x={g.x + 15} y={196 - hCa - 6} textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.5">
                        {g.ca.toFixed(2)}
                      </text>
                      <rect x={g.x + 35} y={196 - hKan} width="30" height={hKan} rx="2" fill="rgba(229,184,105,0.34)" stroke="#E5B869" />
                      <text x={g.x + 50} y={196 - hKan - 6} textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                        {g.kan.toFixed(2)}
                      </text>
                      <text x={g.x + 32.5} y="215" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.8">
                        {g.k}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2</span>
            Out-of-sample predictive accuracy and economic portfolio performance on CRSP test period (<code>2000–2016</code>). While ReLU MLP-CA suffers capacity degradation from <code>K = 1</code> (<code>0.202%</code>) to <code>K = 3</code> (<code>0.168%</code>), KAN-CA leverages higher factor counts to reach <code>0.214%</code> Predictive R² and a <code>0.96</code> long-short Sharpe ratio at <code>K = 6</code>.
          </figcaption>
        </figure>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 258"
              role="img"
              aria-label="Three-panel training and validation loss trajectories over epochs 0 to 8 for 1-factor, 3-factor, and 6-factor KAN-CA versus MLP-CA models"
            >
              {/* Legend */}
              <g transform="translate(360, 10)">
                <line x1="0" y1="7" x2="18" y2="7" stroke="#E5B869" strokeWidth="2.2" />
                <text x="23" y="10.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">KAN Train</text>
                <line x1="94" y1="7" x2="112" y2="7" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 2" />
                <text x="117" y="10.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">MLP Train</text>
                <line x1="190" y1="7" x2="208" y2="7" stroke="#9CC0F9" strokeWidth="2.2" />
                <text x="213" y="10.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">KAN Test/Val</text>
                <line x1="302" y1="7" x2="320" y2="7" stroke="#D98A7C" strokeWidth="1.8" strokeDasharray="3 2" />
                <text x="325" y="10.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">MLP Test/Val</text>
              </g>

              {LOSS_CURVES.map((panel, idx) => {
                const gx = 18 + idx * 288;
                return (
                  <g key={panel.title} transform={`translate(${gx}, 28)`}>
                    <rect x="0" y="0" width="268" height="216" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                    <text x="14" y="21" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                      {panel.title}
                    </text>

                    {[43, 45, 47, 49].map((lv) => {
                      const y = 182 - ((lv - 43.0) / 7.0) * 140;
                      return (
                        <g key={lv}>
                          <line x1="36" y1={y} x2="252" y2={y} stroke="rgba(255,255,255,0.065)" strokeDasharray={lv === 43 ? undefined : '3 3'} />
                          <text x="31" y={y + 3} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">
                            {lv}
                          </text>
                        </g>
                      );
                    })}

                    {[0, 2, 4, 6, 8].map((ep) => {
                      const x = 40 + (ep / 8) * 208;
                      return (
                        <text key={ep} x={x} y="196" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">
                          {ep}
                        </text>
                      );
                    })}
                    <text x="144" y="209" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                      Epoch
                    </text>

                    <polyline fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 2" points={toLossPolyline(panel.mlpTrain, 40, 208, 182, 140)} />
                    <polyline fill="none" stroke="#E5B869" strokeWidth="2.1" points={toLossPolyline(panel.kanTrain, 40, 208, 182, 140)} />
                    <polyline fill="none" stroke="#D98A7C" strokeWidth="1.6" strokeDasharray="3 2" points={toLossPolyline(panel.mlpVal, 40, 208, 182, 140)} />
                    <polyline fill="none" stroke="#9CC0F9" strokeWidth="2.0" points={toLossPolyline(panel.kanVal, 40, 208, 182, 140)} />
                  </g>
                );
              })}
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 3 (Appendix Figs. 2–4)</span>
            Training and validation MSE loss convergence across epochs <code>0–8</code> for <code>1-</code>, <code>3-</code>, and <code>6-factor</code> specifications. KAN-CA achieves consistently lower converged training loss (<code>~47.3–47.6</code> vs. MLP <code>~48.0</code>) while converging cleanly to out-of-sample test loss near <code>43.2</code> without overfitting.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Interpretability &amp; Limitations</h2>
        <ul>
          <li>
            <strong>Explicit Spline Interpretability:</strong> Because each edge in the KAN beta network learns an explicit univariate B-spline transformation <code>ϕ<sub>i,j</sub>(z)</code>, practitioners can directly inspect nonlinear marginal relationships between firm characteristics (size, value, profitability) and latent factor exposures.
          </li>
          <li>
            <strong>Architectural Maturity:</strong> Unlike decades-old ReLU MLPs with mature regularization recipes, KAN layer sizing, spline grid schedules, and regularization across market regime shifts remain active research frontiers.
          </li>
          <li>
            <strong>Multi-Asset Extensions:</strong> Extending spline-based conditional factor autoencoders beyond US equities to fixed income, options surfaces, and cross-asset portfolios offers a natural direction for future work.
          </li>
        </ul>
      </section>
    </>
  );
};

export default KANAutoencoders;
