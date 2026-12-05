import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const papersList = [
  {
    num: '01',
    slug: 'cross-scale-recursive-architecture-search',
    title: 'Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining',
    fullTitle: 'Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining',
    authors: 'Shubham Singh',
    venue: 'Preprint',
    year: '2026',
    featured: false,
    arxiv: null,
    preprint: '202612.0079',
    doi: '10.20944/preprints202612.0079.v1',
    image: 'crossscale.png',
    tags: 'Recursive Architecture Search · Scaling Transfer · LLM Pretraining',
  },
  {
    num: '02',
    slug: 'alignment-quality-index',
    title: 'Alignment Quality Index (AQI): Intrinsic Alignment Diagnostic via Latent Geometry & Cluster Divergence',
    fullTitle: 'Alignment Quality Index (AQI): Beyond Refusals: AQI as an Intrinsic Alignment Diagnostic via Latent Geometry, Cluster Divergence, and Layer wise Pooled Representations',
    authors: 'A. Borah, C. Sharma, D. Khanna, U. Bhatt, G. Singh, H.M. Abdullah, R.K. Ravi, V. Jain, J. Patel, S. Singh, et al.',
    venue: "EMNLP '25",
    year: '2025',
    featured: true,
    arxiv: '2506.13901',
    image: 'aqi.png',
    tags: 'AI Alignment · Latent Geometry · Safety Auditing',
  },
  {
    num: '03',
    slug: 'systems-engineering-llm',
    title: 'Systems Engineering of Large Language Models for Enterprise Applications',
    fullTitle: 'Systems Engineering of Large Language Models for Enterprise Applications',
    authors: 'Shubham Singh',
    venue: 'Preprint',
    year: '2025',
    featured: false,
    arxiv: null,
    preprint: '202501.0715',
    doi: '10.20944/preprints202501.0715.v1',
    image: 'syseng.png',
    tags: 'PEFT / LoRA · RAG · LLM Infrastructure',
  },
  {
    num: '04',
    slug: 'kan-autoencoders',
    title: 'KAN-based Autoencoders for Conditional Asset Pricing Factor Models',
    fullTitle: 'KAN based Autoencoders for Factor Models',
    authors: 'Tianqi Wang, Shubham Singh',
    venue: "ICAIF '24",
    year: '2024',
    featured: true,
    arxiv: '2408.02694',
    image: 'kanfac.png',
    tags: 'Kolmogorov-Arnold Networks · Asset Pricing · Factor Models',
  },
  {
    num: '05',
    slug: 'bitcoin-risk-factors',
    title: 'An Empirical Study of Market Risk Factors for Bitcoin',
    fullTitle: 'An empirical study of market risk factors for Bitcoin',
    authors: 'Shubham Singh',
    venue: 'arXiv',
    year: '2024',
    featured: false,
    arxiv: '2406.19401',
    image: 'factorsbtc.png',
    tags: 'Factor Analysis · Systemic Risk · Digital Assets',
  },
  {
    num: '06',
    slug: 'transformer-ethereum',
    title: 'Transformer-based Ethereum Price Forecasting via Cross-Currency Correlation & Sentiment',
    fullTitle: 'Transformer-based approach for ethereum price prediction using crosscurrency correlation and sentiment analysis',
    authors: 'Shubham Singh, Mayur Bhat',
    venue: 'arXiv',
    year: '2024',
    featured: false,
    arxiv: '2401.08077',
    image: 'transformereth.png',
    tags: 'Transformers · Time Series · Sentiment Dynamics',
  },
  {
    num: '07',
    slug: 'brainvoxgen',
    title: 'BrainVoxGen: 3D Brain Ultrasound-to-MRI Synthesis via Volumetric GANs',
    fullTitle: 'BrainVoxGen: Deep learning framework for synthesis of Ultrasound to MRI',
    authors: 'S. Singh, M. Bewoor, A. Ranapurwala, S. Rai, S. Patil',
    venue: 'arXiv',
    year: '2023',
    featured: false,
    arxiv: '2310.08608',
    image: 'brainvoxgen.png',
    tags: '3D Medical Imaging · Generative Synthesis · Neuroimaging',
  },
  {
    num: '08',
    slug: 'climate-resilient-agriculture',
    title: 'Identifying Climate-Resilient Agricultural Practices via Positive Deviance Analysis',
    fullTitle: 'Identifying Climate-resilient Agricultural Practices in India Through Positive Deviance Analysis of Soil Moisture, Temperature, and Precipitation Anomalies in Telangana',
    authors: 'Shubham Singh',
    venue: 'IJEAST',
    year: '2023',
    featured: false,
    arxiv: null,
    doi: '10.33564/IJEAST.2023.v07i10.026',
    image: 'geo.png',
    tags: 'Geospatial Anomalies · Remote Sensing · Positive Deviance',
  },
];

const Research = ({ hideTitle = false, compact = false }) => {
  useEffect(() => {
    const scholarlyArticles = papersList.map((p) => {
      const item = {
        '@type': 'ScholarlyArticle',
        headline: p.fullTitle,
        author: {
          '@type': 'Person',
          name: 'Shubham Singh',
          alternateName: 'Shubham Singh NYU',
        },
        datePublished: p.year,
        publisher: {
          '@type': 'Organization',
          name: p.arxiv ? 'arXiv' : p.preprint ? 'Preprints.org' : p.venue,
        },
      };
      if (p.arxiv) item.identifier = `arXiv:${p.arxiv}`;
      else if (p.doi) item.identifier = `DOI:${p.doi}`;
      return item;
    });

    const researchSchema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Research Publications by Shubham Singh',
      about: {
        '@type': 'Person',
        name: 'Shubham Singh',
      },
      hasPart: scholarlyArticles,
    };

    const existingScripts = document.querySelectorAll('script[data-research-schema="true"]');
    existingScripts.forEach((s) => s.remove());

    const script = document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-research-schema', 'true');
    script.textContent = JSON.stringify(researchSchema);
    document.head.appendChild(script);
  }, []);

  if (compact) {
    return (
      <section className="home-ledger-section" aria-label="Selected research">
        <div className="section-bar">
          <div className="section-bar-left">
            <span className="section-index">04 · Research</span>
            <h2 className="section-heading">Papers &amp; Preprints</h2>
          </div>
          <Link to="/research" className="section-all-link">
            Archive ({papersList.length}) →
          </Link>
        </div>

        <div className="ledger-list">
          {papersList.map((paper) => (
            <Link
              key={paper.slug}
              to={`/research/${paper.slug}`}
              className="ledger-row"
            >
              <span className="ledger-num">{paper.num}</span>
              <div className="ledger-main">
                <span className="ledger-title">{paper.title}</span>
                <span className="ledger-sub">{paper.tags}</span>
              </div>
              <div className="ledger-meta">
                <span className={`venue-badge${paper.featured ? ' is-featured' : ''}`}>
                  {paper.venue}
                </span>
                <span className="ledger-year">{paper.year}</span>
                <span className="ledger-arrow" aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className={`container ${!hideTitle ? 'research-page' : ''}`}>
      {!hideTitle && (
        <header className="page-header">
          <span className="page-kicker">Publications &amp; Working Papers</span>
          <h1>Research</h1>
          <p className="page-subtitle">
            Work across recursive architecture search, LLM alignment, representation geometry, quantitative factor models, and medical imaging.
          </p>
        </header>
      )}

      <div className="research-archive-list">
        {papersList.map((paper) => (
          <article key={paper.slug} className="research-card">
            <Link to={`/research/${paper.slug}`} className="research-card-thumb" aria-hidden="true" tabIndex={-1}>
              <img
                src={`${process.env.PUBLIC_URL}/research/${paper.image}`}
                alt={paper.fullTitle}
                className="research-thumb-img"
              />
            </Link>
            <div className="research-card-body">
              <div className="research-card-meta">
                <span className="research-card-num">{paper.num}</span>
                <span className={`venue-badge${paper.featured ? ' is-featured' : ''}`}>
                  {paper.venue}
                </span>
                <span className="research-card-year">{paper.year}</span>
                {paper.arxiv && (
                  <a
                    href={`https://arxiv.org/abs/${paper.arxiv}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="research-arxiv-pill"
                  >
                    arXiv:{paper.arxiv} ↗
                  </a>
                )}
                {!paper.arxiv && paper.preprint && (
                  <a
                    href={`https://www.preprints.org/manuscript/${paper.preprint}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="research-arxiv-pill"
                  >
                    Preprints:{paper.preprint} ↗
                  </a>
                )}
              </div>
              <h2 className="research-card-title">
                <Link to={`/research/${paper.slug}`} className="paper-title-link">
                  {paper.fullTitle}
                </Link>
              </h2>
              <p className="research-card-authors">{paper.authors}</p>
              <span className="research-card-tags">{paper.tags}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Research;
