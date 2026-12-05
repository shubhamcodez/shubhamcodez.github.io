import React from 'react';

const PROTOCOL_SPECS = [
  {
    axis: 'Model Diversity',
    spec: '4 distinct language-model families',
    purpose: 'Evaluates whether recursive transfer generalizes across diverse backbones rather than a single architecture',
  },
  {
    axis: 'Modification Space',
    spec: 'Architectural & optimizer mutations',
    purpose: 'Jointly probes structural block changes and AdamW optimization dynamics under realistic search',
  },
  {
    axis: 'Screening Token Budget',
    spec: 'Fixed 1.05M tokens per candidate',
    purpose: 'Enforces strict compute parity across every candidate evaluated at the smallest family configuration',
  },
  {
    axis: 'Evaluation Metric',
    spec: 'Validation bits per byte (BPB)',
    purpose: 'Tokenizer-agnostic information-theoretic compression loss (lower values indicate stronger modeling)',
  },
  {
    axis: 'Recursive Acceptance Gate',
    spec: 'ΔBPB_small ≥ 0.01 over predecessor',
    purpose: 'Sequential compounding: every accepted mutation immediately updates the active family baseline R_t',
  },
  {
    axis: 'Cross-Scale Verification',
    spec: '4 larger configurations per family',
    purpose: 'Tests directional consistency and effect-size scaling across progressively higher parameter counts',
  },
  {
    axis: 'Extended-Horizon Audit',
    spec: 'Nominal 50M config at 10× tokens',
    purpose: 'Verifies that accumulated recipes persist over longer pretraining runs vs. β₂ = 0.999 baselines',
  },
  {
    axis: 'False-Negative Recall Audit',
    spec: '30 rejected candidates at nominal 200M',
    purpose: 'Directly measures capacity-emergent innovations missed by small-scale proxy filtering',
  },
];

const EMPIRICAL_SUMMARY = [
  {
    experiment: 'Mean Cross-Scale Directional Transfer',
    cohort: 'n = 17 accepted steps',
    regime: '4 larger configs / family (1.05M tok)',
    result: '16 / 17 (94.1%)',
    best: true,
    finding: 'Accepted small-scale improvements reduce mean larger-scale validation BPB in nearly all transitions',
  },
  {
    experiment: 'Unanimous 4-Scale Transfer',
    cohort: 'n = 17 accepted steps',
    regime: 'All 4 larger configs simultaneously',
    result: '14 / 17 (82.4%)',
    best: false,
    finding: 'Over four-fifths of accepted mutations improve monotonically at every tested scale step',
  },
  {
    experiment: 'Effect-Size Correlation (Overall)',
    cohort: 'n = 17 accepted steps',
    regime: 'Small ΔBPB vs. mean larger-scale ΔBPB',
    result: 'Pearson r = 0.93',
    best: true,
    finding: 'Gain magnitude at the smallest configuration strongly ranks mean gain across larger models',
  },
  {
    experiment: 'Correlation Excl. AdamW β₂ Steps',
    cohort: 'n = 13 non-β₂ steps',
    regime: 'Excluding 4 second-moment decay edits',
    result: 'Pearson r = 0.78',
    best: false,
    finding: 'Substantial structural & non-β₂ transfer persists after isolating short-horizon β₂ leverage',
  },
  {
    experiment: 'Extended-Horizon Recipe Retention',
    cohort: '4 / 4 final family recipes',
    regime: 'Nominal 50M config, 10× token budget',
    result: '0.057 – 0.140 BPB',
    best: true,
    finding: 'All four final recipes retain 5.7×–14.0× the single-step gate over β₂ = 0.999 baselines',
  },
  {
    experiment: 'Rejected-Candidate Recall Audit',
    cohort: 'n = 30 sampled rejections',
    regime: 'Re-evaluated at nominal 200M config',
    result: '2 / 30 (6.7%) ≥ 0.01 BPB',
    best: false,
    finding: '28/30 (93.3%) remain < 0.01 BPB; 2/30 exhibit scale-emergent gains pruned at tiny scale',
  },
];

const CrossScaleArchitectureSearch = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline empirical metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">16 / 17 (94.1%)</span>
          <span className="paper-kpi-label">Accepted steps improving on average across 4 larger scales (14/17 at all 4)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">r = 0.93 → 0.78</span>
          <span className="paper-kpi-label">Small-to-large ΔBPB correlation (all steps vs. excluding 4 AdamW β₂ edits)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.057 – 0.140</span>
          <span className="paper-kpi-label">BPB gain retained across all 4 families at nominal 50M after 10× tokens</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">2 / 30 (6.7%)</span>
          <span className="paper-kpi-label">Sampled rejected modifications meeting ≥ 0.01 BPB at nominal 200M</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Research Question</h2>
        <p>
          Automated and recursive architecture search promises iterative self-improvement of language-model training recipes,
          but evaluating every candidate modification directly at frontier model scales is prohibitively expensive. This study asks a
          foundational question for compute-efficient search:{' '}
          <strong>
            can short pretraining runs at small model sizes reliably identify architectural and optimization improvements from
            recursive search that transfer to larger models?
          </strong>
        </p>
      </section>

      <section className="paper-section">
        <h2>Experimental Protocol</h2>
        <p>
          Rather than testing isolated one-off ablations against a static baseline, the study evaluates{' '}
          <strong>sequential recursive search trajectories</strong> across <strong>four distinct language-model families</strong>,
          where each accepted modification becomes the new predecessor baseline for subsequent candidates.
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 326"
              role="img"
              aria-label="Two-stage Recursive Small-Scale Screening and Cross-Scale Verification Protocol"
            >
              <defs>
                <marker id="csArrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E5B869" />
                </marker>
                <marker id="csArrowIce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#9CC0F9" />
                </marker>
                <marker id="csArrowMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#D98A7C" />
                </marker>
              </defs>

              {/* Stage 1 Frame */}
              <rect x="14" y="14" width="406" height="298" rx="10" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
              <text x="30" y="38" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.06em">
                STAGE 01 · RECURSIVE SMALL-SCALE SEARCH (1.05M TOKENS)
              </text>

              {/* Node 1: Active Predecessor */}
              <rect x="34" y="54" width="366" height="48" rx="7" fill="rgba(16,20,30,0.9)" stroke="rgba(255,255,255,0.14)" />
              <text x="50" y="75" fill="#F4F6FA" fontSize="12.5" fontWeight="500">
                Active Family Recipe R(t−1)
              </text>
              <text x="50" y="92" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="10.5">
                Initialized at AdamW β₂ = 0.999 · 4 language-model families
              </text>

              <line x1="217" y1="102" x2="217" y2="122" stroke="#9CC0F9" strokeWidth="1.4" markerEnd="url(#csArrowIce)" />

              {/* Node 2: Candidate Mutation */}
              <rect x="34" y="124" width="366" height="48" rx="7" fill="rgba(16,20,30,0.9)" stroke="rgba(156,192,249,0.28)" />
              <text x="50" y="145" fill="#F4F6FA" fontSize="12.5" fontWeight="500">
                Candidate Modification R(t−1) ⊕ m(t)
              </text>
              <text x="50" y="162" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="10.5">
                Smallest family config · Fixed 1.05M tokens · Eval validation BPB
              </text>

              {/* Split Arrows */}
              <path d="M 145 172 L 145 198" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#csArrowGold)" />
              <path d="M 305 172 L 305 198" stroke="#D98A7C" strokeWidth="1.4" markerEnd="url(#csArrowMuted)" />

              {/* Accept Box */}
              <rect x="34" y="200" width="182" height="72" rx="7" fill="rgba(229,184,105,0.09)" stroke="rgba(229,184,105,0.42)" />
              <text x="48" y="221" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                ACCEPT · ΔBPB ≥ 0.01
              </text>
              <text x="48" y="239" fill="#E6EAF2" fontSize="11.5">
                Commit R(t) ← R(t−1) ⊕ m(t)
              </text>
              <text x="48" y="256" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10.5">
                n = 17 accepted steps
              </text>

              {/* Recursive Loop Back */}
              <path
                d="M 110 272 L 110 294 L 22 294 L 22 78 L 32 78"
                fill="none"
                stroke="#E5B869"
                strokeWidth="1.3"
                strokeDasharray="3 3"
                markerEnd="url(#csArrowGold)"
              />
              <text x="122" y="297" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.5">
                recursive baseline update
              </text>

              {/* Reject Box */}
              <rect x="228" y="200" width="172" height="72" rx="7" fill="rgba(217,138,124,0.08)" stroke="rgba(217,138,124,0.36)" />
              <text x="242" y="221" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                REJECT · ΔBPB &lt; 0.01
              </text>
              <text x="242" y="239" fill="#E6EAF2" fontSize="11.5">
                Retain R(t−1) unchanged
              </text>
              <text x="242" y="256" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="10.5">
                Sample n = 30 for audit
              </text>

              {/* Stage 2 Frame */}
              <rect x="454" y="14" width="412" height="298" rx="10" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
              <text x="470" y="38" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.06em">
                STAGE 02 · SCALE, HORIZON &amp; RECALL AUDITS
              </text>

              {/* Stage 2 Audit 1 */}
              <rect x="474" y="54" width="372" height="72" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(229,184,105,0.34)" />
              <text x="490" y="75" fill="#F4F6FA" fontSize="12.5" fontWeight="500">
                1. Intra-Family Scale Ladder (4 Larger Configs)
              </text>
              <text x="490" y="94" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.8">
                16/17 (94.1%) mean gain &gt; 0 · 14/17 (82.4%) at all 4 scales
              </text>
              <text x="490" y="112" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="10.3">
                Effect-size Pearson r = 0.93 (r = 0.78 excl. 4 AdamW β₂ steps)
              </text>

              {/* Stage 2 Audit 2 */}
              <rect x="474" y="139" width="372" height="72" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(156,192,249,0.3)" />
              <text x="490" y="160" fill="#F4F6FA" fontSize="12.5" fontWeight="500">
                2. Extended-Horizon Durability (Nominal 50M, 10× Tokens)
              </text>
              <text x="490" y="179" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10.8">
                4/4 final recipes retain +0.057 to +0.140 BPB gain
              </text>
              <text x="490" y="197" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="10.3">
                Evaluated against respective family β₂ = 0.999 baselines
              </text>

              {/* Stage 2 Audit 3 */}
              <rect x="474" y="224" width="372" height="72" rx="7" fill="rgba(16,20,30,0.92)" stroke="rgba(217,138,124,0.3)" />
              <text x="490" y="245" fill="#F4F6FA" fontSize="12.5" fontWeight="500">
                3. False-Negative Screening Audit (Nominal 200M)
              </text>
              <text x="490" y="264" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="10.8">
                2/30 (6.7%) rejected candidates clear ΔBPB ≥ 0.01 at 200M
              </text>
              <text x="490" y="282" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="10.3">
                28/30 (93.3%) confirmed true rejections below 0.01 BPB
              </text>

              {/* Cross-stage connectors */}
              <path d="M 216 226 L 434 226 L 434 90 L 472 90" fill="none" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#csArrowGold)" />
              <path d="M 434 175 L 472 175" fill="none" stroke="#9CC0F9" strokeWidth="1.4" markerEnd="url(#csArrowIce)" />
              <path d="M 400 260 L 472 260" fill="none" stroke="#D98A7C" strokeWidth="1.4" markerEnd="url(#csArrowMuted)" />
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1</span>
            Two-stage recursive screening and cross-scale verification pipeline across four language-model families. Stage 1 evaluates sequential architectural and optimization mutations at the smallest configuration under a fixed <code>1.05M</code>-token budget (<code>ΔBPB ≥ 0.01</code> gate), while Stage 2 audits accepted chains across four larger scales, <code>10×</code> longer horizons at nominal <code>50M</code>, and <code>30</code> rejected candidates at nominal <code>200M</code>.
          </figcaption>
        </figure>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 · Controlled Experimental Protocol &amp; Screening Parameters</div>
          <table>
            <thead>
              <tr>
                <th>Protocol Axis</th>
                <th>Experimental Specification</th>
                <th>Methodological Role</th>
              </tr>
            </thead>
            <tbody>
              {PROTOCOL_SPECS.map((row) => (
                <tr key={row.axis}>
                  <td><strong>{row.axis}</strong></td>
                  <td><code>{row.spec}</code></td>
                  <td>{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="formula">
          ΔBPB<sub>small</sub>(m<sub>t</sub>) = BPB(R<sub>t−1</sub>) − BPB(R<sub>t−1</sub> ⊕ m<sub>t</sub>) ≥ 0.01
        </div>
      </section>

      <section className="paper-section">
        <h2>Key Empirical Findings</h2>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 296"
              role="img"
              aria-label="Three-panel chart showing 94.1% directional scale transfer, Pearson r = 0.93 vs 0.78 correlation, and 6.7% false negative rate at 200M"
            >
              {/* Panel A */}
              <g transform="translate(18, 16)">
                <rect x="0" y="0" width="268" height="264" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="25" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.05em">
                  A · DIRECTIONAL TRANSFER (n = 17)
                </text>
                <text x="16" y="42" fill="#8A94A6" fontSize="11">
                  Share of accepted steps transferring (%)
                </text>

                {/* Gridlines 0, 50, 100% (y=222 to y=72, height=150) */}
                {[0, 50, 100].map((pct) => {
                  const y = 222 - (pct / 100) * 150;
                  return (
                    <g key={pct}>
                      <line x1="42" y1={y} x2="250" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={pct === 0 ? undefined : '3 3'} />
                      <text x="36" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                        {pct}%
                      </text>
                    </g>
                  );
                })}

                {/* Bar 1: 16/17 = 94.1% -> h = 141.2 */}
                <rect x="58" y={222 - 141.2} width="44" height="141.2" rx="3" fill="rgba(229,184,105,0.24)" stroke="#E5B869" strokeWidth="1.2" />
                <text x="80" y={222 - 141.2 - 7} textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                  94.1%
                </text>
                <text x="80" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  16/17
                </text>
                <text x="80" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  Mean &gt; 0
                </text>

                {/* Bar 2: 14/17 = 82.4% -> h = 123.6 */}
                <rect x="126" y={222 - 123.6} width="44" height="123.6" rx="3" fill="rgba(156,192,249,0.2)" stroke="#9CC0F9" strokeWidth="1.2" />
                <text x="148" y={222 - 123.6 - 7} textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                  82.4%
                </text>
                <text x="148" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  14/17
                </text>
                <text x="148" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  All 4 Scales
                </text>

                {/* Bar 3: 1/17 = 5.9% -> h = 8.9 */}
                <rect x="194" y={222 - 8.9} width="44" height="8.9" rx="2" fill="rgba(217,138,124,0.24)" stroke="#D98A7C" strokeWidth="1.2" />
                <text x="216" y={222 - 8.9 - 7} textAnchor="middle" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                  5.9%
                </text>
                <text x="216" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  1/17
                </text>
                <text x="216" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  Non-Transfer
                </text>
              </g>

              {/* Panel B */}
              <g transform="translate(306, 16)">
                <rect x="0" y="0" width="268" height="264" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="25" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.05em">
                  B · EFFECT-SIZE CORRELATION (r)
                </text>
                <text x="16" y="42" fill="#8A94A6" fontSize="11">
                  Small ΔBPB vs. mean larger-scale ΔBPB
                </text>

                {[0, 0.5, 1.0].map((val) => {
                  const y = 222 - val * 150;
                  return (
                    <g key={val}>
                      <line x1="44" y1={y} x2="250" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={val === 0 ? undefined : '3 3'} />
                      <text x="38" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* r = 0.93 -> h = 139.5 */}
                <rect x="74" y={222 - 139.5} width="54" height="139.5" rx="3" fill="rgba(229,184,105,0.24)" stroke="#E5B869" strokeWidth="1.2" />
                <text x="101" y={222 - 139.5 - 7} textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                  r = 0.93
                </text>
                <text x="101" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  All Steps
                </text>
                <text x="101" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  (n = 17)
                </text>

                {/* r = 0.78 -> h = 117.0 */}
                <rect x="164" y={222 - 117.0} width="54" height="117.0" rx="3" fill="rgba(156,192,249,0.2)" stroke="#9CC0F9" strokeWidth="1.2" />
                <text x="191" y={222 - 117.0 - 7} textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                  r = 0.78
                </text>
                <text x="191" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  Excl. β₂
                </text>
                <text x="191" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  (n = 13)
                </text>

                {/* Delta Callout */}
                <line x1="132" y1={222 - 139.5} x2="158" y2={222 - 117.0} stroke="rgba(255,255,255,0.28)" strokeDasharray="2 2" />
                <text x="148" y="65" textAnchor="middle" fill="#A2ACBD" fontFamily="var(--font-mono)" fontSize="9.5">
                  Δr = −0.15 from 4 AdamW β₂ steps
                </text>
              </g>

              {/* Panel C */}
              <g transform="translate(594, 16)">
                <rect x="0" y="0" width="268" height="264" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="25" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.05em">
                  C · 200M REJECTED AUDIT (n = 30)
                </text>
                <text x="16" y="42" fill="#8A94A6" fontSize="11">
                  Sampled rejections re-tested at 200M
                </text>

                {[0, 50, 100].map((pct) => {
                  const y = 222 - (pct / 100) * 150;
                  return (
                    <g key={pct}>
                      <line x1="42" y1={y} x2="250" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={pct === 0 ? undefined : '3 3'} />
                      <text x="36" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                        {pct}%
                      </text>
                    </g>
                  );
                })}

                {/* 28/30 = 93.3% -> h = 140.0 */}
                <rect x="74" y={222 - 140} width="54" height="140" rx="3" fill="rgba(148,163,184,0.18)" stroke="#94A3B8" strokeWidth="1.2" />
                <text x="101" y={222 - 140 - 7} textAnchor="middle" fill="#CBD5E1" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                  93.3%
                </text>
                <text x="101" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  28/30
                </text>
                <text x="101" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  &lt; 0.01 BPB
                </text>

                {/* 2/30 = 6.7% -> h = 10.0 */}
                <rect x="164" y={222 - 10} width="54" height="10" rx="2" fill="rgba(217,138,124,0.26)" stroke="#D98A7C" strokeWidth="1.2" />
                <text x="191" y={222 - 10 - 7} textAnchor="middle" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                  6.7%
                </text>
                <text x="191" y="238" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.5">
                  2/30
                </text>
                <text x="191" y="251" textAnchor="middle" fill="#8A94A6" fontSize="9.5">
                  ≥ 0.01 BPB
                </text>
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2</span>
            Empirical cross-scale transfer diagnostics. <strong>(A)</strong> Directional precision across accepted transitions (<code>16/17</code> mean gain, <code>14/17</code> unanimous across all four larger configurations). <strong>(B)</strong> Pearson correlation between small-model and mean larger-model gains before (<code>r = 0.93</code>) and after (<code>r = 0.78</code>) removing four AdamW <code>β₂</code> decay modifications. <strong>(C)</strong> Recall audit of <code>30</code> rejected candidates at nominal <code>200M</code>, identifying <code>2/30</code> capacity-emergent false negatives.
          </figcaption>
        </figure>

        <h3>1. Directional Transfer Across Model Scales</h3>
        <ul>
          <li>
            Across the four model families, recursive screening accepts <strong>17 modifications</strong> spanning architectural and
            optimizer changes.
          </li>
          <li>
            <strong>16 of 17 (94.1%)</strong> accepted modifications improve over their immediate predecessor{' '}
            <strong>on average</strong> across the four larger configurations.
          </li>
          <li>
            <strong>14 of 17 (82.4%)</strong> improve over their predecessor <strong>at all four larger configurations simultaneously</strong>,
            demonstrating consistent monotonic transfer across scale steps.
          </li>
        </ul>

        <h3>2. Effect-Size Correlation &amp; Optimizer Decomposition</h3>
        <p>
          Small-scale improvement magnitudes strongly predict mean larger-scale gains across accepted steps:
        </p>
        <div className="formula">
          r(ΔBPB<sub>small</sub>, ΔBPB<sub>large-mean</sub>) = 0.93 &nbsp;&nbsp;|&nbsp;&nbsp; r<sub>excl. β₂</sub> = 0.78
        </div>
        <ul>
          <li>
            <strong>Overall correlation:</strong> Pearson <strong>r = 0.93</strong> between small-model validation BPB gains and mean
            larger-model validation BPB gains.
          </li>
          <li>
            <strong>Controlling for AdamW β₂:</strong> Because short-horizon pretraining is sensitive to second-moment accumulation,
            re-computing correlation after excluding <strong>four modifications to AdamW&apos;s second-moment decay (β₂)</strong> yields{' '}
            <strong>r = 0.78</strong>, confirming that substantial cross-scale predictability persists for genuine architectural and
            non-β₂ optimization refinements.
          </li>
        </ul>

        <h3>3. Extended-Horizon Retention (10× Token Budget at 50M)</h3>
        <p>
          To test whether improvements discovered under short 1.05M-token screening vanish over longer training horizons, the final
          accumulated recipe for each of the four model families is trained at the <strong>nominal 50M configuration</strong> with a{' '}
          <strong>tenfold (10×) increase in training tokens</strong>:
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 198"
              role="img"
              aria-label="Range plot showing 0.057 to 0.140 BPB retained improvement across all four language-model families at nominal 50M after a 10x token increase"
            >
              {/* Scale x = 80 (0.00 BPB) to x = 820 (0.16 BPB) => width = 740 => 4625 px per BPB */}
              <text x="80" y="26" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                NOMINAL 50M EXTENDED-HORIZON RETENTION (10× TRAINING TOKENS VS. β₂ = 0.999 BASELINES)
              </text>

              {[0.0, 0.02, 0.04, 0.06, 0.08, 0.10, 0.12, 0.14, 0.16].map((v) => {
                const x = 80 + (v / 0.16) * 740;
                return (
                  <g key={v}>
                    <line x1={x} y1="48" x2={x} y2="146" stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                    <text x={x} y="164" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.5">
                      +{v.toFixed(2)}
                    </text>
                  </g>
                );
              })}
              <text x="450" y="185" textAnchor="middle" fill="#8A94A6" fontSize="11">
                Validation BPB Improvement Over Respective Family β₂ = 0.999 Baseline (Higher = Better)
              </text>

              {/* Single-step gate at 0.010 -> x = 80 + 46.25 = 126.25 */}
              <line x1="126.25" y1="44" x2="126.25" y2="148" stroke="#9CC0F9" strokeWidth="1.4" strokeDasharray="4 3" />
              <text x="133" y="61" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10">
                Single-step gate (+0.010 BPB)
              </text>

              {/* Retained Range Band: 0.057 (x = 343.6) to 0.140 (x = 727.5) */}
              <rect x="343.6" y="84" width="383.9" height="32" rx="6" fill="rgba(229,184,105,0.16)" stroke="#E5B869" strokeWidth="1.5" />
              <line x1="343.6" y1="100" x2="727.5" y2="100" stroke="#E5B869" strokeWidth="2.5" />

              {/* Endpoints */}
              <circle cx="343.6" cy="100" r="6" fill="#E5B869" />
              <circle cx="727.5" cy="100" r="6" fill="#E5B869" />

              <text x="343.6" y="75" textAnchor="middle" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                Min Family: +0.057 BPB (5.7× gate)
              </text>
              <text x="727.5" y="75" textAnchor="middle" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                Max Family: +0.140 BPB (14.0× gate)
              </text>
              <text x="535.5" y="134" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10">
                All 4 / 4 Final Accumulated Family Recipes Retain Positive Gains @ 10× Tokens
              </text>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 3</span>
            Retained validation BPB improvements across all four model families when training each family&apos;s final accumulated recipe at nominal <code>50M</code> parameters under a tenfold (<code>10×</code>) increase in training tokens relative to <code>β₂ = 0.999</code> baselines.
          </figcaption>
        </figure>

        <h3>4. False Negatives in Small-Scale Screening (200M Audit)</h3>
        <p>
          A natural concern with cheap proxy screening is discarding modifications whose benefits only emerge at higher capacity.
          Auditing <strong>30 sampled rejected modifications</strong> at the <strong>nominal 200M configuration</strong> reveals that{' '}
          <strong>2 of 30 (6.7%)</strong> rejected candidates satisfy the original <strong>≥ 0.01 BPB</strong> acceptance threshold at
          nominal 200M despite falling short at the smallest screening scale.
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 2 · Summary of Quantitative Experiments &amp; Cross-Scale Outcomes</div>
          <table>
            <thead>
              <tr>
                <th>Evaluation Dimension</th>
                <th>Sample / Cohort</th>
                <th>Verification Regime</th>
                <th className="paper-num">Measured Result</th>
                <th>Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {EMPIRICAL_SUMMARY.map((row) => (
                <tr key={row.experiment}>
                  <td><strong>{row.experiment}</strong></td>
                  <td><code>{row.cohort}</code></td>
                  <td>{row.regime}</td>
                  <td className={`paper-num ${row.best ? 'paper-best' : ''}`}>{row.result}</td>
                  <td>{row.finding}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="paper-section">
        <h2>Limitations &amp; Scope Constraints</h2>
        <p>
          While the results provide positive preliminary evidence for cross-scale transfer of recursive search in early pretraining,
          generalization is bounded by several explicit methodological constraints:
        </p>
        <ul>
          <li>
            <strong>Single-seed candidate selection:</strong> Screening candidates with a single random seed introduces selection
            variance and potential winner&apos;s-curse bias near the 0.01 BPB boundary.
          </li>
          <li>
            <strong>Validation reuse:</strong> Repeatedly querying the same validation split along sequential recursive search
            chains creates risk of adaptive overfitting across many search iterations.
          </li>
          <li>
            <strong>Early-pretraining token horizons:</strong> Evaluations at 1.05M screening tokens (and 10× horizon checks at 50M)
            probe the early pretraining regime; dynamics in full compute-optimal multi-billion-token runs may shift relative rankings.
          </li>
          <li>
            <strong>Scale-emergent blind spots:</strong> As the 2/30 false-negative rate at 200M illustrates, capacity-dependent
            innovations can be prematurely pruned by aggressive small-scale gates.
          </li>
        </ul>
      </section>
    </>
  );
};

export default CrossScaleArchitectureSearch;
