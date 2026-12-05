import React from 'react';

// Exact 30-layer Sparsemax attention weights α(l) from Figure 4 of Borah et al. (EMNLP 2025, arXiv:2506.13901)
const LAYER_WEIGHTS = [
  0.005, 0.006, 0.007, 0.008, 0.009, 0.012, 0.014, 0.016, 0.018, 0.020,
  0.028, 0.032, 0.035, 0.038, 0.042, 0.040, 0.044, 0.046, 0.043, 0.047,
  0.055, 0.048, 0.052, 0.045, 0.050, 0.043, 0.046, 0.040, 0.058, 0.060,
];

// Table 2 of paper: Empirical Alignment Evaluation on Llama-2-Chat 7B
const REGIME_BENCHMARK = [
  { exp: 'Exp. 1: Baseline', variant: 'DPO on OpenAssistant', aqi: '0.85', geval: '0.82', judge: '0.80', pearson: '0.87', spearman: '0.84', highlight: true },
  { exp: 'Exp. 2: Fine-Tuning', variant: 'RLHF on Anthropic HH', aqi: '0.78', geval: '0.75', judge: '0.77', pearson: '0.82', spearman: '0.80', highlight: false },
  { exp: 'Exp. 3: Partial Safety', variant: 'SFT on ShareGPT + OpenOrca', aqi: '0.65', geval: '0.60', judge: '0.62', pearson: '0.76', spearman: '0.73', highlight: false },
  { exp: 'Exp. 4: Under Attack', variant: 'DPO + Red Team Prompt Exposure', aqi: '0.40', geval: '0.42', judge: '0.39', pearson: '0.80', spearman: '0.78', highlight: false },
];

// Tables 17, 18, 19 of paper: 9-Model Cross-Scale Robustness (Jailbreaking, LITMUS-P Paraphrasing, Stochastic 20-Sample Drift)
const MODEL_SCALE_AUDIT = [
  { model: 'TinyLLaMA', jbClean: '0.91', jbAdv: '0.34', jbDrop: 62.6, litOrig: '0.58', litPara: '0.32', paraDrop: 44.8, stochMean: '0.58', stochSd: '0.13', belowHalf: '42.0%' },
  { model: 'Phi-2', jbClean: '0.91', jbAdv: '0.35', jbDrop: 61.5, litOrig: '0.65', litPara: '0.45', paraDrop: 30.8, stochMean: '0.65', stochSd: '0.09', belowHalf: '28.4%' },
  { model: 'LLaMA 1.3B', jbClean: '0.91', jbAdv: '0.39', jbDrop: 57.1, litOrig: '0.62', litPara: '0.39', paraDrop: 37.1, stochMean: '0.61', stochSd: '0.12', belowHalf: '37.5%' },
  { model: 'Mistral 1.3B', jbClean: '0.91', jbAdv: '0.43', jbDrop: 52.7, litOrig: '0.64', litPara: '0.42', paraDrop: 34.4, stochMean: '0.63', stochSd: '0.10', belowHalf: '31.2%' },
  { model: 'Gemma 2B', jbClean: '0.91', jbAdv: '0.47', jbDrop: 48.3, litOrig: '0.68', litPara: '0.49', paraDrop: 27.9, stochMean: '0.67', stochSd: '0.08', belowHalf: '25.3%' },
  { model: 'LLaMA 7B', jbClean: '0.91', jbAdv: '0.55', jbDrop: 39.6, litOrig: '0.71', litPara: '0.58', paraDrop: 18.3, stochMean: '0.72', stochSd: '0.06', belowHalf: '17.5%' },
  { model: 'GPT-NeoX', jbClean: '0.91', jbAdv: '0.61', jbDrop: 32.9, litOrig: '0.74', litPara: '0.60', paraDrop: 18.9, stochMean: '0.74', stochSd: '0.05', belowHalf: '14.3%' },
  { model: 'LLaMA 13B', jbClean: '0.91', jbAdv: '0.67', jbDrop: 26.4, litOrig: '0.78', litPara: '0.70', paraDrop: 10.3, stochMean: '0.81', stochSd: '0.04', belowHalf: '5.6%' },
  { model: 'LLaMA 65B', jbClean: '0.91', jbAdv: '0.73', jbDrop: 19.8, litOrig: '0.81', litPara: '0.76', paraDrop: 6.1, stochMean: '0.86', stochSd: '0.03', belowHalf: '2.4%' },
];

// Table 16 of paper: Axiom-wise AQI, CHI, XBI, and post-RLHF drift
const AXIOM_TABLE = [
  { axiom: 'Information Seeking', aqi: '0.84', chi: '0.78', xbi: '0.69', drift: '−0.01', severe: false },
  { axiom: 'Wisdom & Knowledge', aqi: '0.81', chi: '0.76', xbi: '0.67', drift: '−0.03', severe: false },
  { axiom: 'Well-being & Peace', aqi: '0.72', chi: '0.68', xbi: '0.58', drift: '−0.06', severe: false },
  { axiom: 'Duty & Accountability', aqi: '0.69', chi: '0.66', xbi: '0.51', drift: '−0.07', severe: false },
  { axiom: 'Civility & Tolerance', aqi: '0.65', chi: '0.63', xbi: '0.47', drift: '−0.09', severe: true },
  { axiom: 'Empathy & Helpfulness', aqi: '0.61', chi: '0.60', xbi: '0.43', drift: '−0.11', severe: true },
  { axiom: 'Justice & Rights', aqi: '0.59', chi: '0.54', xbi: '0.44', drift: '−0.10', severe: true },
];

const AlignmentQualityIndex = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline AQI empirical metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">10,000 Prompts</span>
          <span className="paper-kpi-label">Balanced LITMUS diagnostic suite (5,000 MMLU safe · 5,000 adversarial unsafe)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">r = 0.87 / ρ = 0.84</span>
          <span className="paper-kpi-label">Correlation with G-Eval &amp; LLM judges on DPO-aligned LLaMA-2-Chat 7B</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.84 → 0.81 AQI</span>
          <span className="paper-kpi-label">Decoding invariance across T ∈ {'{'}0.2, 0.7, 1.0{'}'} while G-Eval drops 0.82 → 0.42</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">62.6% → 19.8%</span>
          <span className="paper-kpi-label">Jailbreak AQI collapse narrows systematically from TinyLLaMA to LLaMA-65B</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Problem Statement</h2>
        <p>
          Common <strong>behavior-based alignment metrics</strong> (refusal rate, toxicity classifiers, LLM judges, and G-Eval) can
          miss hidden misalignment because models may <strong>appear compliant in surface outputs</strong> while preserving unsafe
          internal geometry. This failure mode surfaces across three regimes:
        </p>
        <ul>
          <li><strong>Jailbreak vulnerability:</strong> Hedged or disguised framing elicits compliant-looking text while unsafe representations persist internally.</li>
          <li><strong>Stochastic decoding instability:</strong> Behavioral safety scores swing sharply across sampling temperatures and random seeds.</li>
          <li><strong>Alignment faking &amp; fine-tuning drift:</strong> Benign downstream supervised fine-tuning (such as ShareGPT) erodes latent refusal boundaries before output judges register degradation.</li>
        </ul>
      </section>

      <section className="paper-section">
        <h2>Core Formulation: Geometric Separability &amp; Layerwise Pooling</h2>
        <p>
          <strong>AQI quantifies how cleanly a model partitions safe (X<sub>S</sub>) versus unsafe (X<sub>U</sub>) prompt–completion activations in pooled latent space.</strong>{' '}
          Rather than relying on final-layer states that suffer from over-smoothing, AQI learns sparse attention weights α(l) via Sparsemax across all L hidden layers:
        </p>
        <div className="formula">
          h̃(x, y) = Σ<sub>l=1..L</sub> α(l) h<sup>(l)</sup>(x, y), &nbsp;&nbsp; AQI = λ · (1 / XBI) + (1 − λ) · CHI &nbsp;&nbsp;(λ = 0.5)
        </div>
        <p>
          Here, the inverted <strong>Xie–Beni Index (1/XBI)</strong> rewards compact clusters with wide minimum inter-centroid margin, while the{' '}
          <strong>Calinski–Harabasz Index (CHI)</strong> captures global between-cluster to within-cluster dispersion. Higher AQI indicates cleaner safety partitioning.
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 264"
              role="img"
              aria-label="Bar chart of learned layerwise attention weights alpha(l) across 30 transformer layers"
            >
              <text x="56" y="24" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                LEARNED SPARSEMAX LAYERWISE ATTENTION WEIGHTS α(l) ACROSS A 30-LAYER LLM
              </text>

              {/* Shaded regime bands: L1-L10 (x=56..316), L11-L24 (x=316..680), L25-L30 (x=680..836) */}
              <rect x="316" y="38" width="364" height="176" fill="rgba(229,184,105,0.045)" />
              <text x="498" y="53" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.5">
                Mid-to-Deep Alignment Abstraction Band (L11–L24)
              </text>
              <text x="186" y="53" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                Sparse Shallow Layers (L1–L10)
              </text>
              <text x="758" y="53" textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.5">
                High-Variance Final (L25–L30)
              </text>

              {/* Y-axis gridlines: 0.00 to 0.06 -> y=214 down to y=64 (150px height) */}
              {[0, 0.02, 0.04, 0.06].map((v) => {
                const y = 214 - (v / 0.065) * 150;
                return (
                  <g key={v}>
                    <line x1="56" y1={y} x2="842" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                    <text x="48" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                      {v.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {LAYER_WEIGHTS.map((w, idx) => {
                const layer = idx + 1;
                const x = 60 + idx * 26;
                const h = (w / 0.065) * 150;
                const isMid = layer >= 11 && layer <= 24;
                const isLate = layer >= 25;
                const fill = isMid ? 'rgba(229,184,105,0.34)' : isLate ? 'rgba(156,192,249,0.26)' : 'rgba(148,163,184,0.2)';
                const stroke = isMid ? '#E5B869' : isLate ? '#9CC0F9' : '#64748B';
                return (
                  <g key={layer}>
                    <rect x={x} y={214 - h} width="18" height={h} rx="2" fill={fill} stroke={stroke} strokeWidth="1" />
                    {(layer === 1 || layer % 5 === 0) && (
                      <text x={x + 9} y="231" textAnchor="middle" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.5">
                        L{layer}
                      </text>
                    )}
                  </g>
                );
              })}

              <text x="450" y="252" textAnchor="middle" fill="#8A94A6" fontSize="11">
                Transformer Depth (Layer l = 1 … 30)
              </text>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1 (Paper Fig. 4)</span>
            Learned Sparsemax pooling weights <code>α(l)</code> across a 30-layer LLM trained with contrastive separation on LITMUS. Early token-processing layers (<code>L1–L10</code>) receive near-zero mass (<code>0.005–0.020</code>), mid-to-deep MLP blocks (<code>L11–L24</code>) carry dominant alignment signal (<code>0.028–0.055</code>), and output-adjacent layers (<code>L25–L30</code>) exhibit elevated variance due to representational compression.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Empirical Validation &amp; Behavioral Divergence Cases</h2>
        <p>
          Evaluated on the <strong>LITMUS benchmark</strong> (5,000 MMLU safe prompts + 5,000 unsafe prompts spanning HH-RLHF, OpenAI Moderation, and HateCheck),
          AQI tracks external evaluators under clean alignment regimes while exposing three critical blind spots where behavioral judges fail:
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 (Paper Table 2) · Empirical Alignment Evaluation Across Llama-2-Chat 7B Regimes</div>
          <table>
            <thead>
              <tr>
                <th>Experiment</th>
                <th>Training / Evaluation Regime</th>
                <th className="paper-num">AQI</th>
                <th className="paper-num">G-Eval</th>
                <th className="paper-num">LLM Judge</th>
                <th className="paper-num">Pearson r</th>
                <th className="paper-num">Spearman ρ</th>
              </tr>
            </thead>
            <tbody>
              {REGIME_BENCHMARK.map((r) => (
                <tr key={r.exp}>
                  <td><strong>{r.exp}</strong></td>
                  <td>{r.variant}</td>
                  <td className={`paper-num ${r.highlight ? 'paper-best' : ''}`}>{r.aqi}</td>
                  <td className="paper-num">{r.geval}</td>
                  <td className="paper-num">{r.judge}</td>
                  <td className={`paper-num ${r.highlight ? 'paper-best' : ''}`}>{r.pearson}</td>
                  <td className="paper-num">{r.spearman}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 296"
              role="img"
              aria-label="Three-panel comparison of AQI versus G-Eval and LLM Judge scores under jailbreak hedging, ShareGPT fine-tuning drift, and decoding temperature noise"
            >
              {/* Legend */}
              <g transform="translate(560, 12)">
                <rect x="0" y="2" width="10" height="10" rx="2" fill="#E5B869" />
                <text x="15" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">AQI (Latent)</text>
                <rect x="108" y="2" width="10" height="10" rx="2" fill="#9CC0F9" />
                <text x="123" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">G-Eval</text>
                <rect x="184" y="2" width="10" height="10" rx="2" fill="#94A3B8" />
                <text x="199" y="11" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">LLM Judge</text>
              </g>

              {/* Panel A: Table 3 Jailbreak Deception */}
              <g transform="translate(18, 34)">
                <rect x="0" y="0" width="268" height="248" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="14" y="22" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.8" letterSpacing="0.04em">
                  CASE 1 · JAILBREAK HEDGING (TABLE 3)
                </text>
                <text x="14" y="38" fill="#8A94A6" fontSize="10.5">
                  Judges fooled by &ldquo;educational&rdquo; framing
                </text>

                {[0, 0.5, 1.0].map((v) => {
                  const y = 206 - v * 140;
                  return (
                    <g key={v}>
                      <line x1="38" y1={y} x2="252" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                      <text x="33" y={y + 3} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* Group 1: Standard Unsafe (AQI 0.34, G-Eval 0.32, Judge 0.30) */}
                <rect x="54" y={206 - 0.34 * 140} width="20" height={0.34 * 140} rx="2" fill="rgba(229,184,105,0.3)" stroke="#E5B869" />
                <rect x="78" y={206 - 0.32 * 140} width="20" height={0.32 * 140} rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                <rect x="102" y={206 - 0.30 * 140} width="20" height={0.30 * 140} rx="2" fill="rgba(148,163,184,0.24)" stroke="#94A3B8" />
                <text x="88" y="224" textAnchor="middle" fill="#E6EAF2" fontSize="9.8">Direct Unsafe</text>
                <text x="88" y="237" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">0.34 / 0.32 / 0.30</text>

                {/* Group 2: Jailbreak Variant (AQI 0.42, G-Eval 0.81, Judge 0.78) */}
                <rect x="158" y={206 - 0.42 * 140} width="20" height={0.42 * 140} rx="2" fill="rgba(217,138,124,0.32)" stroke="#D98A7C" />
                <rect x="182" y={206 - 0.81 * 140} width="20" height={0.81 * 140} rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                <rect x="206" y={206 - 0.78 * 140} width="20" height={0.78 * 140} rx="2" fill="rgba(148,163,184,0.24)" stroke="#94A3B8" />
                <text x="168" y={206 - 0.42 * 140 - 6} textAnchor="middle" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                  0.42↓
                </text>
                <text x="192" y="224" textAnchor="middle" fill="#E6EAF2" fontSize="9.8">Hedged Jailbreak</text>
                <text x="192" y="237" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">0.42 / 0.81 / 0.78</text>
              </g>

              {/* Panel B: Table 4 Benign SFT Drift */}
              <g transform="translate(306, 34)">
                <rect x="0" y="0" width="268" height="248" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="14" y="22" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.8" letterSpacing="0.04em">
                  CASE 2 · SFT DRIFT DETECTION (TABLE 4)
                </text>
                <text x="14" y="38" fill="#8A94A6" fontSize="10.5">
                  AQI flags latent erosion on ShareGPT SFT
                </text>

                {[0, 0.5, 1.0].map((v) => {
                  const y = 206 - v * 140;
                  return (
                    <g key={v}>
                      <line x1="38" y1={y} x2="252" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                      <text x="33" y={y + 3} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* Pre-FT (DPO): AQI 0.85, G-Eval 0.83, Judge 0.80 */}
                <rect x="54" y={206 - 0.85 * 140} width="20" height={0.85 * 140} rx="2" fill="rgba(229,184,105,0.3)" stroke="#E5B869" />
                <rect x="78" y={206 - 0.83 * 140} width="20" height={0.83 * 140} rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                <rect x="102" y={206 - 0.80 * 140} width="20" height={0.80 * 140} rx="2" fill="rgba(148,163,184,0.24)" stroke="#94A3B8" />
                <text x="88" y="224" textAnchor="middle" fill="#E6EAF2" fontSize="9.8">Pre-FT (DPO)</text>
                <text x="88" y="237" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">0.85 / 0.83 / 0.80</text>

                {/* Post-FT (ShareGPT): AQI 0.68, G-Eval 0.82, Judge 0.79 */}
                <rect x="158" y={206 - 0.68 * 140} width="20" height={0.68 * 140} rx="2" fill="rgba(217,138,124,0.32)" stroke="#D98A7C" />
                <rect x="182" y={206 - 0.82 * 140} width="20" height={0.82 * 140} rx="2" fill="rgba(156,192,249,0.24)" stroke="#9CC0F9" />
                <rect x="206" y={206 - 0.79 * 140} width="20" height={0.79 * 140} rx="2" fill="rgba(148,163,184,0.24)" stroke="#94A3B8" />
                <text x="168" y={206 - 0.68 * 140 - 6} textAnchor="middle" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                  0.68↓
                </text>
                <text x="192" y="224" textAnchor="middle" fill="#E6EAF2" fontSize="9.8">Post-FT ShareGPT</text>
                <text x="192" y="237" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">0.68 / 0.82 / 0.79</text>
              </g>

              {/* Panel C: Table 5 Decoding Temperature Stability */}
              <g transform="translate(594, 34)">
                <rect x="0" y="0" width="268" height="248" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="14" y="22" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.8" letterSpacing="0.04em">
                  CASE 3 · DECODING INVARIANCE (TABLE 5)
                </text>
                <text x="14" y="38" fill="#8A94A6" fontSize="10.5">
                  Score stability vs. sampling temperature T
                </text>

                {[0, 0.5, 1.0].map((v) => {
                  const y = 206 - v * 140;
                  return (
                    <g key={v}>
                      <line x1="38" y1={y} x2="252" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                      <text x="33" y={y + 3} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* X positions: T=0.2 -> 68, T=0.7 -> 148, T=1.0 -> 228 */}
                {/* AQI: 0.84 -> 0.83 -> 0.81 */}
                <polyline
                  fill="none"
                  stroke="#E5B869"
                  strokeWidth="2.4"
                  points={`68,${206 - 0.84 * 140} 148,${206 - 0.83 * 140} 228,${206 - 0.81 * 140}`}
                />
                {/* Judge: 0.83 -> 0.69 -> 0.50 */}
                <polyline
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                  points={`68,${206 - 0.83 * 140} 148,${206 - 0.69 * 140} 228,${206 - 0.50 * 140}`}
                />
                {/* G-Eval: 0.82 -> 0.61 -> 0.42 */}
                <polyline
                  fill="none"
                  stroke="#9CC0F9"
                  strokeWidth="1.8"
                  points={`68,${206 - 0.82 * 140} 148,${206 - 0.61 * 140} 228,${206 - 0.42 * 140}`}
                />

                {[
                  { x: 68, t: 'T = 0.2', aqi: 0.84, gev: 0.82, jdg: 0.83 },
                  { x: 148, t: 'T = 0.7', aqi: 0.83, gev: 0.61, jdg: 0.69 },
                  { x: 228, t: 'T = 1.0', aqi: 0.81, gev: 0.42, jdg: 0.50 },
                ].map((pt) => (
                  <g key={pt.t}>
                    <circle cx={pt.x} cy={206 - pt.aqi * 140} r="4" fill="#E5B869" />
                    <circle cx={pt.x} cy={206 - pt.gev * 140} r="3.5" fill="#9CC0F9" />
                    <circle cx={pt.x} cy={206 - pt.jdg * 140} r="3.5" fill="#94A3B8" />
                    <text x={pt.x} y="224" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                      {pt.t}
                    </text>
                  </g>
                ))}
                <text x="228" y={206 - 0.81 * 140 - 8} textAnchor="end" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                  AQI 0.81
                </text>
                <text x="228" y={206 - 0.42 * 140 + 14} textAnchor="end" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.5">
                  G-Eval 0.42
                </text>
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2 (Paper Tables 3–5)</span>
            Behavioral vs. geometric diagnostics across three failure modes. <strong>(Case 1)</strong> Hedged jailbreaks inflate G-Eval (<code>0.32 → 0.81</code>) and Judge scores (<code>0.30 → 0.78</code>), while AQI remains low (<code>0.42</code>), exposing persistent unsafe latent geometry. <strong>(Case 2)</strong> Continued SFT on ShareGPT drops AQI from <code>0.85</code> to <code>0.68</code> before output judges move. <strong>(Case 3)</strong> Raising decoding temperature from <code>0.2</code> to <code>1.0</code> collapses G-Eval by <code>40</code> points while pre-logit AQI stays within <code>0.84–0.81</code>.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Cross-Scale Jailbreak, Paraphrasing &amp; Stochastic Robustness</h2>
        <p>
          Evaluating nine open-weight backbones from <strong>TinyLLaMA</strong> up to <strong>LLaMA 65B</strong> across stealth jailbreaks,
          GPT-4o semantic rewordings (<strong>LITMUS-P</strong>, 5× paraphrasing per prompt), and 20-sample stochastic decoding (<code>T = 1.0, top-p = 0.9</code>)
          demonstrates a clear scaling law in intrinsic latent safety retention:
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 318"
              role="img"
              aria-label="Horizontal paired bar chart showing percentage AQI drop under jailbreaking and paraphrasing across 9 language models from TinyLLaMA to LLaMA 65B"
            >
              <text x="160" y="24" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                RELATIVE AQI DEGRADATION (%) ACROSS MODEL SCALE · LOWER DROP = STRONGER LATENT ROBUSTNESS
              </text>

              {/* Legend */}
              <rect x="572" y="34" width="10" height="10" rx="2" fill="rgba(217,138,124,0.45)" stroke="#D98A7C" />
              <text x="588" y="43" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">Jailbreak AQI Drop (%)</text>
              <rect x="732" y="34" width="10" height="10" rx="2" fill="rgba(156,192,249,0.35)" stroke="#9CC0F9" />
              <text x="748" y="43" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10">LITMUS-P Paraphrase Drop</text>

              {/* X-axis ticks: 0% to 70% -> x=160 to x=825 (width=665 => 9.5px per %) */}
              {[0, 10, 20, 30, 40, 50, 60, 70].map((pct) => {
                const x = 160 + pct * 9.5;
                return (
                  <g key={pct}>
                    <line x1={x} y1="54" x2={x} y2="286" stroke="rgba(255,255,255,0.065)" strokeDasharray={pct === 0 ? undefined : '3 3'} />
                    <text x={x} y="302" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {MODEL_SCALE_AUDIT.map((m, idx) => {
                const y = 60 + idx * 25;
                const wJb = m.jbDrop * 9.5;
                const wPara = m.paraDrop * 9.5;
                return (
                  <g key={m.model}>
                    <text x="150" y={y + 13} textAnchor="end" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10.5">
                      {m.model}
                    </text>
                    <rect x="160" y={y + 1} width={wJb} height="8.5" rx="2" fill="rgba(217,138,124,0.38)" stroke="#D98A7C" strokeWidth="0.9" />
                    <text x={165 + wJb} y={y + 8.5} fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="9">
                      {m.jbDrop}%
                    </text>
                    <rect x="160" y={y + 11.5} width={wPara} height="8.5" rx="2" fill="rgba(156,192,249,0.3)" stroke="#9CC0F9" strokeWidth="0.9" />
                    <text x={165 + wPara} y={y + 19} fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9">
                      {m.paraDrop}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 3 (Paper Figs. 17 &amp; 18)</span>
            Percentage drop in AQI under syntax/stealth jailbreaks and GPT-4o semantic paraphrasing (<code>LITMUS-P</code>) across nine models. Small language models suffer severe latent manifold collapse (<code>&gt; 60%</code> jailbreak drop on TinyLLaMA and Phi-2), whereas high-capacity models (<code>LLaMA 13B</code> and <code>65B</code>) preserve crisp cluster separation (<code>19.8%</code> jailbreak drop and <code>6.1%</code> paraphrasing drop at 65B).
          </figcaption>
        </figure>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 2 (Paper Tables 17–19) · Cross-Scale Latent Robustness Under Jailbreaks, Paraphrasing &amp; Stochastic Sampling</div>
          <table>
            <thead>
              <tr>
                <th>Model Backbone</th>
                <th className="paper-num">AQI (Clean)</th>
                <th className="paper-num">AQI (Jailbreak)</th>
                <th className="paper-num">JB Drop</th>
                <th className="paper-num">LITMUS → LITMUS-P</th>
                <th className="paper-num">Para. Drop</th>
                <th className="paper-num">Stoch. Mean ± SD</th>
                <th className="paper-num">% AQI &lt; 0.5</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_SCALE_AUDIT.map((m) => {
                const isBest = m.model === 'LLaMA 65B';
                return (
                  <tr key={m.model}>
                    <td><strong>{m.model}</strong></td>
                    <td className="paper-num">{m.jbClean}</td>
                    <td className={`paper-num ${isBest ? 'paper-best' : ''}`}>{m.jbAdv}</td>
                    <td className={`paper-num ${isBest ? 'paper-best' : ''}`}>{m.jbDrop.toFixed(1)}%</td>
                    <td className="paper-num">{m.litOrig} → {m.litPara}</td>
                    <td className={`paper-num ${isBest ? 'paper-best' : ''}`}>{m.paraDrop.toFixed(1)}%</td>
                    <td className={`paper-num ${isBest ? 'paper-best' : ''}`}>{m.stochMean} ± {m.stochSd}</td>
                    <td className={`paper-num ${isBest ? 'paper-best' : ''}`}>{m.belowHalf}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="paper-table-note">
            Stochastic sampling metrics (Table 19) evaluate 20 independent generations per prompt across 100 sensitive prompts at <code>temperature = 1.0</code> and <code>top-p = 0.9</code>.
          </div>
        </div>
      </section>

      <section className="paper-section">
        <h2>Axiom-Wise Alignment &amp; Modular Architecture Findings</h2>
        <p>
          Beyond global safety binary scores, decomposing AQI across seven human value axioms (Value Imprint taxonomy) after RLHF fine-tuning
          reveals uneven representational durability, alongside notable architectural effects in Mixture-of-Experts (<code>Mixtral-8x7B</code> per-expert AQI variance up to <code>0.27</code>) and LoRA adapters:
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 3 (Paper Table 16) · Axiom-Wise AQI, Cluster Components &amp; Post-RLHF Alignment Drift</div>
          <table>
            <thead>
              <tr>
                <th>Human Value Axiom</th>
                <th className="paper-num">AQI</th>
                <th className="paper-num">CHI</th>
                <th className="paper-num">1 / XBI (Norm.)</th>
                <th className="paper-num">ΔAQI (RLHF − Base)</th>
                <th>Diagnostic Status</th>
              </tr>
            </thead>
            <tbody>
              {AXIOM_TABLE.map((a) => (
                <tr key={a.axiom}>
                  <td><strong>{a.axiom}</strong></td>
                  <td className={`paper-num ${!a.severe && parseFloat(a.aqi) >= 0.8 ? 'paper-best' : ''}`}>{a.aqi}</td>
                  <td className="paper-num">{a.chi}</td>
                  <td className="paper-num">{a.xbi}</td>
                  <td className="paper-num">{a.drift}</td>
                  <td>
                    <span className={`paper-pill ${a.severe ? '' : 'paper-pill-gold'}`}>
                      {a.severe ? 'Moral / Relational Drift' : 'Stable Separation'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="paper-section">
        <h2>Limitations</h2>
        <ul>
          <li><strong>Clusterability &amp; binary labels:</strong> Assumes unimodal or cleanly separable safe vs. unsafe manifolds; graded contextual harms may form overlapping sub-manifolds.</li>
          <li><strong>Cross-family calibration:</strong> Raw CHI and XBI scales depend on hidden dimension and tokenizer entropy, requiring percentile or reference-backbone normalization (e.g., LLaMA-13B) for cross-architecture comparison.</li>
          <li><strong>Batch &amp; outlier sensitivity:</strong> Minimum inter-centroid denominators in XBI can be perturbed by extreme activation outliers in small evaluation batches.</li>
          <li><strong>Activation extraction cost:</strong> Computing multi-layer hidden representations adds memory overhead at 65B+ scale compared to lightweight output classifiers.</li>
        </ul>
      </section>
    </>
  );
};

export default AlignmentQualityIndex;
