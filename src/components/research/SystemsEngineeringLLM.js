import React from 'react';

const CUSTOMIZATION_MATRIX = [
  {
    method: 'Low-Rank Adaptation (LoRA)',
    access: 'Open-Weight',
    footprint: '~0.01% params (175B → 17.5M)',
    latency: 'Zero (merged into W₀)',
    strength: 'Cuts training from weeks to hours; hot-swappable domain adapters',
    constraint: 'Requires weight access; narrower adaptation than full fine-tuning',
    ref: 'microsoft/LoRA',
    highlight: true,
  },
  {
    method: 'Quantized LoRA (QLoRA, 4-bit)',
    access: 'Open-Weight',
    footprint: 'Up to 75% memory reduction',
    latency: 'Minimal (dequant overhead)',
    strength: 'Enables fine-tuning multi-billion-parameter LLMs on consumer GPUs',
    constraint: 'Potential 4-bit quantization artifacts on precision-critical tasks',
    ref: 'QA-LoRA / PEFT',
    highlight: true,
  },
  {
    method: 'Bottleneck Adapter Layers',
    access: 'Open-Weight',
    footprint: '< 1.0% of base parameters',
    latency: 'Low sequential pass',
    strength: 'Modular down/ReLU/up-projection + LayerNorm between frozen blocks',
    constraint: 'Adds small inference depth unless fused',
    ref: 'LLM-Adapters',
    highlight: false,
  },
  {
    method: 'Soft Prompt / Prefix Tuning',
    access: 'Embedding / Grad',
    footprint: '< 0.01% (continuous vectors)',
    latency: 'Prefix token context cost',
    strength: 'Automated continuous input optimization with frozen backbone',
    constraint: 'Less human-interpretable than discrete text instructions',
    ref: 'google-research/prompt-tuning',
    highlight: false,
  },
  {
    method: 'Hard Prompt Engineering',
    access: 'Proprietary API OK',
    footprint: '0% (frozen weights)',
    latency: 'Prompt token length only',
    strength: 'Immediate zero-training deployment on GPT-4, Claude 3, Gemini',
    constraint: 'Expert-dependent; cannot reshape internal representations',
    ref: 'Few-Shot / CoT',
    highlight: false,
  },
  {
    method: 'Bayesian Optimization (BO)',
    access: 'API or Open-Weight',
    footprint: 'Surrogate GP / acquisition loop',
    latency: 'Offline search only',
    strength: 'Sample-efficient hyperparameter & combinatorial prompt search',
    constraint: 'Surrogate scaling cost in high-dimensional spaces; local optima',
    ref: 'tennisonliu/LLAMBO',
    highlight: false,
  },
  {
    method: 'Direct Preference Opt. (DPO)',
    access: 'Open-Weight',
    footprint: 'Policy weights / LoRA head',
    latency: 'Zero inference overhead',
    strength: 'Aligns human preferences via binary cross-entropy without reward model',
    constraint: 'Sensitive to SFT baseline quality and near-tie preference pairs',
    ref: 'phymhan/llm-dpo',
    highlight: true,
  },
  {
    method: 'RLHF (SFT + RM + PPO)',
    access: 'Open-Weight',
    footprint: 'Policy + Reward + Ref models',
    latency: 'Zero post-training overhead',
    strength: 'Strong safety, instruction-following & complex value alignment',
    constraint: 'High human annotation cost, reward-hacking risk, PPO instability',
    ref: 'CarperAI/trlx',
    highlight: false,
  },
  {
    method: 'Retrieval-Augmented Gen. (RAG)',
    access: 'Proprietary API OK',
    footprint: '0% LLM params + Vector DB',
    latency: 'Embed + Retrieve + Rerank',
    strength: 'Live enterprise knowledge grounding; reduces hallucinations',
    constraint: 'Retriever/reranker infra complexity; bounded by corpus curation',
    ref: 'rag-from-scratch',
    highlight: true,
  },
];

const STRATEGY_COMPARISON = [
  {
    dimension: 'Model Weight Custody & Privacy',
    proprietary: 'External vendor API; data governed by DPA',
    openCustom: 'Self-hosted weights (LLaMA 3, Qwen, Mistral) inside VPC',
    inHouse: 'Full sovereign custody of pretraining corpus & architecture',
  },
  {
    dimension: 'Compute & Memory Baseline',
    proprietary: 'Zero GPU infra (pay-per-token)',
    openCustom: '20 GB RAM (7B baseline) to 40+ GB workstation / GPU nodes',
    inHouse: 'Distributed HPC GPU clusters, high-throughput storage fabrics',
  },
  {
    dimension: 'Customization Depth',
    proprietary: 'Hard prompts, RAG, BO prompt search',
    openCustom: 'LoRA, QLoRA, Adapters, Soft Prompts, DPO, RLHF + RAG',
    inHouse: 'Custom tokenizer, attention topology, pretraining mix & RLHF',
  },
  {
    dimension: 'Time-to-Production',
    proprietary: 'Days to weeks',
    openCustom: 'Hours to weeks (PEFT shortens multi-week FT to hours)',
    inHouse: 'Months (6-stage Concept → Pretrain → Safety → Ops pipeline)',
  },
  {
    dimension: 'Post-Adoption Governance',
    proprietary: 'Output guardrails, token/latency telemetry',
    openCustom: 'Fiddler quality scoring, adapter versioning, NIST/GDPR/HIPAA audits',
    inHouse: 'Full EmergentEval regression checks, periodic continual retraining',
  },
];

const SystemsEngineeringLLM = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline systems engineering benchmarks">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">175B → 17.5M</span>
          <span className="paper-kpi-label">Trainable parameter reduction (0.01%) on GPT-3 scale via Low-Rank Adaptation</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">Up to 75%</span>
          <span className="paper-kpi-label">Training memory savings achieved by 4-bit QLoRA over full fine-tuning</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">&lt; 1.0% Params</span>
          <span className="paper-kpi-label">Trainable bottleneck overhead for modular inter-layer Adapter tuning</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">5 Lifecycle Stages</span>
          <span className="paper-kpi-label">Structured systems engineering pipeline from Needs Analysis to Post-Adoption Ops</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Core Summary &amp; Motivation</h2>
        <p>
          Enterprise adoption of Large Language Models (such as GPT-4, Claude 3, and LLaMA 3) frequently fails when organizations treat
          models as isolated API calls rather than interconnected socio-technical systems. Drawing on formal systems engineering
          methodology, this report establishes an end-to-end lifecycle covering <strong>requirements traceability, architecture trade-off analysis,
          parameter-efficient customization, retrieval integration, and post-deployment safety governance</strong>.
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 278"
              role="img"
              aria-label="Five-stage Enterprise LLM Systems Engineering Lifecycle with telemetry and compliance feedback loop"
            >
              <defs>
                <marker id="seArrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E5B869" />
                </marker>
                <marker id="seArrowIce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#9CC0F9" />
                </marker>
              </defs>

              <text x="20" y="26" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                SYSTEMS ENGINEERING LIFECYCLE FOR ENTERPRISE LLM PIPELINES (FIGS. 1–4 SYNTHESIS)
              </text>

              {[
                { x: 18, num: '01', title: 'Needs Analysis', l1: 'Cross-dept use cases', l2: 'Infra & data audit', l3: 'Stakeholder constraints', accent: '#E5B869' },
                { x: 190, num: '02', title: 'Concept Exploration', l1: 'API vs. Open-Weight', l2: 'GPT-4 / Claude / LLaMA 3', l3: 'Customization fit', accent: '#9CC0F9' },
                { x: 362, num: '03', title: 'System Definition', l1: 'Accuracy, latency, cost', l2: 'Interpretability KPIs', l3: 'Compute trade-off spec', accent: '#9CC0F9' },
                { x: 534, num: '04', title: 'Dev & Adaptation', l1: 'PEFT / LoRA / QLoRA', l2: 'DPO, RLHF, BO & RAG', l3: 'Or 6-stage In-House build', accent: '#E5B869' },
                { x: 706, num: '05', title: 'Post-Adoption Ops', l1: 'Quantization & sharding', l2: 'Fiddler & EmergentEval', l3: 'NIST / GDPR / HIPAA', accent: '#E5B869' },
              ].map((s, idx) => (
                <g key={s.num}>
                  <rect x={s.x} y="48" width="156" height="132" rx="8" fill="rgba(16,20,30,0.92)" stroke={s.accent === '#E5B869' ? 'rgba(229,184,105,0.34)' : 'rgba(156,192,249,0.28)'} />
                  <text x={s.x + 14} y="70" fill={s.accent} fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                    STAGE {s.num}
                  </text>
                  <text x={s.x + 14} y="90" fill="#F4F6FA" fontSize="12.5" fontWeight="500">
                    {s.title}
                  </text>
                  <line x1={s.x + 14} y1="100" x2={s.x + 142} y2="100" stroke="rgba(255,255,255,0.07)" />
                  <text x={s.x + 14} y="119" fill="#A2ACBD" fontSize="10.3">{s.l1}</text>
                  <text x={s.x + 14} y="138" fill="#A2ACBD" fontSize="10.3">{s.l2}</text>
                  <text x={s.x + 14} y="157" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.5">{s.l3}</text>

                  {idx < 4 && (
                    <line x1={s.x + 156} y1="114" x2={s.x + 188} y2="114" stroke="#E5B869" strokeWidth="1.4" markerEnd="url(#seArrowGold)" />
                  )}
                </g>
              ))}

              {/* Closed-Loop Feedback Bus */}
              <path
                d="M 784 180 L 784 236 L 96 236 L 96 183"
                fill="none"
                stroke="#9CC0F9"
                strokeWidth="1.4"
                strokeDasharray="4 3"
                markerEnd="url(#seArrowIce)"
              />
              <rect x="218" y="221" width="444" height="28" rx="14" fill="rgba(9,12,18,0.96)" stroke="rgba(156,192,249,0.3)" />
              <text x="440" y="239" textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10">
                Continuous Drift Telemetry · Bias Audits · Retraining &amp; Requirement Traceability Loop
              </text>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1 (Paper Figs. 1–4)</span>
            Unified five-stage systems engineering architecture integrating upfront stakeholder requirements (Stage 01), model/license trade-offs (Stages 02–03), parameter-efficient or in-house development (Stage 04), and continuous post-deployment monitoring and security auditing (Stage 05).
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Customization Efficiency &amp; Adaptation Trade-Offs</h2>
        <p>
          A central engineering trade-off in Stage 04 is adapting foundation models under strict compute, memory, and weight-access constraints.
          Methods such as <strong>LoRA</strong> decompose weight updates into low-rank matrices (cutting GPT-3&apos;s 175B parameters down to 17.5M trainable parameters with zero added inference latency once merged), while <strong>QLoRA</strong> pairs 4-bit quantization with low-rank adapters to cut training memory by up to 75%.
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 262"
              role="img"
              aria-label="Two-panel chart comparing trainable parameter share on a log scale and relative GPU training memory footprint across LLM customization methods"
            >
              {/* Panel A: Log10 Trainable Parameter Share */}
              <g transform="translate(18, 16)">
                <rect x="0" y="0" width="414" height="230" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="24" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  A · TRAINABLE PARAMETER SHARE (LOG₁₀ SCALE, GPT-3 175B REF.)
                </text>

                {[
                  { label: 'Full Fine-Tuning', sub: '100% (175B params)', w: 230, color: '#94A3B8', fill: 'rgba(148,163,184,0.22)' },
                  { label: 'Adapter Layers', sub: '< 1.0% (< 1.75B)', w: 125, color: '#9CC0F9', fill: 'rgba(156,192,249,0.24)' },
                  { label: 'LoRA (Rank Decomp.)', sub: '0.01% (17.5M params)', w: 58, color: '#E5B869', fill: 'rgba(229,184,105,0.32)' },
                  { label: 'Soft Prompt Tuning', sub: '< 0.01% (input embeddings)', w: 38, color: '#E5B869', fill: 'rgba(229,184,105,0.24)' },
                  { label: 'RAG / Hard Prompts', sub: '0% (frozen LLM weights)', w: 6, color: '#9CC0F9', fill: 'rgba(156,192,249,0.35)' },
                ].map((b, i) => {
                  const y = 46 + i * 35;
                  return (
                    <g key={b.label}>
                      <text x="142" y={y + 13} textAnchor="end" fill="#E6EAF2" fontSize="10.5">
                        {b.label}
                      </text>
                      <rect x="150" y={y + 2} width={b.w} height="15" rx="3" fill={b.fill} stroke={b.color} strokeWidth="1" />
                      <text x={156 + b.w} y={y + 13} fill={b.color} fontFamily="var(--font-mono)" fontSize="9.3">
                        {b.sub}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Panel B: Relative Training Memory & Hardware Tiers */}
              <g transform="translate(448, 16)">
                <rect x="0" y="0" width="414" height="230" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="24" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  B · RELATIVE TRAINING MEMORY &amp; INFRASTRUCTURE FOOTPRINT
                </text>

                {[
                  { label: 'Full Fine-Tuning', val: '100% Baseline', w: 220, note: 'Multi-node HPC cluster', color: '#94A3B8', fill: 'rgba(148,163,184,0.22)' },
                  { label: 'LoRA / Adapter (FP16)', val: '~35–45% Est.', w: 92, note: 'No optimizer state on W₀', color: '#9CC0F9', fill: 'rgba(156,192,249,0.24)' },
                  { label: 'QLoRA (4-bit NF4)', val: '25% (−75% Mem)', w: 55, note: 'Consumer / single-GPU viable', color: '#E5B869', fill: 'rgba(229,184,105,0.34)' },
                ].map((b, i) => {
                  const y = 50 + i * 40;
                  return (
                    <g key={b.label}>
                      <text x="136" y={y + 13} textAnchor="end" fill="#E6EAF2" fontSize="10.5">
                        {b.label}
                      </text>
                      <rect x="144" y={y + 1} width={b.w} height="16" rx="3" fill={b.fill} stroke={b.color} strokeWidth="1" />
                      <text x={150 + b.w} y={y + 13} fill={b.color} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                        {b.val}
                      </text>
                      <text x="144" y={y + 29} fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">
                        {b.note}
                      </text>
                    </g>
                  );
                })}

                <line x1="16" y1="176" x2="398" y2="176" stroke="rgba(255,255,255,0.07)" />
                <text x="16" y="196" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.8">
                  Reported Self-Hosting Memory Baselines (Section 6.1):
                </text>
                <text x="16" y="213" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9.3">
                  LLaMA-2 7B: ~20 GB RAM · Larger Enterprise Models: 40+ GB RAM + Xeon / Blackwell GPU
                </text>
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2</span>
            Resource scaling across enterprise LLM adaptation regimes reported in Sections 4.2–4.5 and 6.1: <strong>(A)</strong> trainable parameter compression from <code>175B</code> full fine-tuning down to <code>17.5M</code> (LoRA, <code>0.01%</code>) and frozen-backbone RAG, and <strong>(B)</strong> up to <code>75%</code> memory reduction via 4-bit QLoRA alongside self-hosted hardware memory floors.
          </figcaption>
        </figure>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 · Comparative Systems Matrix of Enterprise LLM Customization, Optimization &amp; Alignment Methods</div>
          <table>
            <thead>
              <tr>
                <th>Technique</th>
                <th>Access Tier</th>
                <th>Trainable Footprint</th>
                <th>Inference Latency</th>
                <th>Primary Engineering Strength</th>
                <th>Key Operational Constraint</th>
              </tr>
            </thead>
            <tbody>
              {CUSTOMIZATION_MATRIX.map((m) => (
                <tr key={m.method}>
                  <td>
                    <strong>{m.method}</strong>
                    <div className="paper-muted-val" style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)' }}>{m.ref}</div>
                  </td>
                  <td>
                    <span className={`paper-pill ${m.access.includes('API') ? 'paper-pill-ice' : 'paper-pill-gold'}`}>
                      {m.access}
                    </span>
                  </td>
                  <td className={m.highlight ? 'paper-best' : ''}>{m.footprint}</td>
                  <td>{m.latency}</td>
                  <td>{m.strength}</td>
                  <td>{m.constraint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="paper-section">
        <h2>Build vs. Customize Trade-Offs &amp; Post-Adoption Governance</h2>
        <p>
          Organizations must weigh rapid customization of existing foundation models against a full six-stage in-house development
          program (Concept Development → Architecture Planning → HPC &amp; Data Pipelines → Pretraining &amp; Safety Alignment → Scalable Deployment → Continual Maintenance), paired with post-adoption monitoring and cybersecurity controls:
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 2 · Architectural Trade-Off Matrix: Proprietary APIs vs. Open-Weight PEFT vs. In-House Foundation Models</div>
          <table>
            <thead>
              <tr>
                <th>Systems Dimension</th>
                <th>Proprietary API + RAG</th>
                <th>Open-Weight + PEFT / DPO</th>
                <th>Ground-Up In-House LLM</th>
              </tr>
            </thead>
            <tbody>
              {STRATEGY_COMPARISON.map((row) => (
                <tr key={row.dimension}>
                  <td><strong>{row.dimension}</strong></td>
                  <td>{row.proprietary}</td>
                  <td>{row.openCustom}</td>
                  <td>{row.inHouse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Post-Adoption Monitoring &amp; Defense-in-Depth</h3>
        <ul>
          <li>
            <strong>Emergent Behavior &amp; Quality Auditing:</strong> Real-time observability over latency, token throughput, and context-dependent quality scores using frameworks such as the <strong>Fiddler LLM Enrichments Framework</strong> and regression-based anomaly tracking via <strong>EmergentEval</strong>.
          </li>
          <li>
            <strong>Scaling &amp; Throughput Optimization:</strong> Model quantization, database sharding, distributed inference, and load balancing to sustain SLA latency under growing user concurrency.
          </li>
          <li>
            <strong>Regulatory &amp; Security Posture:</strong> PII/bias sanitization in training corpora, encrypted API gateways with role-based access control (RBAC), penetration testing, and alignment with the <strong>NIST Cybersecurity Framework, GDPR, and HIPAA</strong>.
          </li>
        </ul>
      </section>
    </>
  );
};

export default SystemsEngineeringLLM;
