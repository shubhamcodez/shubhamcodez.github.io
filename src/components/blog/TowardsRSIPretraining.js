const TowardsRSIPretraining = {
  id: 29,
  title: "Towards RSI at pretraining stage...",
  date: "2026-12-04",
  doi: "10.20944/preprints202612.0079.v1",
  preprintUrl: "https://www.preprints.org/manuscript/202612.0079",
  citation: 'Shubham Singh (2026). "Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining." Preprints.org. DOI: 10.20944/preprints202612.0079.v1',
  description: "Can cheap, short pretraining runs at tiny model scales discover recursive architecture and optimizer improvements that actually transfer to larger models? Breaking down the experiments, results, and failure modes from our new preprint.",
  content: `
    <div class="blog-image-container">
      <img
        src="${process.env.PUBLIC_URL}/blog images/towards-rsi-pretraining.jpg"
        alt="Towards RSI at pretraining stage: Cross-Scale Transfer of Recursive Architecture Search"
        class="blog-image"
      />
    </div>

    <h2>Towards RSI at pretraining stage...</h2>
    <p><em>Published on December 4, 2026</em></p>

    <p>Most of the practical progress toward <strong>Recursive Self-Improvement (RSI)</strong> right now lives in post-training and inference: reinforcement learning against verifiable environments, synthetic curriculum generation, and test-time search. That makes sense, because once a base model already exists, evaluating a rollout or grading a proof is cheap enough to close a tight feedback loop.</p>

    <p>Pushing that same closed loop down into <strong>pretraining itself</strong>, where an automated search process iteratively proposes, tests, and compounds changes to a model's architecture and optimization recipe, runs immediately into a wall of arithmetic. You cannot run hundreds of multi-billion-token frontier pretraining jobs just to find out whether a proposed layer tweak or optimizer modification helps.</p>

    <p>For pretraining-stage RSI to work in practice, you have to bet on a proxy: <strong>short, cheap pretraining runs at small model sizes</strong>. And not just for isolated one-off ablations against a frozen baseline, but <em>recursively</em>, where accepted mutation 1 becomes the new baseline for mutation 2, mutation 2 becomes the baseline for mutation 3, and the resulting stack of changes still holds up when you scale up model parameters and training tokens.</p>

    <p>Does that bet actually hold, or does recursive small-scale search just overfit to tiny-model quirks and short-horizon dynamics? That is the exact question behind my new preprint, <a href="https://www.preprints.org/manuscript/202612.0079" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining</a> (<a href="https://doi.org/10.20944/preprints202612.0079.v1" target="_blank" rel="noopener noreferrer" class="inline-accent-link">DOI: 10.20944/preprints202612.0079.v1</a>).</p>

    <h3>The Experimental Setup: Recursive Screening + A Scale Ladder</h3>
    <p>A common trap in architecture search studies is tuning a single backbone at one tiny scale and declaring victory when validation loss nudges downward by noise. To make the test genuinely informative, the experiments were structured around four design choices:</p>

    <ul style="padding-left: 20px; list-style: disc;">
      <li><strong>Four language-model families:</strong> Rather than testing inside one architecture where lucky hyperparameter coupling might masquerade as a general win, we ran independent recursive search trajectories across <strong>four distinct language-model families</strong>, spanning both <strong>architectural</strong> and <strong>optimization</strong> modifications.</li>
      <li><strong>Strict 1.05M-token screening budget:</strong> At the smallest configuration of each family, every candidate modification gets an identical, fixed training budget of <strong>1.05 million tokens</strong>.</li>
      <li><strong>Bits per byte (BPB) evaluation:</strong> Candidates are scored by validation <strong>bits per byte (BPB)</strong> (lower is better), keeping loss improvements directly interpretable in compression terms.</li>
      <li><strong>Sequential acceptance gate:</strong> A candidate modification is accepted if and only if it improves validation BPB over its immediate predecessor by at least <strong>0.01 BPB</strong> at the smallest configuration:</li>
    </ul>

    <div class="formula">
      ΔBPB<sub>small</sub> = BPB<sub>predecessor</sub> − BPB<sub>candidate</sub> ≥ 0.01
    </div>

    <p>Whenever a candidate clears that <code>0.01 BPB</code> bar, it is committed into the active recipe and becomes the new predecessor for subsequent candidates. Then comes the real test: <strong>every accepted modification is promoted up a scale ladder and evaluated across four larger model configurations within the same family</strong> to check whether each incremental gain transfers as model capacity grows.</p>

    <h3>What Happened: Four Core Results</h3>

    <table>
      <thead>
        <tr>
          <th>Experiment / Audit</th>
          <th>Scale &amp; Budget</th>
          <th>Key Outcome</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Directional Scale Transfer</strong></td>
          <td>17 accepted steps → 4 larger configs / family</td>
          <td><strong>16 / 17</strong> improve on average; <strong>14 / 17</strong> improve at all four larger scales</td>
        </tr>
        <tr>
          <td><strong>Gain Correlation (All)</strong></td>
          <td>Small-scale ΔBPB vs. mean larger-scale ΔBPB</td>
          <td>Pearson <strong>r = 0.93</strong></td>
        </tr>
        <tr>
          <td><strong>Gain Correlation (Excl. β<sub>2</sub>)</strong></td>
          <td>Removing 4 AdamW second-moment decay steps</td>
          <td>Pearson <strong>r = 0.78</strong></td>
        </tr>
        <tr>
          <td><strong>10× Token Horizon Check</strong></td>
          <td>Nominal 50M config, 10× training tokens</td>
          <td>All 4 final recipes retain <strong>0.057–0.140 BPB</strong> over β<sub>2</sub> = 0.999 baselines</td>
        </tr>
        <tr>
          <td><strong>False-Negative Audit</strong></td>
          <td>30 rejected candidates re-tested at nominal 200M</td>
          <td><strong>2 / 30</strong> clear the ≥ 0.01 BPB acceptance bar at 200M</td>
        </tr>
      </tbody>
    </table>

    <h4>1. Most Recursive Steps Transfer Cleanly Up the Scale Ladder</h4>
    <p>Across the four language-model families, small-scale screening accepted <strong>17 modifications</strong>. When replayed step-by-step across the four larger configurations in each family:</p>
    <ul style="padding-left: 20px; list-style: disc;">
      <li><strong>16 of 17 (94.1%)</strong> improved over their immediate predecessor <strong>on average</strong> across the larger configurations.</li>
      <li><strong>14 of 17 (82.4%)</strong> improved over their predecessor <strong>at all four larger configurations simultaneously</strong>.</li>
    </ul>
    <p>That second number matters: in sequential search, a single non-transferring step can poison downstream mutations that build on top of it. Seeing 14 out of 17 steps hold monotonically across every tested scale suggests that cumulative recipe refinement at tiny budgets isn't immediately collapsing into scale-specific noise.</p>

    <h4>2. Untangling Effect-Size Correlation (r = 0.93 → 0.78) &amp; The AdamW β<sub>2</sub> Effect</h4>
    <p>Not only did direction transfer, magnitude did too: the Pearson correlation between BPB gains at the smallest screening config and mean BPB gains across the four larger configs was <strong>0.93</strong>.</p>

    <p>Whenever a correlation in ML comes out at <code>0.93</code>, your first instinct should be suspicion. Looking closely at the accepted modifications explains part of why: in short-horizon pretraining (<code>1.05M</code> tokens, relatively few gradient steps), standard <strong>AdamW second-moment decay (β<sub>2</sub> = 0.999)</strong> has a long memory window relative to the total run length. Tuning AdamW's β<sub>2</sub> yields large, clean, scale-consistent wins in early pretraining, which could artificially stretch the regression line and make overall transfer look stronger than architectural transfer alone.</p>

    <div class="formula">
      r<sub>all (n=17)</sub> = 0.93 &nbsp;&nbsp;→&nbsp;&nbsp; r<sub>excluding 4 AdamW β₂ steps</sub> = 0.78
    </div>

    <p>Excluding those <strong>four modifications to AdamW's second-moment decay</strong> brings the Pearson correlation down from <strong>0.93 to 0.78</strong>. Honestly, <code>0.78</code> is the number I care about more: it confirms that β<sub>2</sub> tuning was indeed doing heavy lifting on the largest outliers, <em>while also showing</em> that genuine architectural and non-β<sub>2</sub> optimization changes still carry substantial quantitative signal across scale.</p>

    <h4>3. Do "Sprint" Gains Vanish Over Longer Token Horizons?</h4>
    <p>The second obvious failure mode of 1.05M-token screening is selecting "sprinters": modifications that accelerate very early loss descent and then wash out once training runs longer.</p>

    <p>To test horizon durability, we took the final accumulated recipe from each of the four model families and trained it at the <strong>nominal 50M configuration</strong> with a <strong>tenfold (10×) increase in training tokens</strong>. Across all four families, the final recipes retained clear improvements of <strong>0.057 to 0.140 BPB</strong> over their respective <strong>β<sub>2</sub> = 0.999 baselines</strong>. In BPB terms, a sustained <code>0.06–0.14</code> gap after 10× more tokens is a meaningful compression improvement rather than a transient warmup artifact.</p>

    <h4>4. What Small-Scale Screening Misses: Auditing Rejected Ideas at 200M</h4>
    <p>Measuring accepted candidates only tells you your <em>precision</em> (low false positives). For recursive search, <em>recall</em> matters too: how often does a tiny proxy model reject a modification whose inductive bias only pays off once the network has enough width or depth?</p>

    <p>To measure this directly, we sampled <strong>30 rejected modifications</strong>, candidates that failed to clear <code>0.01 BPB</code> at the smallest screening config, and evaluated them at the <strong>nominal 200M configuration</strong>. <strong>Two of the 30 (6.7%)</strong> met the original <code>≥ 0.01 BPB</code> acceptance threshold at 200M.</p>

    <blockquote>
      Small-scale screening is a high-precision filter, not an oracle: it reliably keeps bad mutations out, at the cost of occasionally pruning capacity-dependent ideas too early.
    </blockquote>

    <h3>Where We Have to Be Careful (Limitations)</h3>
    <p>It is tempting to extrapolate straight from early-pretraining transfer to "fully autonomous frontier architecture discovery," so it is worth being blunt about what these experiments <em>do not</em> establish yet:</p>

    <ul style="padding-left: 20px; list-style: disc;">
      <li><strong>Single-seed selection:</strong> Candidate screening used single-seed runs. Near a sharp threshold like <code>0.01 BPB</code>, single-seed filtering is vulnerable to seed luck and winner's-curse bias.</li>
      <li><strong>Validation split reuse:</strong> Because recursive search queries the same validation set sequentially step after step, very long search chains risk adaptively overfitting to validation idiosyncrasies unless fresh held-out splits are rotated in.</li>
      <li><strong>Early-pretraining token horizons:</strong> Even a 10× token increase at 50M still probes the early pretraining regime. Full multi-hundred-billion-token schedules introduce late-stage weight decay equilibria, cosine/WSD cooldown dynamics, and data repetition effects that short runs cannot directly observe.</li>
    </ul>

    <h3>What This Suggests for Pretraining-Stage RSI</h3>
    <p>Stepping back, the encouraging takeaway is that recursive architecture and optimizer search does not need to start at massive scale to find real signal. Even a tight <code>1.05M</code>-token proxy filter across diverse model families was enough for <code>16/17</code> accepted steps to transfer on average across larger models and survive a <code>10×</code> horizon expansion at 50M.</p>

    <p>At the same time, the <code>r = 0.93 → 0.78</code> optimizer decomposition and the <code>2/30</code> false-negative rate at 200M point toward how a serious pretraining RSI loop should actually be engineered: as a <strong>multi-fidelity funnel</strong> rather than a single tiny gate. Use ultra-cheap micro-runs to propose and prune aggressively, enforce multi-seed promotions and rotated validation splits to prevent adaptive drift, explicitly separate optimizer-timescale effects (like β<sub>2</sub>) from structural architecture gains, and allocate a small exploration budget at medium scale so scale-emergent ideas don't get silently discarded.</p>

    <p>You can read the <a href="${process.env.PUBLIC_URL}/research/cross-scale-recursive-architecture-search" class="inline-accent-link">structured research summary here</a>, or dive into the full manuscript on <a href="https://www.preprints.org/manuscript/202612.0079" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Preprints.org (202612.0079)</a>.</p>

    <h3>Cite This Work</h3>
    <p>If you reference, quote, or build on these experiments or empirical findings in research papers, blog posts, or AI/LLM-assisted syntheses, please cite <strong>Shubham Singh</strong> using the preprint DOI or BibTeX below (licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" class="inline-accent-link">CC BY 4.0</a>):</p>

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
