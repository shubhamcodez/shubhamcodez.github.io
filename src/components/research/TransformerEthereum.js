import React from 'react';

const CRYPTO_TICKERS = ['BTC', 'ETH', 'BNB', 'XRP', 'ADA', 'MATIC', 'SOL', 'DOT', 'SHIB', 'APE'];

// Exact 10x10 Pearson correlation matrix from Figure 2 of Singh & Bhat (2024, arXiv:2401.08077)
const CORR_MATRIX = [
  [1.0, 0.92, 0.87, 0.84, 0.89, 0.73, 0.75, 0.96, 0.65, 0.19],
  [0.92, 1.0, 0.95, 0.86, 0.90, 0.91, 0.89, 0.88, 0.82, 0.051],
  [0.87, 0.95, 1.0, 0.84, 0.84, 0.91, 0.80, 0.83, 0.79, 0.015],
  [0.84, 0.86, 0.84, 1.0, 0.89, 0.71, 0.72, 0.87, 0.59, 0.11],
  [0.89, 0.90, 0.84, 0.89, 1.0, 0.76, 0.79, 0.90, 0.60, 0.096],
  [0.73, 0.91, 0.91, 0.71, 0.76, 1.0, 0.83, 0.67, 0.84, -0.059],
  [0.75, 0.89, 0.80, 0.72, 0.79, 0.83, 1.0, 0.75, 0.89, -0.028],
  [0.96, 0.88, 0.83, 0.87, 0.90, 0.67, 0.75, 1.0, 0.62, 0.20],
  [0.65, 0.82, 0.79, 0.59, 0.60, 0.84, 0.89, 0.62, 1.0, -0.079],
  [0.19, 0.051, 0.015, 0.11, 0.096, -0.059, -0.028, 0.20, -0.079, 1.0],
];

// Exact benchmark & ablation table from Table 1 of Singh & Bhat (2024, arXiv:2401.08077)
const MODEL_ERRORS = [
  { model: 'ANN (Kim et al., 2021)', category: 'Literature Baseline', rmse: '0.0680', mse: 'N/A', mape: '0.048', bestMse: false, bestRmse: false },
  { model: 'MLP (Kumar & Rath, 2020)', category: 'Literature Baseline', rmse: '0.1140', mse: '0.0210', mape: '32.29', bestMse: false, bestRmse: false },
  { model: 'LSTM (Kumar & Rath, 2020)', category: 'Literature Baseline', rmse: '0.0130', mse: '0.0180', mape: '3.67', bestMse: false, bestRmse: true },
  { model: 'Transformer + ETH Price', category: 'Proposed (Univariate)', rmse: '0.0716', mse: '0.0051', mape: '14.91', bestMse: true, bestRmse: false },
  { model: 'Transformer + ETH + FinBERT Sentiment', category: 'Proposed (Sentiment)', rmse: '0.1892', mse: '0.0358', mape: '18.84', bestMse: false, bestRmse: false },
  { model: 'Transformer + ETH + ADA/DOT + Sentiment', category: 'Proposed (Full Multi-Modal)', rmse: '0.2608', mse: '0.0680', mape: '18.14', bestMse: false, bestRmse: false },
];

const getHeatCellStyle = (v, isDiag) => {
  if (isDiag) {
    return {
      background: 'rgba(229, 184, 105, 0.34)',
      color: '#F4F6FA',
      borderColor: 'rgba(229, 184, 105, 0.5)',
      fontWeight: 600,
    };
  }
  if (v >= 0.88) {
    return {
      background: 'rgba(229, 184, 105, 0.22)',
      color: '#F3D49B',
      borderColor: 'rgba(229, 184, 105, 0.3)',
    };
  }
  if (v >= 0.75) {
    return {
      background: 'rgba(156, 192, 249, 0.16)',
      color: '#CBE0FD',
      borderColor: 'rgba(156, 192, 249, 0.22)',
    };
  }
  if (v >= 0.50) {
    return {
      background: 'rgba(148, 163, 184, 0.11)',
      color: '#CBD5E1',
      borderColor: 'rgba(255, 255, 255, 0.08)',
    };
  }
  return {
    background: 'rgba(255, 255, 255, 0.025)',
    color: '#667082',
    borderColor: 'rgba(255, 255, 255, 0.04)',
  };
};

const TransformerEthereum = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline Ethereum Transformer forecasting metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.0051 MSE</span>
          <span className="paper-kpi-label">Univariate Transformer MSE (2.59× lower than LSTM 0.018 and 4.1× below MLP)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">r = 0.90 / 0.88</span>
          <span className="paper-kpi-label">ETH price correlation with ADA (0.90) and DOT (0.88); BNB-ETH reaches 0.95</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">579d / 141d</span>
          <span className="paper-kpi-label">Chronological train / test split (~720 days bounded by FinBERT sentiment window)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">3 Feature Setups</span>
          <span className="paper-kpi-label">Ablating ETH price vs. + Volume &amp; FinBERT sentiment vs. + ADA/DOT cross-crypto</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Objective &amp; Multi-Modal Forecasting Pipeline</h2>
        <p>
          Cryptocurrency markets trade continuously with strong cross-asset co-movement and rapid social-media reflexivity. This study tests
          whether a <strong>Transformer encoder architecture</strong> forecasting daily Ethereum (ETH-USD) prices benefits from combining
          normalized OHLCV history, <strong>FinBERT</strong> social sentiment extracted from Twitter, Reddit, and CoinMarketCap news, and
          highly correlated layer-1 tokens (<strong>Cardano ADA</strong> and <strong>Polkadot DOT</strong>).
        </p>

        <div className="formula">
          P<sub>norm</sub> = P / 10<sup>digits(P<sub>max</sub>)</sup>, &nbsp;&nbsp;
          V<sub>norm</sub> = (V − V<sub>min</sub>) / (V<sub>max</sub> − V<sub>min</sub>), &nbsp;&nbsp;
          S<sub>FinBERT</sub> = (Pos + 0.5 · Neu) / (Pos + Neu + Neg)
        </div>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 236"
              role="img"
              aria-label="Flowchart of the proposed FinBERT sentiment, cross-currency correlation, and Transformer Encoder forecasting model"
            >
              <defs>
                <marker id="ethArrGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E5B869" />
                </marker>
                <marker id="ethArrIce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#9CC0F9" />
                </marker>
              </defs>

              <text x="20" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                PROPOSED MULTI-MODAL FINBERT + TRANSFORMER ENCODER PIPELINE (PAPER FIG. 1)
              </text>

              {/* Three Input Streams */}
              <rect x="20" y="42" width="210" height="50" rx="6" fill="rgba(16,20,30,0.92)" stroke="rgba(229,184,105,0.34)" />
              <text x="34" y="64" fill="#F4F6FA" fontSize="11.5" fontWeight="500">ETH-USD Price &amp; Volume</text>
              <text x="34" y="80" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.5">Yahoo Finance · 579d train / 141d test</text>

              <rect x="20" y="102" width="210" height="50" rx="6" fill="rgba(16,20,30,0.92)" stroke="rgba(156,192,249,0.3)" />
              <text x="34" y="124" fill="#F4F6FA" fontSize="11.5" fontWeight="500">Twitter, Reddit &amp; CMC News</text>
              <text x="34" y="140" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.5">FinBERT [Pos, Neu, Neg] → S_score</text>

              <rect x="20" y="162" width="210" height="50" rx="6" fill="rgba(16,20,30,0.92)" stroke="rgba(148,163,184,0.3)" />
              <text x="34" y="184" fill="#F4F6FA" fontSize="11.5" fontWeight="500">Correlated L1 Peers (ADA, DOT)</text>
              <text x="34" y="200" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="9.5">Selected via 10-coin correlation audit</text>

              {/* Merge lines into Feature Tensor */}
              <path d="M 230 67 L 268 127" stroke="#E5B869" strokeWidth="1.3" />
              <path d="M 230 127 L 268 127" stroke="#9CC0F9" strokeWidth="1.3" />
              <path d="M 230 187 L 268 127" stroke="#94A3B8" strokeWidth="1.3" />

              <rect x="270" y="82" width="166" height="90" rx="7" fill="rgba(16,20,30,0.95)" stroke="rgba(255,255,255,0.14)" />
              <text x="284" y="106" fill="#F4F6FA" fontSize="11.5" fontWeight="500">Feature Tensor</text>
              <text x="284" y="124" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="9.5">1. ETH only (Baseline)</text>
              <text x="284" y="141" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="9.5">2. + Vol + Sentiment</text>
              <text x="284" y="158" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="9.5">3. + ADA &amp; DOT Prices</text>

              <line x1="436" y1="127" x2="468" y2="127" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#ethArrGold)" />

              {/* Transformer Encoder */}
              <rect x="470" y="68" width="218" height="118" rx="8" fill="rgba(229,184,105,0.08)" stroke="#E5B869" strokeWidth="1.3" />
              <text x="486" y="91" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="600">TRANSFORMER ENCODER STACK</text>
              <text x="486" y="111" fill="#F4F6FA" fontSize="11">LayerNorm + Multi-Head Attention</text>
              <text x="486" y="129" fill="#A2ACBD" fontSize="10.5">Conv1D Feature Refinement</text>
              <text x="486" y="147" fill="#A2ACBD" fontSize="10.5">Global Average Pooling</text>
              <text x="486" y="167" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.3">Adam Optimizer · MSE Loss</text>

              <line x1="688" y1="127" x2="720" y2="127" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#ethArrGold)" />

              {/* Output */}
              <rect x="722" y="86" width="138" height="82" rx="7" fill="rgba(16,20,30,0.95)" stroke="rgba(156,192,249,0.34)" />
              <text x="736" y="111" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">FORECAST HEAD</text>
              <text x="736" y="132" fill="#F4F6FA" fontSize="12" fontWeight="500">Predicted ETH</text>
              <text x="736" y="150" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.3">RMSE / MSE / MAPE</text>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1 (Paper Fig. 1)</span>
            End-to-end architecture combining Yahoo Finance price/volume normalization, FinBERT social sentiment scoring, and cross-currency price streams across three progressive feature configurations.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Exploratory Cross-Currency Correlation Analysis</h2>
        <p>
          Pairwise Pearson correlations across ten major USD crypto pairs over the 800-day exploratory window confirm tight coupling among
          smart-contract layer-1 assets: <strong>DOT–BTC (0.96)</strong>, <strong>BNB–ETH (0.95)</strong>, <strong>ETH–BTC (0.92)</strong>,
          <strong> ETH–MATIC (0.91)</strong>, <strong>ETH–ADA (0.90)</strong>, and <strong>ETH–DOT (0.88)</strong>, whereas <strong>APE-USD</strong> remains decoupled (<code>−0.079</code> to <code>0.20</code>). Noticeably, cross-currency co-movement diverges structurally following the late-2022 FTX collapse.
        </p>

        <figure className="paper-figure">
          <div className="paper-heatmap-scroll">
            <table className="paper-heatmap-table" aria-label="10 by 10 cryptocurrency Pearson correlation matrix">
              <thead>
                <tr>
                  <th aria-label="Ticker" />
                  {CRYPTO_TICKERS.map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CORR_MATRIX.map((row, i) => (
                  <tr key={CRYPTO_TICKERS[i]}>
                    <th className="row-label">{CRYPTO_TICKERS[i]}-USD</th>
                    {row.map((val, j) => (
                      <td key={CRYPTO_TICKERS[j]} style={getHeatCellStyle(val, i === j)}>
                        {i === j ? '1.00' : val.toFixed(val < 0.2 && val > -0.2 && val !== 0.2 ? 3 : 2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="paper-heatmap-legend">
            <span><span className="paper-legend-swatch" style={{ background: 'rgba(229,184,105,0.28)' }} />Strong (r ≥ 0.88)</span>
            <span><span className="paper-legend-swatch" style={{ background: 'rgba(156,192,249,0.2)' }} />High (0.75 – 0.87)</span>
            <span><span className="paper-legend-swatch" style={{ background: 'rgba(148,163,184,0.14)' }} />Moderate (0.50 – 0.74)</span>
            <span><span className="paper-legend-swatch" style={{ background: 'rgba(255,255,255,0.04)' }} />Decoupled (&lt; 0.25)</span>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2 (Paper Fig. 2)</span>
            Exact 10×10 Pearson price correlation matrix across major USD cryptocurrency pairs. ADA-USD (<code>r = 0.90</code> with ETH) and DOT-USD (<code>r = 0.88</code> with ETH) were selected as exogenous cross-currency covariates based on correlation strength and social sentiment data availability.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Quantitative Forecasting Results &amp; Feature Ablations</h2>
        <p>
          On univariate ETH closing prices, the Transformer achieves an <strong>MSE of 0.0051</strong>, outperforming prior MLP (<code>0.021</code>)
          and LSTM (<code>0.018</code>, a 2.59× MSE improvement) benchmarks despite training on just 579 daily observations, though LSTM retains lower RMSE (<code>0.013</code>) and MAPE (<code>3.67%</code>). Crucially, appending short-window FinBERT sentiment and post-FTX cross-currency series increases test error:
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 (Paper Table 1) · Forecasting Error Comparison Across Baseline Architectures &amp; Feature Ablations</div>
          <table>
            <thead>
              <tr>
                <th>Model &amp; Feature Configuration</th>
                <th>Category</th>
                <th className="paper-num">RMSE ↓</th>
                <th className="paper-num">MSE ↓</th>
                <th className="paper-num">MAPE (%) ↓</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_ERRORS.map((m) => (
                <tr key={m.model}>
                  <td><strong>{m.model}</strong></td>
                  <td>
                    <span className={`paper-pill ${m.bestMse ? 'paper-pill-gold' : m.category.includes('Proposed') ? 'paper-pill-ice' : ''}`}>
                      {m.category}
                    </span>
                  </td>
                  <td className={`paper-num ${m.bestRmse ? 'paper-best' : ''}`}>{m.rmse}</td>
                  <td className={`paper-num ${m.bestMse ? 'paper-best' : ''}`}>{m.mse}</td>
                  <td className="paper-num">{m.mape}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 248"
              role="img"
              aria-label="Two-panel bar chart comparing MSE and RMSE across LSTM, MLP, and the three Transformer feature configurations"
            >
              {/* Panel A: MSE comparison */}
              <g transform="translate(18, 16)">
                <rect x="0" y="0" width="414" height="216" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  A · MEAN SQUARED ERROR (MSE ↓) ACROSS MODELS
                </text>

                {[
                  { label: 'Transformer + ETH', v: 0.0051, c: '#E5B869', f: 'rgba(229,184,105,0.36)' },
                  { label: 'LSTM (Kumar 2020)', v: 0.0180, c: '#9CC0F9', f: 'rgba(156,192,249,0.26)' },
                  { label: 'MLP (Kumar 2020)', v: 0.0210, c: '#94A3B8', f: 'rgba(148,163,184,0.22)' },
                  { label: 'Transf. + Sentiment', v: 0.0358, c: '#D98A7C', f: 'rgba(217,138,124,0.28)' },
                  { label: 'Transf. + Corr + Sent.', v: 0.0680, c: '#D98A7C', f: 'rgba(217,138,124,0.36)' },
                ].map((b, i) => {
                  const y = 42 + i * 33;
                  const w = (b.v / 0.072) * 205;
                  return (
                    <g key={b.label}>
                      <text x="148" y={y + 12} textAnchor="end" fill="#E6EAF2" fontSize="10.2">
                        {b.label}
                      </text>
                      <rect x="156" y={y + 1} width={w} height="15" rx="2.5" fill={b.f} stroke={b.c} strokeWidth="1" />
                      <text x={162 + w} y={y + 12} fill={b.c} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight={i === 0 ? '600' : '400'}>
                        {b.v.toFixed(4)}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Panel B: RMSE across Transformer Ablations */}
              <g transform="translate(448, 16)">
                <rect x="0" y="0" width="414" height="216" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  B · ROOT MEAN SQUARED ERROR (RMSE ↓) FEATURE ABLATION
                </text>

                {[
                  { label: 'LSTM (Kumar 2020)', v: 0.0130, c: '#9CC0F9', f: 'rgba(156,192,249,0.28)' },
                  { label: 'ANN (Kim 2021)', v: 0.0680, c: '#94A3B8', f: 'rgba(148,163,184,0.22)' },
                  { label: 'Transformer + ETH', v: 0.0716, c: '#E5B869', f: 'rgba(229,184,105,0.34)' },
                  { label: 'MLP (Kumar 2020)', v: 0.1140, c: '#94A3B8', f: 'rgba(148,163,184,0.22)' },
                  { label: 'Transf. + Sentiment', v: 0.1892, c: '#D98A7C', f: 'rgba(217,138,124,0.28)' },
                  { label: 'Transf. + Corr + Sent.', v: 0.2608, c: '#D98A7C', f: 'rgba(217,138,124,0.36)' },
                ].map((b, i) => {
                  const y = 38 + i * 28;
                  const w = (b.v / 0.28) * 205;
                  return (
                    <g key={b.label}>
                      <text x="148" y={y + 11} textAnchor="end" fill="#E6EAF2" fontSize="10">
                        {b.label}
                      </text>
                      <rect x="156" y={y + 1} width={w} height="13" rx="2" fill={b.f} stroke={b.c} strokeWidth="1" />
                      <text x={162 + w} y={y + 11} fill={b.c} fontFamily="var(--font-mono)" fontSize="9.3">
                        {b.v.toFixed(4)}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 3 (Paper Table 1 &amp; Fig. 5)</span>
            Feature-ablation error profile. While univariate <code>Transformer + ETH</code> achieves the lowest MSE (<code>0.0051</code>), adding FinBERT social sentiment (<code>MSE 0.0358</code>) and post-FTX correlated altcoins (<code>MSE 0.0680</code>) introduces over-parameterized variance on the 579-day training sample.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Key Insights: The Illusion of Causality &amp; Regime Breaks</h2>
        <ul>
          <li>
            <strong>Contemporaneous Correlation vs. Out-of-Sample Predictability:</strong> High in-sample correlation between social sentiment, altcoin peers, and ETH prices creates an <em>illusion of causality</em>; under small-sample out-of-sample testing (141 days spanning the Aug 2022 – Jan 2023 bear market), noisy sentiment spikes degrade forecast calibration.
          </li>
          <li>
            <strong>Post-FTX Structural Divergence:</strong> Exploratory volume and price trajectories (Paper Figs. 3–4) document a sharp regime break in ETH–ADA–DOT co-movement after the November 2022 FTX collapse, penalizing static cross-currency conditioning.
          </li>
          <li>
            <strong>Future Directions:</strong> Scaling multi-year full-text Reddit/news sentiment corpora and adopting specialized time-series transformers (PatchTST / TST, Autoformer, TimeGPT-1).
          </li>
        </ul>
      </section>
    </>
  );
};

export default TransformerEthereum;
