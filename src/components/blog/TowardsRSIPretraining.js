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
        <span class="blog-kpi-val">16 / 17 (94.1%)</span>
        <span class="blog-kpi-label">Accepted recursive steps transfer on average across 4 larger scales (14/17 at all 4)</span>
      </div>
      <div class="blog-kpi-card">
        <span class="blog-kpi-val">r = 0.93 / 0.78</span>
        <span class="blog-kpi-label">Small-to-large ΔBPB correlation (all steps vs. excluding 4 AdamW β₂ steps)</span>
      </div>
      <div class="blog-kpi-card">
        <span class="blog-kpi-val">0.057–0.140</span>
        <span class="blog-kpi-label">BPB gain retained across all 4 families at nominal 50M after 10× tokens</span>
      </div>
      <div class="blog-kpi-card">
        <span class="blog-kpi-val">2 / 30 (6.7%)</span>
        <span class="blog-kpi-label">Sampled rejected candidates meeting ≥ 0.01 BPB when re-tested at 200M</span>
      </div>
    </div>

    <p>Most of the practical progress toward <strong>Recursive Self-Improvement (RSI)</strong> right now lives in post-training and inference: reinforcement learning against verifiable environments, synthetic curriculum generation, and test-time search. That makes sense, because once a base model already exists, evaluating a rollout or grading a proof is cheap enough to close a tight feedback loop.</p>

    <p>Pushing that same closed loop down into <strong>pretraining itself</strong>, where an automated search loop iteratively proposes, tests, and compounds changes to a model's architecture and optimization recipe, runs immediately into a wall of arithmetic. You cannot run hundreds of multi-billion-token frontier pretraining jobs just to find out whether a proposed layer tweak or optimizer modification helps.</p>

    <p>For pretraining-stage RSI to work in practice, you have to bet on a proxy: <strong>short, cheap pretraining runs at small model sizes</strong>. And not just for isolated one-off ablations against a frozen baseline, but <em>recursively</em>, where accepted mutation 1 becomes the new baseline for mutation 2, mutation 2 becomes the baseline for mutation 3, and the resulting stack of changes still holds up when you scale up model parameters and training tokens.</p>

    <p>Does that bet actually hold, or does recursive small-scale search simply overfit to tiny-model quirks and short-horizon warmup dynamics? That is the core empirical question investigated in <a href="https://www.preprints.org/manuscript/202612.0079" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining</a>.</p>

    <figure class="blog-figure">
      <img
        src="${process.env.PUBLIC_URL}/blog-figures/fig1-recursive-protocol.png"
        alt="Diagram of the two-stage Recursive Small-Scale Screening and Cross-Scale Transfer Protocol across four language-model families"
        class="blog-figure-img"
      />
      <figcaption class="blog-figcaption">
        <strong>FIG. 01 // EXPERIMENTAL PIPELINE:</strong> Stage 1 screens sequential architectural and optimization mutations at the smallest family configuration under a strict <code>1.05M</code>-token budget, committing candidates that improve validation loss by at least <code>0.01 BPB</code>. Stage 2 audits accepted steps across four larger configurations per family, tests final recipes under a <code>10×</code> token increase at nominal <code>50M</code>, and audits <code>30</code> rejected candidates at nominal <code>200M</code>.
      </figcaption>
    </figure>

    <h3>1. Experimental Design: Recursive Screening + Scale Verification</h3>
    <p>A common failure mode in neural architecture search studies is tuning a single backbone at one tiny scale and declaring victory when validation loss nudges downward within seed noise. To test whether sequential small-scale search discovers genuinely transferable improvements, the study enforces strict controls across model families, token budgets, and scale steps.</p>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 1 · Controlled Experimental Protocol &amp; Screening Parameters</div>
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

    <figure class="blog-figure">
      <img
        src="${process.env.PUBLIC_URL}/blog-figures/fig2-empirical-transfer.png"
        alt="Three-panel bar chart showing 94.1% mean directional transfer, Pearson r = 0.93 vs 0.78 excluding AdamW beta2, and 6.7% false negatives at 200M"
        class="blog-figure-img"
      />
      <figcaption class="blog-figcaption">
        <strong>FIG. 02 // QUANTITATIVE RESULTS (SINGH, 2026):</strong> <strong>(A)</strong> Out of <code>17</code> accepted modifications, <code>16/17</code> improve on their predecessor on average across the four larger scales and <code>14/17</code> improve at every scale. <strong>(B)</strong> Small-scale gains correlate strongly with mean larger-scale gains (<code>r = 0.93</code>), moderating to <code>r = 0.78</code> once four AdamW <code>β₂</code> decay modifications are removed. <strong>(C)</strong> Re-testing <code>30</code> rejected candidates at nominal <code>200M</code> uncovers <code>2/30</code> scale-emergent false negatives.
      </figcaption>
    </figure>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 2 · Summary of Quantitative Experiments &amp; Measured Outcomes</div>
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
      <div class="blog-table-caption">Table 3 · Small-Scale Proxy Gate vs. Larger-Scale Verification Matrix</div>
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

    <figure class="blog-figure">
      <img
        src="${process.env.PUBLIC_URL}/blog-figures/fig3-horizon-and-funnel.png"
        alt="Left: 0.057 to 0.140 BPB retained gain band at nominal 50M after 10x token increase across all 4 families. Right: 4-tier Multi-Fidelity Pretraining RSI Funnel"
        class="blog-figure-img"
      />
      <figcaption class="blog-figcaption">
        <strong>FIG. 03 // HORIZON RETENTION &amp; RSI FUNNEL:</strong> <strong>(A)</strong> After increasing training tokens tenfold at nominal <code>50M</code>, all four final family recipes retain <code>+0.057</code> to <code>+0.140 BPB</code> improvements over <code>β₂ = 0.999</code> baselines. <strong>(B)</strong> Translating the paper's empirical findings and limitations into a practical four-tier multi-fidelity pretraining RSI architecture.
      </figcaption>
    </figure>

    <h3>4. Limitations &amp; How to Engineer Around Them</h3>
    <p>The paper is explicit that early-pretraining cross-scale transfer has real boundaries: <strong>single-seed selection</strong>, <strong>validation reuse</strong> across sequential steps, and <strong>limited training horizons</strong> all constrain naive extrapolation to unseen modification classes and full multi-hundred-billion-token runs. Rather than treating those constraints as footnotes, we can turn each one directly into an architectural requirement for a real pretraining RSI system:</p>

    <div class="blog-table-wrap">
      <div class="blog-table-caption">Table 4 · From Empirical Limitations to Multi-Fidelity Pretraining RSI Safeguards</div>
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
            <td>Use single-seed runs only as Tier-1 triage, requiring multi-seed confirmation before committing a recursive state update</td>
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
