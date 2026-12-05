import React from 'react';

// Exact quantitative progression from Table 1 of Singh et al. (2023, arXiv:2310.08608)
const TRAINING_STEPS = [
  { step: 10000, ssim: 0.1032, genLoss: 5.87, discLoss: 1.15, deltaSsim: 'Baseline' },
  { step: 20000, ssim: 0.1077, genLoss: 5.02, discLoss: 1.05, deltaSsim: '+4.4%' },
  { step: 30000, ssim: 0.1793, genLoss: 4.61, discLoss: 1.03, deltaSsim: '+73.7%' },
  { step: 40000, ssim: 0.2146, genLoss: 4.24, discLoss: 1.04, deltaSsim: '+107.9%' },
  { step: 50000, ssim: 0.2589, genLoss: 3.94, discLoss: 1.05, deltaSsim: '+150.9%' },
  { step: 60000, ssim: 0.3183, genLoss: 3.78, discLoss: 1.06, deltaSsim: '+208.4%' },
  { step: 70000, ssim: 0.3623, genLoss: 3.47, discLoss: 1.05, deltaSsim: '+251.1%' },
];

const BrainVoxGen = () => {
  const pub = process.env.PUBLIC_URL || '';

  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline BrainVoxGen neuroimaging synthesis metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">0.1032 → 0.3623</span>
          <span className="paper-kpi-label">3.51× SSIM structural similarity increase across 70,000 3D training steps</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">5.87 → 3.47</span>
          <span className="paper-kpi-label">40.9% reduction in total 3D Generator adversarial + L1 reconstruction loss</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">128 × 128 × 8</span>
          <span className="paper-kpi-label">Co-registered 3D voxel sub-volumes (288 samples from 23 RESECT glioma cases)</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">3D Pix2Pix GAN</span>
          <span className="paper-kpi-label">Skip-connected volumetric U-Net generator paired with 3D CNN discriminator</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Summary &amp; Clinical Motivation</h2>
        <p>
          Intraoperative brain ultrasound (US) offers low-cost, real-time, non-invasive neuroimaging without ferromagnetic implant risks,
          but suffers from severe acoustic speckle noise and low soft-tissue contrast compared to preoperative MRI.{' '}
          <strong>BrainVoxGen</strong> establishes an exploratory benchmark for <strong>3D volumetric Ultrasound-to-MRI translation</strong>{' '}
          using a multi-channel 3D Pix2Pix conditional GAN trained on paired glioma neuroimaging from the open-source{' '}
          <strong>NIRD / RESECT</strong> clinical database (23 patients).
        </p>
      </section>

      <section className="paper-section">
        <h2>Dataset Co-Registration &amp; Volumetric Preprocessing</h2>
        <p>
          Supervised voxel-to-voxel translation requires exact spatial correspondence between intraoperative 3D ultrasound and preoperative
          3D MRI. Using tumor registration landmarks, volumes undergo axial rotation into a shared coordinate frame followed by tight bounding-box
          cropping across all three spatial axes so every voxel pair encodes matching anatomical tissue:
        </p>

        <figure className="paper-figure">
          <div className="paper-scan-grid-2">
            <div className="paper-scan-card">
              <div className="paper-scan-header">
                <span>Paper Fig. 2 · Before Co-Registration</span>
                <span className="paper-scan-sub">US · MRI · Overlay</span>
              </div>
              <img
                src={`${pub}/research/figures/brainvoxgen-before-reg.png`}
                alt="NIRD 3D brain ultrasound, preoperative MRI, and superimposed volume slices before spatial alignment and cropping"
                className="paper-scan-img"
              />
            </div>
            <div className="paper-scan-card">
              <div className="paper-scan-header">
                <span>Paper Fig. 3 · After Axial Alignment &amp; Cropping</span>
                <span className="paper-scan-sub">1-to-1 Voxel Match</span>
              </div>
              <img
                src={`${pub}/research/figures/brainvoxgen-after-reg.png`}
                alt="NIRD 3D brain ultrasound, preoperative MRI, and superimposed volume slices after tumor-landmark axial alignment and bounding-box cropping"
                className="paper-scan-img"
              />
            </div>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1 (Paper Figs. 2 &amp; 3)</span>
            NIRD/RESECT three-dimensional glioma neuroimaging across axial, sagittal, and coronal planes (left to right within each panel: Ultrasound, MRI, and Superimposed US–MRI) before and after landmark-guided rotational alignment and volumetric cropping to <code>128 × 128 × 8</code> voxel blocks.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>3D Volumetric Pix2Pix GAN Architecture</h2>
        <p>
          The generator is a <strong>3D U-Net encoder–decoder</strong> mapping <code>128 × 128 × 8</code> ultrasound volumes through six
          down-sampling 3D convolutional blocks (<code>32 → 64 → 128 → 256 → 512 → 512</code> channels down to <code>2 × 2</code> spatial bottleneck)
          and symmetric skip-connected 3D transposed-convolution decoder stages (concatenating up to <code>768</code> and <code>640</code> feature channels)
          to synthesize <code>128 × 128 × 8</code> MRI volumes. A 3D CNN discriminator classifies volumes as real or synthetic under combined adversarial + L1 voxel loss:
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 248"
              role="img"
              aria-label="Schematic of the BrainVoxGen 3D U-Net Generator with skip connections and 3D CNN Discriminator"
            >
              <defs>
                <marker id="bvgArrGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E5B869" />
                </marker>
                <marker id="bvgArrIce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#9CC0F9" />
                </marker>
              </defs>

              <text x="20" y="22" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.05em">
                BRAINVOXGEN 3D U-NET GENERATOR &amp; VOLUMETRIC DISCRIMINATOR (PAPER FIG. 4)
              </text>

              {/* Input Volume */}
              <rect x="18" y="54" width="96" height="68" rx="6" fill="rgba(16,20,30,0.94)" stroke="rgba(255,255,255,0.18)" />
              <text x="66" y="79" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="500">3D Ultrasound</text>
              <text x="66" y="96" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.5">128×128×8</text>
              <text x="66" y="111" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.5">Input Voxel</text>

              <line x1="114" y1="88" x2="136" y2="88" stroke="#E5B869" strokeWidth="1.3" markerEnd="url(#bvgArrGold)" />

              {/* Encoder Blocks */}
              {[
                { x: 140, h: 74, label: '64²', ch: '32c' },
                { x: 184, h: 62, label: '32²', ch: '64c' },
                { x: 228, h: 50, label: '16²', ch: '128c' },
                { x: 272, h: 40, label: '8²', ch: '256c' },
              ].map((b) => (
                <g key={b.x}>
                  <rect x={b.x} y={88 - b.h / 2} width="36" height={b.h} rx="4" fill="rgba(229,184,105,0.16)" stroke="#E5B869" strokeWidth="1" />
                  <text x={b.x + 18} y="86" textAnchor="middle" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="8.8">{b.label}</text>
                  <text x={b.x + 18} y="98" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="8.2">{b.ch}</text>
                </g>
              ))}

              {/* Bottleneck */}
              <rect x="318" y="70" width="56" height="36" rx="4" fill="rgba(229,184,105,0.3)" stroke="#E5B869" strokeWidth="1.3" />
              <text x="346" y="86" textAnchor="middle" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="8.8" fontWeight="600">4² → 2²</text>
              <text x="346" y="98" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="8.2">512c</text>

              {/* Decoder Blocks */}
              {[
                { x: 384, h: 40, label: '8²', ch: '768c' },
                { x: 428, h: 50, label: '16²', ch: '640c' },
                { x: 472, h: 62, label: '32²', ch: '320c' },
                { x: 516, h: 74, label: '64²', ch: '160c' },
              ].map((b) => (
                <g key={b.x}>
                  <rect x={b.x} y={88 - b.h / 2} width="36" height={b.h} rx="4" fill="rgba(156,192,249,0.18)" stroke="#9CC0F9" strokeWidth="1" />
                  <text x={b.x + 18} y="86" textAnchor="middle" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="8.8">{b.label}</text>
                  <text x={b.x + 18} y="98" textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="8.2">{b.ch}</text>
                </g>
              ))}

              {/* Skip connection arc */}
              <path d="M 158 50 Q 346 22 534 50" fill="none" stroke="rgba(255,255,255,0.24)" strokeDasharray="3 3" />
              <text x="346" y="42" textAnchor="middle" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="8.8">
                3D Skip Connections (Concatenate Encoder + Decoder Channels)
              </text>

              <line x1="552" y1="88" x2="576" y2="88" stroke="#9CC0F9" strokeWidth="1.3" markerEnd="url(#bvgArrIce)" />

              {/* Synthesized MRI */}
              <rect x="580" y="54" width="108" height="68" rx="6" fill="rgba(16,20,30,0.94)" stroke="rgba(156,192,249,0.4)" />
              <text x="634" y="79" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="500">Synth. 3D MRI</text>
              <text x="634" y="96" textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9.5">128×128×8</text>
              <text x="634" y="111" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.5">L1 + GAN Loss</text>

              <line x1="688" y1="88" x2="714" y2="88" stroke="#9CC0F9" strokeWidth="1.3" markerEnd="url(#bvgArrIce)" />

              {/* 3D Discriminator */}
              <rect x="718" y="46" width="144" height="84" rx="7" fill="rgba(16,20,30,0.95)" stroke="rgba(217,138,124,0.38)" />
              <text x="790" y="68" textAnchor="middle" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">3D DISCRIMINATOR</text>
              <text x="790" y="86" textAnchor="middle" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">Conv3D: 16→64→128→512</text>
              <text x="790" y="103" textAnchor="middle" fill="#A2ACBD" fontSize="9.8">Pooling + Dense Head</text>
              <text x="790" y="119" textAnchor="middle" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9">P(Real vs. Generated)</text>

              {/* Objective Footer */}
              <rect x="18" y="156" width="844" height="72" rx="7" fill="rgba(255,255,255,0.016)" stroke="rgba(255,255,255,0.07)" />
              <text x="36" y="180" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="10.2">
                Composite Volumetric Objective:  min_G max_D  ℒ_cGAN(G, D) + λ_L1 · 𝔼[‖V_MRI − G(V_US)‖₁]
              </text>
              <text x="36" y="201" fill="#8A94A6" fontSize="10.5">
                Trained for 70,000 steps across 288 extrapolated 128×128×8 sub-volumes (derived from 18 core registered glioma blocks).
              </text>
              <text x="36" y="218" fill="#667082" fontFamily="var(--font-mono)" fontSize="9.3">
                Adversarial loss enforces soft-tissue texture realism; L1 voxel loss anchors anatomical boundary alignment.
              </text>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2 (Paper Fig. 4)</span>
            Volumetric 3D Pix2Pix architecture showing the 3D U-Net generator channel hierarchy and 3D CNN discriminator.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Quantitative Convergence &amp; Qualitative Synthesis Benchmark</h2>
        <p>
          Over 70,000 training iterations, <strong>Structural Similarity Index (SSIM)</strong> climbs monotonically by <strong>3.51×</strong>
          (from <code>0.1032</code> at 10k steps to <code>0.3623</code> at 70k steps) as total Generator loss decays exponentially from{' '}
          <code>5.87</code> to <code>3.47</code> and Discriminator loss stabilizes near <code>1.05</code> after 40,000 steps:
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 264"
              role="img"
              aria-label="Two-panel line chart showing SSIM rising from 0.1032 to 0.3623 and Generator/Discriminator loss convergence from 10,000 to 70,000 steps"
            >
              {/* Panel A: SSIM Curve */}
              <g transform="translate(18, 16)">
                <rect x="0" y="0" width="414" height="232" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  A · STRUCTURAL SIMILARITY INDEX (SSIM ↑) · TABLE 1
                </text>
                <text x="16" y="39" fill="#8A94A6" fontSize="10.5">
                  Steady structural fidelity gain from 0.1032 (10k) to 0.3623 (70k)
                </text>

                {[0.0, 0.1, 0.2, 0.3, 0.4].map((v) => {
                  const y = 194 - (v / 0.4) * 136;
                  return (
                    <g key={v}>
                      <line x1="48" y1={y} x2="392" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                      <text x="42" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                <polyline
                  fill="none"
                  stroke="#E5B869"
                  strokeWidth="2.3"
                  points={TRAINING_STEPS.map((d, i) => `${62 + i * 53},${(194 - (d.ssim / 0.4) * 136).toFixed(1)}`).join(' ')}
                />

                {TRAINING_STEPS.map((d, i) => {
                  const x = 62 + i * 53;
                  const y = 194 - (d.ssim / 0.4) * 136;
                  return (
                    <g key={d.step}>
                      <circle cx={x} cy={y} r="4" fill="#E5B869" />
                      <text x={x} y={y - 8} textAnchor="middle" fill="#F4F6FA" fontFamily="var(--font-mono)" fontSize="8.8">
                        {d.ssim.toFixed(3)}
                      </text>
                      <text x={x} y="212" textAnchor="middle" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9">
                        {d.step / 1000}k
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Panel B: Generator & Discriminator Loss */}
              <g transform="translate(448, 16)">
                <rect x="0" y="0" width="414" height="232" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.04em">
                  B · GENERATOR &amp; DISCRIMINATOR LOSS (↓) · FIGS. 5–8
                </text>

                <g transform="translate(16, 31)">
                  <line x1="0" y1="5" x2="16" y2="5" stroke="#9CC0F9" strokeWidth="2.2" />
                  <text x="22" y="8.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">Generator Total Loss</text>
                  <line x1="162" y1="5" x2="178" y2="5" stroke="#D98A7C" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="184" y="8.5" fill="#E6EAF2" fontFamily="var(--font-mono)" fontSize="9.2">Discriminator Loss</text>
                </g>

                {[0, 2, 4, 6].map((v) => {
                  const y = 194 - (v / 6.5) * 136;
                  return (
                    <g key={v}>
                      <line x1="44" y1={y} x2="392" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray={v === 0 ? undefined : '3 3'} />
                      <text x="38" y={y + 3.5} textAnchor="end" fill="#667082" fontFamily="var(--font-mono)" fontSize="9">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                <polyline
                  fill="none"
                  stroke="#9CC0F9"
                  strokeWidth="2.2"
                  points={TRAINING_STEPS.map((d, i) => `${62 + i * 53},${(194 - (d.genLoss / 6.5) * 136).toFixed(1)}`).join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="#D98A7C"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  points={TRAINING_STEPS.map((d, i) => `${62 + i * 53},${(194 - (d.discLoss / 6.5) * 136).toFixed(1)}`).join(' ')}
                />

                {TRAINING_STEPS.map((d, i) => {
                  const x = 62 + i * 53;
                  const yG = 194 - (d.genLoss / 6.5) * 136;
                  const yD = 194 - (d.discLoss / 6.5) * 136;
                  return (
                    <g key={d.step}>
                      <circle cx={x} cy={yG} r="3.6" fill="#9CC0F9" />
                      <circle cx={x} cy={yD} r="3.2" fill="#D98A7C" />
                      {(i === 0 || i === 3 || i === 6) && (
                        <text x={x} y={yG - 8} textAnchor="middle" fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="8.8">
                          {d.genLoss.toFixed(2)}
                        </text>
                      )}
                      <text x={x} y="212" textAnchor="middle" fill="#8A94A6" fontFamily="var(--font-mono)" fontSize="9">
                        {d.step / 1000}k
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 3 (Paper Figs. 5–8 &amp; Table 1)</span>
            Quantitative training trajectory across 70,000 steps: <strong>(A)</strong> monotonic increase in volumetric SSIM from <code>0.1032</code> to <code>0.3623</code>, and <strong>(B)</strong> exponential Generator loss decay (<code>5.87 → 3.47</code>) alongside Discriminator equilibrium near <code>1.05</code> past 40k iterations.
          </figcaption>
        </figure>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 (Paper Table 1) · Volumetric Synthesis Performance Across Training Iterations</div>
          <table>
            <thead>
              <tr>
                <th>Training Steps</th>
                <th className="paper-num">SSIM Score ↑</th>
                <th className="paper-num">Relative SSIM Gain</th>
                <th className="paper-num">Generator Loss ↓</th>
                <th className="paper-num">Discriminator Loss</th>
              </tr>
            </thead>
            <tbody>
              {TRAINING_STEPS.map((r, idx) => {
                const isFinal = idx === TRAINING_STEPS.length - 1;
                return (
                  <tr key={r.step}>
                    <td><code>{r.step.toLocaleString()}</code></td>
                    <td className={`paper-num ${isFinal ? 'paper-best' : ''}`}>{r.ssim.toFixed(4)}</td>
                    <td className={`paper-num ${isFinal ? 'paper-best' : ''}`}>{r.deltaSsim}</td>
                    <td className={`paper-num ${isFinal ? 'paper-best' : ''}`}>{r.genLoss.toFixed(2)}</td>
                    <td className="paper-num">{r.discLoss.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <figure className="paper-figure">
          <div className="paper-scan-grid-3">
            <div className="paper-scan-card">
              <div className="paper-scan-header">
                <span>1 · Input Ultrasound</span>
                <span className="paper-scan-sub">Speckle B-Mode Slice</span>
              </div>
              <img
                src={`${pub}/research/figures/brainvoxgen-input-us.png`}
                alt="Input 3D intraoperative brain ultrasound slice with acoustic speckle"
                className="paper-scan-img"
              />
            </div>
            <div className="paper-scan-card">
              <div className="paper-scan-header">
                <span>2 · Ground-Truth MRI</span>
                <span className="paper-scan-sub">Target Pre-Op Slice</span>
              </div>
              <img
                src={`${pub}/research/figures/brainvoxgen-gt-mri.png`}
                alt="Co-registered ground-truth preoperative brain MRI slice"
                className="paper-scan-img"
              />
            </div>
            <div className="paper-scan-card">
              <div className="paper-scan-header">
                <span>3 · Synthesized MRI</span>
                <span className="paper-scan-sub">BrainVoxGen @ 70k</span>
              </div>
              <img
                src={`${pub}/research/figures/brainvoxgen-pred-mri.png`}
                alt="BrainVoxGen synthesized brain MRI slice output at 70,000 steps"
                className="paper-scan-img"
              />
            </div>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 4 (Paper Fig. 9)</span>
            Qualitative comparison of input ultrasound, target ground-truth MRI, and BrainVoxGen synthesized MRI output. While speckle noise is suppressed and coarse sulcal/vascular boundaries emerge, fine anatomical alignment remains constrained by training on 18 unique core volumes, motivating larger multi-center datasets and 3D Vision Transformer backbones.
          </figcaption>
        </figure>
      </section>
    </>
  );
};

export default BrainVoxGen;
