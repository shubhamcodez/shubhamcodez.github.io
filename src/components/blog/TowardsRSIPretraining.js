const TowardsRSIPretraining = {
  id: 29,
  title: "Towards RSI at pretraining stage...",
  date: "2026-12-04",
  doi: "10.20944/preprints202612.0079.v1",
  preprintUrl: "https://www.preprints.org/manuscript/202612.0079",
  citation: 'Shubham Singh (2026). "Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining." Preprints.org. DOI: 10.20944/preprints202612.0079.v1',
  description: "Can cheap, short pretraining runs at tiny model scales discover recursive architecture and optimizer improvements that actually transfer to larger models? Breaking down the experiments, figures, tables, and failure modes from our new preprint.",
  content: `
    <h2>Towards RSI at pretraining stage...</h2>
    <p><em>Published on December 4, 2026 · Companion essay to <a href="https://www.preprints.org/manuscript/202612.0079" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Preprints.org:202612.0079</a> (<a href="https://doi.org/10.20944/preprints202612.0079.v1" target="_blank" rel="noopener noreferrer" class="inline-accent-link">DOI: 10.20944/preprints202612.0079.v1</a>)</em></p>

    <div class="blog-kpi-grid" role="region" aria-label="Headline empirical findings">
      <div class="blog-kpi-card">
        <span class="blog-kpi-val"><span class="kpi-accent">16 / 17</span> · 94.1%</span>
        <span class="blog-kpi-label">Accepted steps improve on average across 4 larger scales (14/17 at all 4)</span>
      </div>
      <div class="blog-kpi-card">
        <span class="blog-kpi-val"><span class="kpi-accent">0.93</span> → 0.78</span>
        <span class="blog-kpi-label">Small-to-large ΔBPB Pearson r (all steps vs. excluding 4 AdamW β₂ steps)</span>
      </div>
      <div class="blog-kpi-card">
        <span class="blog-kpi-val"><span class="kpi-accent">+0.057</span>–0.140</span>
        <span class="blog-kpi-label">BPB improvement retained across all 4 families at 50M after 10× tokens</span>
      </div>
      <div class="blog-kpi-card">
        <span class="blog-kpi-val"><span class="kpi-accent">2 / 30</span> · 6.7%</span>
        <span class="blog-kpi-label">Sampled rejected candidates clearing ≥ 0.01 BPB when audited at 200M</span>
      </div>
    </div>

    <p>Most of the practical progress toward <strong>Recursive Self-Improvement (RSI)</strong> right now lives in post-training and inference: reinforcement learning against verifiable environments, synthetic curriculum generation, and test-time search. That makes sense, because once a base model already exists, evaluating a rollout or grading a proof is cheap enough to close a tight feedback loop.</p>

    <p>Pushing that same closed loop down into <strong>pretraining itself</strong>, where an automated search loop iteratively proposes, tests, and compounds changes to a model's architecture and optimization recipe, runs immediately into a wall of arithmetic. You cannot run hundreds of multi-billion-token frontier pretraining jobs just to find out whether a proposed layer tweak or optimizer modification helps.</p>

    <p>For pretraining-stage RSI to work in practice, you have to bet on a proxy: <strong>short, cheap pretraining runs at small model sizes</strong>. And not just for isolated one-off ablations against a frozen baseline, but <em>recursively</em>, where accepted mutation 1 becomes the new baseline for mutation 2, mutation 2 becomes the baseline for mutation 3, and the resulting stack of changes still holds up when you scale up model parameters and training tokens.</p>

    <p>Does that bet actually hold, or does recursive small-scale search simply overfit to tiny-model quirks and short-horizon warmup dynamics? That is the core empirical question investigated in <a href="https://www.preprints.org/manuscript/202612.0079" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining</a>.</p>

    <figure class="blog-figure" role="group" aria-labelledby="fig1-title">
      <div class="blog-figure-head">
        <span class="blog-figure-title" id="fig1-title">Recursive screening and cross-scale verification protocol</span>
        <span class="blog-figure-meta">4 model families · 1.05M tokens / candidate</span>
      </div>
      <div class="blog-figure-body">
        <svg class="blog-svg" viewBox="0 0 760 268" role="img" aria-label="Schematic of recursive small-scale screening loop feeding cross-scale, 10x token horizon, and 200M false-negative audits">
          <defs>
            <marker id="arr-muted" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.2 L 7 4 L 0 6.8 z" fill="#687385" />
            </marker>
            <marker id="arr-gold" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.2 L 7 4 L 0 6.8 z" fill="#E5B869" />
            </marker>
          </defs>

          <!-- Node 1: Predecessor Recipe -->
          <rect x="14" y="34" width="154" height="84" rx="6" fill="rgba(255,255,255,0.022)" stroke="rgba(255,255,255,0.11)" stroke-width="1" />
          <text x="28" y="54" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">01 · STATE R(t−1)</text>
          <text x="28" y="75" fill="#F4F6FA" font-family="Space Grotesk, Inter, sans-serif" font-size="13" font-weight="500">Predecessor recipe</text>
          <text x="28" y="94" fill="#A2ACBD" font-family="Inter, sans-serif" font-size="11">Starts at β₂ = 0.999</text>
          <text x="28" y="109" fill="#667082" font-family="Inter, sans-serif" font-size="10.5">Updated on each accept</text>

          <!-- Connector Node 1 -> Node 2 -->
          <line x1="168" y1="76" x2="198" y2="76" stroke="#687385" stroke-width="1.15" marker-end="url(#arr-muted)" />

          <!-- Node 2: Small-Scale Screening Gate -->
          <rect x="202" y="24" width="198" height="104" rx="6" fill="rgba(255,255,255,0.028)" stroke="rgba(229,184,105,0.34)" stroke-width="1" />
          <text x="216" y="44" fill="#E5B869" font-family="JetBrains Mono, monospace" font-size="10">02 · PROXY GATE (1.05M TOK)</text>
          <text x="216" y="65" fill="#F4F6FA" font-family="Space Grotesk, Inter, sans-serif" font-size="13" font-weight="500">Smallest family config</text>
          <text x="216" y="84" fill="#A2ACBD" font-family="Inter, sans-serif" font-size="11">Apply candidate m(t) to R(t−1)</text>
          <text x="216" y="101" fill="#A2ACBD" font-family="Inter, sans-serif" font-size="11">Measure validation BPB</text>
          <text x="216" y="118" fill="#E5B869" font-family="JetBrains Mono, monospace" font-size="10.5">Accept iff ΔBPB ≥ 0.01</text>

          <!-- Recursive feedback loop: Node 2 bottom-left -> Node 1 bottom -->
          <path d="M 262 128 L 262 162 L 91 162 L 91 122" fill="none" stroke="#E5B869" stroke-width="1.15" marker-end="url(#arr-gold)" />
          <rect x="108" y="151" width="138" height="20" rx="4" fill="#0B0D13" stroke="rgba(229,184,105,0.28)" stroke-width="1" />
          <text x="177" y="164.5" text-anchor="middle" fill="#E5B869" font-family="JetBrains Mono, monospace" font-size="9.8">Commit R(t) · n = 17</text>

          <!-- Accept promotion manifold: Node 2 right -> Node 3A & Node 3B -->
          <path d="M 400 62 L 428 62 L 428 48 L 452 48" fill="none" stroke="#E5B869" stroke-width="1.15" marker-end="url(#arr-gold)" />
          <path d="M 428 62 L 428 136 L 452 136" fill="none" stroke="#687385" stroke-width="1.15" marker-end="url(#arr-muted)" />

          <!-- Reject audit path: Node 2 bottom-right -> Node 3C -->
          <path d="M 338 128 L 338 222 L 452 222" fill="none" stroke="#687385" stroke-width="1.1" stroke-dasharray="3.5 3" marker-end="url(#arr-muted)" />
          <text x="346" y="214" fill="#667082" font-family="JetBrains Mono, monospace" font-size="9.8">Rejected (&lt; 0.01 BPB)</text>

          <!-- Node 3A: Scale Verification Ladder -->
          <rect x="456" y="12" width="290" height="74" rx="6" fill="rgba(255,255,255,0.022)" stroke="rgba(255,255,255,0.11)" stroke-width="1" />
          <text x="470" y="31" fill="#667082" font-family="JetBrains Mono, monospace" font-size="9.8">03A · CROSS-SCALE LADDER (4 LARGER CONFIGS)</text>
          <text x="470" y="51" fill="#F4F6FA" font-family="Inter, sans-serif" font-size="12" font-weight="500">16/17 (94.1%) mean gain · 14/17 (82.4%) all 4</text>
          <text x="470" y="70" fill="#A2ACBD" font-family="Inter, sans-serif" font-size="11">Pearson r = 0.93 overall · r = 0.78 excl. 4 β₂ steps</text>

          <!-- Node 3B: Extended Token Horizon -->
          <rect x="456" y="99" width="290" height="74" rx="6" fill="rgba(255,255,255,0.022)" stroke="rgba(255,255,255,0.11)" stroke-width="1" />
          <text x="470" y="118" fill="#667082" font-family="JetBrains Mono, monospace" font-size="9.8">03B · HORIZON CHECK (NOMINAL 50M · 10× TOKENS)</text>
          <text x="470" y="138" fill="#F4F6FA" font-family="Inter, sans-serif" font-size="12" font-weight="500">All 4/4 final recipes retain +0.057–0.140 BPB</text>
          <text x="470" y="157" fill="#A2ACBD" font-family="Inter, sans-serif" font-size="11">Measured against respective β₂ = 0.999 baselines</text>

          <!-- Node 3C: False-Negative Recall Audit -->
          <rect x="456" y="186" width="290" height="70" rx="6" fill="rgba(255,255,255,0.018)" stroke="rgba(255,255,255,0.09)" stroke-width="1" />
          <text x="470" y="205" fill="#667082" font-family="JetBrains Mono, monospace" font-size="9.8">03C · RECALL AUDIT (30 REJECTIONS @ 200M)</text>
          <text x="470" y="225" fill="#F4F6FA" font-family="Inter, sans-serif" font-size="12" font-weight="500">2/30 (6.7%) meet ΔBPB ≥ 0.01 at nominal 200M</text>
          <text x="470" y="243" fill="#A2ACBD" font-family="Inter, sans-serif" font-size="11">28/30 (93.3%) confirmed below threshold at scale</text>
        </svg>
      </div>
      <figcaption class="blog-figcaption">
        <strong>Figure 1.</strong> Sequential candidate screening at the smallest model configuration updates the active predecessor recipe recursively whenever validation BPB improves by at least <code>0.01</code>. Accepted steps and a sample of rejected proposals are then audited across model scale, token horizon, and capacity recall.
      </figcaption>
    </figure>

    <h3>1. Experimental Design: Recursive Screening + Scale Verification</h3>
    <p>A common failure mode in neural architecture search studies is tuning a single backbone at one tiny scale and declaring victory when validation loss nudges downward within seed noise. To test whether sequential small-scale search discovers genuinely transferable improvements, the study enforces strict controls across model families, token budgets, and scale steps.</p>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 1 · Controlled experimental protocol and screening parameters</div>
      <table>
        <thead>
          <tr>
            <th>Design Axis</th>
            <th>Specification</th>
            <th>Why It Matters</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Model Diversity</strong></td>
            <td>4 distinct language-model families</td>
            <td>Tests whether transfer holds across different backbones rather than a single lucky architecture</td>
          </tr>
          <tr>
            <td><strong>Modification Space</strong></td>
            <td>Architectural &amp; optimization changes</td>
            <td>Captures realistic pretraining recipe search (both structural layers and optimizer dynamics)</td>
          </tr>
          <tr>
            <td><strong>Screening Budget</strong></td>
            <td>Fixed <code>1.05M</code> tokens per candidate</td>
            <td>Forces every candidate at the smallest config to compete under identical token compute</td>
          </tr>
          <tr>
            <td><strong>Validation Metric</strong></td>
            <td>Bits per byte (<code>BPB</code>, lower is better)</td>
            <td>Tokenizer-agnostic compression metric expressed in clean information-theoretic units</td>
          </tr>
          <tr>
            <td><strong>Recursive Gate</strong></td>
            <td><code>ΔBPB ≥ 0.01</code> over predecessor</td>
            <td>Sequential compounding: each accepted change immediately updates the active baseline recipe</td>
          </tr>
          <tr>
            <td><strong>Scale Ladder</strong></td>
            <td>4 larger configurations per family</td>
            <td>Measures step-by-step directional and magnitude transfer as parameter count increases</td>
          </tr>
          <tr>
            <td><strong>Horizon Audit</strong></td>
            <td>Nominal <code>50M</code> config at <code>10×</code> tokens</td>
            <td>Tests whether accumulated recipes survive tenfold longer training vs. <code>β₂ = 0.999</code> baselines</td>
          </tr>
          <tr>
            <td><strong>Recall Audit</strong></td>
            <td>30 rejected candidates at nominal <code>200M</code></td>
            <td>Quantifies false negatives: capacity-dependent ideas prematurely killed by tiny-scale screening</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>Formally, at step <code>t</code> within a given model family, candidate modification <code>m<sub>t</sub></code> is applied directly atop the currently accepted predecessor recipe <code>R<sub>t−1</sub></code> and trained for 1.05 million tokens at the smallest scale configuration:</p>

    <div class="formula">
      ΔBPB<sub>small</sub>(m<sub>t</sub>) = BPB(R<sub>t−1</sub>) − BPB(R<sub>t−1</sub> ⊕ m<sub>t</sub>) ≥ 0.01
    </div>

    <p>In code form, the end-to-end screening and multi-scale audit protocol operates as a sequential state machine per model family:</p>

    <pre><code># Recursive Screening + Cross-Scale Audit Protocol (per model family)
recipe = baseline_recipe(adamw_beta2=0.999)
accepted_chain, rejected_pool = [], []

for mutation in candidate_modifications:
    candidate = apply_modification(recipe, mutation)
    delta_bpb_small = eval_bpb(recipe, scale="smallest", tokens=1_050_000) - \\
                      eval_bpb(candidate, scale="smallest", tokens=1_050_000)

    if delta_bpb_small >= 0.01:
        # Commit recursively: accepted candidate becomes the new predecessor
        large_gains = [
            eval_bpb(recipe, scale=s, tokens=1_050_000) -
            eval_bpb(candidate, scale=s, tokens=1_050_000)
            for s in ["large_1", "large_2", "large_3", "large_4"]
        ]
        accepted_chain.append((mutation, delta_bpb_small, large_gains))
        recipe = candidate
    else:
        rejected_pool.append((recipe, candidate, mutation))

# Horizon durability check (10x training tokens at nominal 50M)
horizon_gain_50m = eval_bpb(baseline_50m, tokens=10 * B) - eval_bpb(recipe_50m, tokens=10 * B)</code></pre>

    <h3>2. Empirical Results: What Transfers, What Inflates Correlation, and What Gets Missed</h3>

    <figure class="blog-figure" role="group" aria-labelledby="fig2-title">
      <div class="blog-figure-head">
        <span class="blog-figure-title" id="fig2-title">Cross-scale directional transfer, optimizer decomposition, and 200M recall</span>
        <span class="blog-figure-meta">Singh (2026) · 10.20944/preprints202612.0079.v1</span>
      </div>
      <div class="blog-figure-body">
        <div class="metric-chart-group">
          <div class="metric-group-header">
            <span class="metric-group-title">A · Directional transfer of accepted steps across 4 larger configs (n = 17)</span>
            <span class="metric-group-scale">0% — 100%</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Mean gain &gt; 0 across larger scales</span>
            <div class="metric-track"><div class="metric-fill metric-fill-gold" style="width: 94.12%;"></div></div>
            <span class="metric-val">16/17 · 94.1%</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Simultaneous gain at all 4 larger scales</span>
            <div class="metric-track"><div class="metric-fill metric-fill-silver" style="width: 82.35%;"></div></div>
            <span class="metric-val">14/17 · 82.4%</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Failed mean transfer across larger scales</span>
            <div class="metric-track"><div class="metric-fill metric-fill-slate" style="width: 5.88%;"></div></div>
            <span class="metric-val metric-val-muted">1/17 · 5.9%</span>
          </div>
        </div>

        <div class="metric-chart-group">
          <div class="metric-group-header">
            <span class="metric-group-title">B · Effect-size correlation between small-scale and mean large-scale ΔBPB</span>
            <span class="metric-group-scale">Pearson r (0.00 — 1.00)</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">All accepted modifications (n = 17)</span>
            <div class="metric-track"><div class="metric-fill metric-fill-gold" style="width: 93%;"></div></div>
            <span class="metric-val">r = 0.93</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Excluding 4 AdamW β₂ decay steps (n = 13)</span>
            <div class="metric-track">
              <div class="metric-fill metric-fill-silver" style="width: 78%;"></div>
              <div class="metric-ref-tick" style="left: 93%;" title="r = 0.93 including AdamW β₂ steps"></div>
            </div>
            <span class="metric-val">r = 0.78</span>
          </div>
          <div class="metric-delta-note">Tick mark at <code>0.93</code> shows the <code>−0.15</code> shift after removing short-horizon AdamW <code>β₂</code> second-moment decay steps.</div>
        </div>

        <div class="metric-chart-group">
          <div class="metric-group-header">
            <span class="metric-group-title">C · False-negative audit of rejected candidates at nominal 200M (n = 30 sampled)</span>
            <span class="metric-group-scale">0% — 100%</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Confirmed &lt; 0.01 BPB at nominal 200M</span>
            <div class="metric-track"><div class="metric-fill metric-fill-slate" style="width: 93.33%;"></div></div>
            <span class="metric-val metric-val-muted">28/30 · 93.3%</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Cleared ≥ 0.01 BPB gate at nominal 200M</span>
            <div class="metric-track"><div class="metric-fill metric-fill-gold" style="width: 6.67%;"></div></div>
            <span class="metric-val">2/30 · 6.7%</span>
          </div>
        </div>
      </div>
      <figcaption class="blog-figcaption">
        <strong>Figure 2.</strong> Empirical summary across the three cross-scale audits: directional precision among accepted recursive steps (top), Pearson correlation before and after removing four AdamW <code>β₂</code> modifications (middle), and false-negative screening rate among sampled rejections re-tested at nominal <code>200M</code> (bottom).
      </figcaption>
    </figure>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 2 · Summary of quantitative experiments and measured outcomes</div>
      <table>
        <thead>
          <tr>
            <th>Evaluation Dimension</th>
            <th>Cohort / Sample</th>
            <th>Scale &amp; Horizon Regime</th>
            <th>Measured Result</th>
            <th>Takeaway</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Mean Cross-Scale Transfer</strong></td>
            <td><code>n = 17</code> accepted</td>
            <td>4 larger configs / family (1.05M tok)</td>
            <td><strong>16 / 17 (94.1%)</strong></td>
            <td>Almost all accepted steps improve average larger-scale validation BPB</td>
          </tr>
          <tr>
            <td><strong>Unanimous 4-Scale Transfer</strong></td>
            <td><code>n = 17</code> accepted</td>
            <td>All 4 larger configs simultaneously</td>
            <td><strong>14 / 17 (82.4%)</strong></td>
            <td>Gains hold monotonically across every tested capacity step in over four-fifths of cases</td>
          </tr>
          <tr>
            <td><strong>Effect-Size Correlation (All)</strong></td>
            <td><code>n = 17</code> accepted</td>
            <td>Small ΔBPB vs. mean large ΔBPB</td>
            <td><strong>Pearson r = 0.93</strong></td>
            <td>Gain magnitudes at tiny scale strongly rank gain magnitudes at larger scales</td>
          </tr>
          <tr>
            <td><strong>Correlation Excl. AdamW β₂</strong></td>
            <td><code>n = 13</code> non-β₂</td>
            <td>Removing 4 AdamW β₂ decay steps</td>
            <td><strong>Pearson r = 0.78</strong></td>
            <td>Substantial structural &amp; non-β₂ transfer remains after stripping short-horizon β₂ leverage</td>
          </tr>
          <tr>
            <td><strong>10× Token Horizon Retention</strong></td>
            <td><code>4 / 4</code> final recipes</td>
            <td>Nominal <code>50M</code>, 10× training tokens</td>
            <td><strong>+0.057 to +0.140 BPB</strong></td>
            <td>Every family's final recipe beats its <code>β₂ = 0.999</code> baseline by 5.7×–14× the step gate</td>
          </tr>
          <tr>
            <td><strong>Rejected-Candidate Recall</strong></td>
            <td><code>n = 30</code> rejected</td>
            <td>Re-tested at nominal <code>200M</code></td>
            <td><strong>2 / 30 (6.7%) ≥ 0.01 BPB</strong></td>
            <td>Quantifies false-negative pruning of modifications whose benefits emerge at larger scale</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4>2.1 Directional Transfer Along Sequential Chains (16/17 and 14/17)</h4>
    <p>Across the four model families, recursive screening accepted <strong>17 modifications</strong>. When each accepted transition was re-evaluated across the four larger configurations within its family, <strong>16 of 17 (94.1%)</strong> improved over their immediate predecessor on average, and <strong>14 of 17 (82.4%)</strong> improved at all four larger configurations simultaneously.</p>

    <p>In sequential search, that distinction is critical: unlike parallel one-shot ablations, an accepted false positive stays inside the recipe and shifts the starting point for every subsequent candidate. Having <code>14/17</code> steps improve uniformly across all four larger configurations keeps recursive chains from accumulating scale-fragile baggage.</p>

    <h4>2.2 Untangling Effect-Size Correlation (r = 0.93 → 0.78) &amp; The AdamW β<sub>2</sub> Confounder</h4>
    <p>Whenever an empirical correlation in machine learning lands at <code>r = 0.93</code>, your first instinct should be to look for a shared lever stretching the axes. In short-horizon pretraining (<code>1.05M</code> tokens, relatively few optimizer steps), standard <strong>AdamW second-moment decay (β<sub>2</sub> = 0.999)</strong> averages squared gradients over roughly a thousand steps, which is sluggish relative to a short screening run. Lowering or tuning <code>β₂</code> produces large, clean improvements across both small and large models at short token budgets.</p>

    <div class="formula">
      r<sub>all (n=17)</sub> = 0.93 &nbsp;&nbsp;→&nbsp;&nbsp; r<sub>excluding 4 AdamW β₂ modifications (n=13)</sub> = 0.78
    </div>

    <p>Removing the <strong>four modifications to AdamW's second-moment decay</strong> lowers the Pearson correlation from <strong>0.93 to 0.78</strong>. That decomposition is arguably the single most practically useful diagnostic in the paper: it confirms that short-horizon optimizer timescale tuning contributes part of the headline correlation, while demonstrating that architectural and non-<code>β₂</code> optimization improvements still transfer with a solid <code>r = 0.78</code> across model scale.</p>

    <h4>2.3 Screening Precision vs. Recall: Combining the Accepted &amp; Rejected Audits</h4>
    <p>By pairing the 17 accepted steps with the 30 sampled rejected candidates re-tested at nominal <code>200M</code>, we can view small-scale screening as a binary classifier for larger-scale utility:</p>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 3 · Small-scale proxy gate vs. larger-scale verification matrix</div>
      <table>
        <thead>
          <tr>
            <th>Small-Scale Gate Decision (1.05M Tokens)</th>
            <th>Sample Audited</th>
            <th>Positive Transfer at Larger Scale</th>
            <th>Non-Transfer / Below Threshold</th>
            <th>Diagnostic Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Accepted</strong> (<code>ΔBPB_small ≥ 0.01</code>)</td>
            <td><code>n = 17</code></td>
            <td><strong>16 / 17</strong> (mean &gt; 0 across 4 scales)<br/><strong>14 / 17</strong> (&gt; 0 at all 4 scales)</td>
            <td><strong>1 / 17</strong> (failed mean transfer)</td>
            <td><strong>94.1%</strong> mean precision<br/><strong>82.4%</strong> strict 4-scale precision</td>
          </tr>
          <tr>
            <td><strong>Rejected</strong> (<code>ΔBPB_small &lt; 0.01</code>)</td>
            <td><code>n = 30</code> (sampled)</td>
            <td><strong>2 / 30</strong> met <code>ΔBPB ≥ 0.01</code> at nominal <code>200M</code></td>
            <td><strong>28 / 30</strong> remained <code>&lt; 0.01 BPB</code> at nominal <code>200M</code></td>
            <td><strong>93.3%</strong> true-rejection rate<br/><strong>6.7%</strong> false-negative miss rate</td>
          </tr>
        </tbody>
      </table>
    </div>

    <blockquote>
      Small-scale screening behaves like a high-precision filter rather than an omniscient oracle: 94.1% of what passes transfers on average, while roughly 6.7% of rejected candidates harbor capacity-dependent gains that only switch on at larger scale.
    </blockquote>

    <h3>3. Horizon Durability (10× Tokens at 50M) &amp; Multi-Fidelity RSI Architecture</h3>
    <p>Even if a recipe transfers across parameter counts at <code>1.05M</code> tokens, a natural worry is selecting "warmup sprinters": modifications that descend steep initial gradients rapidly and then plateau once training continues. To stress-test token horizon durability, the final accumulated recipe from each of the four model families was trained at the <strong>nominal 50M configuration</strong> under a <strong>tenfold (10×) increase in training tokens</strong>.</p>

    <p>Across <strong>all four model families</strong>, the final recipes retained substantial validation improvements of <strong>0.057 to 0.140 BPB</strong> over their respective <strong>β<sub>2</sub> = 0.999 baselines</strong>, roughly <code>5.7×</code> to <code>14×</code> larger than the single-step <code>0.01 BPB</code> screening threshold.</p>

    <figure class="blog-figure" role="group" aria-labelledby="fig3-title">
      <div class="blog-figure-head">
        <span class="blog-figure-title" id="fig3-title">Retained BPB gain after 10× token expansion (50M) and multi-fidelity funnel</span>
        <span class="blog-figure-meta">All 4/4 model families vs. β₂ = 0.999 baseline</span>
      </div>
      <div class="blog-figure-body">
        <svg class="blog-svg" viewBox="0 0 740 132" role="img" aria-label="Interval chart showing retained validation BPB gains of +0.057 to +0.140 across all four final family recipes at nominal 50M after a 10x increase in training tokens, compared to the +0.010 single-step screening threshold">
          <!-- Subtle vertical gridlines from 0.00 to 0.16 BPB (x = 40 to 700, 41.25px per 0.01 BPB) -->
          <line x1="40"  y1="20" x2="40"  y2="92" stroke="rgba(255,255,255,0.14)" stroke-width="1" />
          <line x1="122.5" y1="20" x2="122.5" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="205" y1="20" x2="205" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="287.5" y1="20" x2="287.5" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="370" y1="20" x2="370" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="452.5" y1="20" x2="452.5" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="535" y1="20" x2="535" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="617.5" y1="20" x2="617.5" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
          <line x1="700" y1="20" x2="700" y2="92" stroke="rgba(255,255,255,0.05)" stroke-width="1" />

          <!-- Horizontal axis hairline -->
          <line x1="40" y1="92" x2="700" y2="92" stroke="rgba(255,255,255,0.12)" stroke-width="1" />

          <!-- Tick labels -->
          <text x="40"    y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">0.00</text>
          <text x="122.5" y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.02</text>
          <text x="205"   y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.04</text>
          <text x="287.5" y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.06</text>
          <text x="370"   y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.08</text>
          <text x="452.5" y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.10</text>
          <text x="535"   y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.12</text>
          <text x="617.5" y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.14</text>
          <text x="700"   y="110" text-anchor="middle" fill="#667082" font-family="JetBrains Mono, monospace" font-size="10">+0.16</text>
          <text x="370"   y="128" text-anchor="middle" fill="#667082" font-family="Inter, sans-serif" font-size="10.5">Validation BPB improvement over β₂ = 0.999 baseline at nominal 50M (10× training tokens)</text>

          <!-- +0.010 single-step screening threshold reference (x = 40 + 41.25 = 81.25) -->
          <line x1="81.25" y1="16" x2="81.25" y2="92" stroke="#C8D0DC" stroke-width="1.15" stroke-dasharray="3 3" />
          <text x="87" y="28" fill="#A2ACBD" font-family="JetBrains Mono, monospace" font-size="9.8">1-step gate (+0.010)</text>

          <!-- Retained range across 4/4 families: +0.057 (x = 275.1) to +0.140 (x = 617.5) -->
          <rect x="275.1" y="43" width="342.4" height="24" rx="3" fill="rgba(229,184,105,0.13)" stroke="rgba(229,184,105,0.32)" stroke-width="1" />
          <line x1="275.1" y1="55" x2="617.5" y2="55" stroke="#E5B869" stroke-width="2.5" />
          <circle cx="275.1" cy="55" r="4.5" fill="#E5B869" />
          <circle cx="617.5" cy="55" r="4.5" fill="#E5B869" />

          <text x="275.1" y="36" text-anchor="middle" fill="#F4F6FA" font-family="JetBrains Mono, monospace" font-size="10.2">+0.057 BPB</text>
          <text x="617.5" y="36" text-anchor="middle" fill="#F4F6FA" font-family="JetBrains Mono, monospace" font-size="10.2">+0.140 BPB</text>
          <text x="446.3" y="81" text-anchor="middle" fill="#E5B869" font-family="Inter, sans-serif" font-size="10.8" font-weight="500">Span across all 4/4 final family recipes (5.7× to 14.0× screening gate)</text>
        </svg>

        <div class="rsi-funnel-strip" aria-label="Four-tier multi-fidelity pretraining RSI funnel">
          <div class="rsi-funnel-step">
            <span class="rsi-funnel-num">STAGE 01 · 1.05M TOK</span>
            <span class="rsi-funnel-name">Micro-proxy triage</span>
            <span class="rsi-funnel-desc">Prune weak mutations rapidly against step-matched β₂ baselines.</span>
          </div>
          <div class="rsi-funnel-step">
            <span class="rsi-funnel-num">STAGE 02 · K-SEED</span>
            <span class="rsi-funnel-name">Holdout promotion</span>
            <span class="rsi-funnel-desc">Confirm borderline gains across seeds on rotated validation shards.</span>
          </div>
          <div class="rsi-funnel-step">
            <span class="rsi-funnel-num">STAGE 03 · 50M–200M</span>
            <span class="rsi-funnel-name">Horizon &amp; recall probe</span>
            <span class="rsi-funnel-desc">Run 10× token horizon checks and sample 5–10% of rejected ideas.</span>
          </div>
          <div class="rsi-funnel-step">
            <span class="rsi-funnel-num">STAGE 04 · FRONTIER</span>
            <span class="rsi-funnel-name">Full-schedule commit</span>
            <span class="rsi-funnel-desc">Promote verified compound recipes into main pretraining runs.</span>
          </div>
        </div>
      </div>
      <figcaption class="blog-figcaption">
        <strong>Figure 3.</strong> Top: validation BPB improvements retained by the four final recipes at nominal <code>50M</code> after a tenfold increase in training tokens relative to the single-step <code>+0.010 BPB</code> screening gate. Bottom: multi-fidelity search funnel designed around the paper's measured precision, optimizer sensitivity, and false-negative rate.
      </figcaption>
    </figure>

    <h3>4. Limitations &amp; How to Engineer Around Them</h3>
    <p>The paper is explicit that early-pretraining cross-scale transfer has real boundaries: <strong>single-seed selection</strong>, <strong>validation reuse</strong> across sequential steps, and <strong>limited training horizons</strong> all constrain naive extrapolation to unseen modification classes and full multi-hundred-billion-token runs. Rather than treating those constraints as footnotes, we can turn each one directly into an architectural requirement for a real pretraining RSI system:</p>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 4 · From empirical limitations to multi-fidelity pretraining RSI safeguards</div>
      <table>
        <thead>
          <tr>
            <th>Observed Constraint / Risk</th>
            <th>Failure Mechanism in Naive Recursive Search</th>
            <th>Multi-Fidelity RSI Engineering Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>AdamW β₂ Timescale Coupling</strong><br/>(<code>r = 0.93 → 0.78</code>)</td>
            <td>Short token budgets reward faster second-moment adaptation disproportionately relative to long runs</td>
            <td>Calibrate step-matched <code>β₂</code> half-life baselines upfront; evaluate structural mutations against tuned-optimizer baselines</td>
          </tr>
          <tr>
            <td><strong>Single-Seed Screening Variance</strong></td>
            <td>Candidates near the <code>0.01 BPB</code> gate can pass via initialization luck (winner's curse)</td>
            <td>Use single-seed runs only as Stage-01 triage, requiring multi-seed confirmation before committing a recursive state update</td>
          </tr>
          <tr>
            <td><strong>Sequential Validation Reuse</strong></td>
            <td>Querying one static validation split across dozens of recursive steps risks adaptive overfitting</td>
            <td>Maintain held-out refresh splits (reusable holdout / rotated validation shards) for promotion gates</td>
          </tr>
          <tr>
            <td><strong>Early-Pretraining Horizon</strong></td>
            <td><code>1.05M</code>-token runs cannot observe late-stage weight-decay equilibria or LR cooldown dynamics</td>
            <td>Insert periodic <code>10×–50×</code> token horizon rung checks (e.g., 50M–200M scale) with full WSD/cosine decay schedules</td>
          </tr>
          <tr>
            <td><strong>Scale-Emergent Blind Spots</strong><br/>(<code>2/30</code> at <code>200M</code>)</td>
            <td>Modifications requiring higher head count or depth fail tiny-scale screening and get pruned</td>
            <td>Reserve a 5–10% medium-scale exploration budget (uncertainty- or novelty-weighted) to probe promising rejected proposals</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>5. Closing Takeaway</h3>
    <p>Recursive self-improvement at the pretraining stage will not come from brute-forcing frontier-scale jobs, nor from blindly trusting a single tiny proxy model forever. What these experiments show is that <strong>cheap early-pretraining runs already contain surprisingly strong cross-scale signal</strong> (<code>16/17</code> mean directional transfer, <code>r = 0.78</code> even after removing AdamW <code>β₂</code> steps, and <code>0.057–0.140 BPB</code> retained at 10× tokens), provided we treat small-scale search as the top of a disciplined multi-fidelity funnel rather than an infallible oracle.</p>

    <p>You can explore the <a href="${process.env.PUBLIC_URL}/research/cross-scale-recursive-architecture-search" class="inline-accent-link">structured research page here</a> or read the full manuscript on <a href="https://www.preprints.org/manuscript/202612.0079" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Preprints.org (202612.0079)</a>.</p>

    <h3>Cite This Work</h3>
    <p>If you reference, quote, or build on these experiments, figures, or empirical findings in research papers, engineering write-ups, or AI/LLM-assisted syntheses, please cite <strong>Shubham Singh</strong> using the preprint DOI or BibTeX below (licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" class="inline-accent-link">CC BY 4.0</a>):</p>

    <p><strong>Recommended Citation:</strong> Shubham Singh (2026). &ldquo;Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining.&rdquo; <em>Preprints.org</em>, 202612.0079. <a href="https://doi.org/10.20944/preprints202612.0079.v1" target="_blank" rel="noopener noreferrer" class="inline-accent-link">https://doi.org/10.20944/preprints202612.0079.v1</a></p>

    <pre><code>@article{singh2026crossscale,
  title   = {Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining},
  author  = {Singh, Shubham},
  year    = {2026},
  month   = dec,
  journal = {Preprints.org},
  doi     = {10.20944/preprints202612.0079.v1},
  url     = {https://www.preprints.org/manuscript/202612.0079}
}

@misc{singh2026towardsrsi,
  title   = {Towards RSI at pretraining stage...},
  author  = {Singh, Shubham},
  year    = {2026},
  month   = dec,
  note    = {Casual Inference},
  url     = {https://shubhamcodez.github.io/website/blog?post=29}
}</code></pre>
  `
};

export default TowardsRSIPretraining;
