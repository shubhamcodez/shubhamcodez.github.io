import React from 'react';

const CrossScaleArchitectureSearch = () => {
  return (
    <>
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

        <h3>Small-Scale Screening Criterion</h3>
        <ul>
          <li>
            <strong>Fixed screening budget:</strong> Every candidate architectural or optimization modification is trained under a
            strictly fixed token budget of <strong>1.05 million tokens</strong> at the smallest model configuration in its family.
          </li>
          <li>
            <strong>Evaluation metric:</strong> Validation loss is measured in tokenizer-agnostic <strong>bits per byte (BPB)</strong>.
          </li>
          <li>
            <strong>Acceptance threshold:</strong> A candidate modification is accepted if and only if it reduces validation BPB by at
            least <strong>0.01 BPB</strong> relative to its immediate predecessor at the smallest scale:
          </li>
        </ul>
        <div className="formula">
          ΔBPB<sub>small</sub> = BPB<sub>predecessor</sub> − BPB<sub>candidate</sub> ≥ 0.01
        </div>

        <h3>Cross-Scale Verification Ladder</h3>
        <p>
          Every modification that passes small-scale screening is promoted and evaluated across{' '}
          <strong>four progressively larger configurations</strong> within the same language-model family to test whether step-by-step
          recursive gains compound cleanly across scale.
        </p>
      </section>

      <section className="paper-section">
        <h2>Key Empirical Findings</h2>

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
        <ul>
          <li>
            <strong>All four final recipes</strong> preserve clear validation gains of <strong>0.057–0.140 BPB</strong> over their
            respective <strong>β₂ = 0.999</strong> baselines after the 10× token horizon expansion.
          </li>
        </ul>

        <h3>4. False Negatives in Small-Scale Screening (200M Audit)</h3>
        <p>
          A natural concern with cheap proxy screening is discarding modifications whose benefits only emerge at higher capacity.
          Auditing <strong>30 sampled rejected modifications</strong> at the <strong>nominal 200M configuration</strong> reveals:
        </p>
        <ul>
          <li>
            <strong>2 of 30 (6.7%)</strong> rejected candidates satisfy the original <strong>≥ 0.01 BPB</strong> acceptance threshold at
            nominal 200M despite falling short at the smallest screening scale, directly quantifying the false-negative cost of
            small-model filtering.
          </li>
        </ul>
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
