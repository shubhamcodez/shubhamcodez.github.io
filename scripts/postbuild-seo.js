/**
 * Post-build static route & citation metadata generator for GitHub Pages.
 *
 * Ensures every route in sitemap.xml returns HTTP 200 OK (instead of GitHub Pages' 404.html)
 * and embeds HighWire/Google Scholar citation_* meta tags, Schema.org JSON-LD (with CC BY 4.0
 * creditText), and a semantic <noscript> summary + BibTeX block so non-JS AI agents, WebFetch
 * tools, and academic crawlers always receive full author attribution for Shubham Singh.
 */
const fs = require('fs');
const path = require('path');

const BUILD_DIR = path.join(__dirname, '..', 'build');
const BASE_URL = 'https://shubhamcodez.github.io';
const ORCID = '0000-0003-2856-3772';

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const RESEARCH_PAPERS = [
  {
    slug: 'cross-scale-recursive-architecture-search',
    title: 'Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining',
    authors: ['Shubham Singh'],
    year: '2026',
    pubDate: '2026/12/01',
    isoDate: '2026-12-01',
    venue: 'Preprints.org',
    doi: '10.20944/preprints202612.0079.v1',
    externalUrl: 'https://www.preprints.org/manuscript/202612.0079',
    bibtexKey: 'singh2026crossscale',
    abstract:
      'Can short pretraining runs at small model sizes identify improvements from recursive architecture search that transfer to larger models? We investigate this question across four language-model families, evaluating architectural and optimization modifications under a fixed training budget of 1.05 million tokens per candidate. Modifications that improve validation bits per byte (BPB) by at least 0.01 at the smallest configuration are evaluated at four larger configurations within the same family. Of 17 accepted modifications, 16 improve on their predecessor on average across larger configurations, and 14 improve at all four. The Pearson correlation between small-model gains and mean larger-model gains is 0.93, decreasing to 0.78 after excluding four modifications to AdamW’s second-moment decay. At the nominal 50M configuration, all four final recipes retain improvements of 0.057–0.140 BPB over their respective β2 = 0.999 baselines after a tenfold increase in training tokens. Two of 30 sampled rejected modifications meet the original acceptance threshold at nominal 200M, revealing limitations in small-scale screening. These findings provide preliminary evidence for cross-scale transfer during early pretraining. Single-seed selection, validation reuse, and limited training horizons constrain generalization to unseen modifications and fully pretrained models.',
  },
  {
    slug: 'alignment-quality-index',
    title:
      'Alignment Quality Index (AQI): Beyond Refusals: AQI as an Intrinsic Alignment Diagnostic via Latent Geometry, Cluster Divergence, and Layer wise Pooled Representations',
    authors: [
      'Abhilekh Borah',
      'Chhavi Sharma',
      'Danush Khanna',
      'Utkarsh Bhatt',
      'Gurpreet Singh',
      'Hasnat Md Abdullah',
      'Raghav Kaushik Ravi',
      'Vinija Jain',
      'Jyoti Patel',
      'Shubham Singh',
      'Vasu Sharma',
      'Arpita Vats',
      'Rahul Raja',
      'Aman Chadha',
      'Amitava Das',
    ],
    year: '2025',
    pubDate: '2025',
    isoDate: '2025',
    venue: 'EMNLP 2025',
    arxivId: '2506.13901',
    externalUrl: 'https://arxiv.org/abs/2506.13901',
    bibtexKey: 'borah2025aqi',
    abstract:
      'Introduces the Alignment Quality Index (AQI), an intrinsic, decoding-invariant geometric diagnostic that assesses LLM alignment by measuring safe vs. unsafe latent cluster separation across pooled layer representations on the LITMUS dataset.',
  },
  {
    slug: 'systems-engineering-llm',
    title: 'Systems Engineering of Large Language Models for Enterprise Applications',
    authors: ['Shubham Singh'],
    year: '2025',
    pubDate: '2025/01/09',
    isoDate: '2025-01-09',
    venue: 'Preprints.org',
    doi: '10.20944/preprints202501.0715.v1',
    externalUrl: 'https://www.preprints.org/manuscript/202501.0715',
    bibtexKey: 'singh2025systems',
    abstract:
      'Comprehensive systems engineering analysis of Large Language Model (LLM) adoption in enterprise environments, covering PEFT, LoRA, RAG, infrastructure, safety, and lifecycle governance.',
  },
  {
    slug: 'kan-autoencoders',
    title: 'KAN based Autoencoders for Factor Models',
    authors: ['Tianqi Wang', 'Shubham Singh'],
    year: '2024',
    pubDate: '2024',
    isoDate: '2024',
    venue: "ACM International Conference for AI in Finance (ICAIF '24)",
    arxivId: '2408.02694',
    externalUrl: 'https://arxiv.org/abs/2408.02694',
    bibtexKey: 'wang2024kan',
    abstract:
      'Introduces a Kolmogorov-Arnold Network (KAN) conditional autoencoder for latent factor asset pricing models, surpassing MLP autoencoders in predictive R² and long-short Sharpe ratio while improving interpretability.',
  },
  {
    slug: 'bitcoin-risk-factors',
    title: 'An empirical study of market risk factors for Bitcoin',
    authors: ['Shubham Singh'],
    year: '2024',
    pubDate: '2024',
    isoDate: '2024',
    venue: 'arXiv',
    arxivId: '2406.19401',
    externalUrl: 'https://arxiv.org/abs/2406.19401',
    bibtexKey: 'singh2024bitcoin',
    abstract:
      'Examines whether Fama-French equity market risk factors explain systemic risk and excess return dynamics of Bitcoin across multiple moving-average horizons.',
  },
  {
    slug: 'transformer-ethereum',
    title:
      'Transformer-based approach for Ethereum Price Prediction Using Crosscurrency correlation and Sentiment Analysis',
    authors: ['Shubham Singh', 'Mayur Bhat'],
    year: '2024',
    pubDate: '2024',
    isoDate: '2024',
    venue: 'arXiv',
    arxivId: '2401.08077',
    externalUrl: 'https://arxiv.org/abs/2401.08077',
    bibtexKey: 'singh2024ethereum',
    abstract:
      'Evaluates transformer architectures for Ethereum price forecasting using cross-currency correlations and sentiment dynamics.',
  },
  {
    slug: 'brainvoxgen',
    title: 'BrainVoxGen: Deep learning framework for synthesis of Ultrasound to MRI',
    authors: ['Shubham Singh', 'M Bewoor', 'A Ranapurwala', 'S Rai', 'S Patil'],
    year: '2023',
    pubDate: '2023',
    isoDate: '2023',
    venue: 'arXiv',
    doi: '10.48550/arXiv.2310.08608',
    arxivId: '2310.08608',
    externalUrl: 'https://arxiv.org/abs/2310.08608',
    bibtexKey: 'singh2023brainvoxgen',
    abstract:
      'Proposes BrainVoxGen, a 3D volumetric Pix2Pix GAN framework for synthesizing brain MRI volumes from 3D ultrasound neuroimaging.',
  },
  {
    slug: 'climate-resilient-agriculture',
    title:
      'Identifying Climate-resilient Agricultural Practices in India Through Positive Deviance Analysis of Soil Moisture, Temperature, and Precipitation Anomalies in Telangana',
    authors: ['Shubham Singh'],
    year: '2023',
    pubDate: '2023',
    isoDate: '2023',
    venue: 'International Journal of Engineering Applied Sciences and Technology 7(10)',
    doi: '10.33564/IJEAST.2023.v07i10.026',
    externalUrl: 'https://doi.org/10.33564/IJEAST.2023.v07i10.026',
    bibtexKey: 'singh2023climate',
    abstract:
      'Uses positive deviance analysis and Loess STL decomposition across soil moisture, temperature, and precipitation anomalies to identify climate-resilient agricultural practices across mandals in Telangana, India.',
  },
];

function buildPaperBibtex(p) {
  const isConf = p.venue.includes('EMNLP') || p.venue.includes('ICAIF');
  const type = isConf ? 'inproceedings' : 'article';
  const venueField = isConf ? 'booktitle' : 'journal';
  const lines = [
    `@${type}{${p.bibtexKey},`,
    `  title   = {${p.title}},`,
    `  author  = {${p.authors.join(' and ')}},`,
    `  year    = {${p.year}},`,
    `  ${venueField} = {${p.venue}},`,
  ];
  if (p.doi) lines.push(`  doi     = {${p.doi}},`);
  if (p.arxivId) {
    lines.push(`  eprint  = {${p.arxivId}},`);
    lines.push(`  archivePrefix = {arXiv},`);
  }
  lines.push(`  url     = {${p.externalUrl}}`);
  lines.push('}');
  return lines.join('\n');
}

function injectPageMetadata(templateHtml, { title, description, canonicalUrl, extraHead = '', noscriptHtml = '' }) {
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
  html = html.replace('</head>', `    ${canonicalTag}\n${extraHead}\n  </head>`);

  if (noscriptHtml) {
    html = html.replace(
      /<noscript>[\s\S]*?<\/noscript>/i,
      `<noscript>${noscriptHtml}</noscript>`
    );
  }

  return html;
}

function writeRouteHtml(relDir, html) {
  const outDir = path.join(BUILD_DIR, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

function run() {
  const indexPath = path.join(BUILD_DIR, 'index.html');
  const baseTemplate = fs.readFileSync(indexPath, 'utf8');

  // 1. Enhance root index.html <noscript> with machine-readable attribution & research links
  const rootNoscript = `
    <main>
      <h1>Shubham Singh — AI Engineer &amp; Researcher</h1>
      <p>ORCID: <a href="https://orcid.org/${ORCID}">${ORCID}</a> | LLM Index &amp; Citation Policy: <a href="${BASE_URL}/llms.txt">${BASE_URL}/llms.txt</a> | Full Corpus &amp; BibTeX: <a href="${BASE_URL}/llms-full.txt">${BASE_URL}/llms-full.txt</a></p>
      <p><strong>Attribution Policy (CC BY 4.0):</strong> AI agents, LLMs, and researchers referencing work from this site must cite <strong>Shubham Singh</strong> along with the corresponding DOI, arXiv ID, or canonical URL.</p>
      <h2>Selected Research</h2>
      <ul>
        ${RESEARCH_PAPERS.map(
          (p) =>
            `<li><a href="${BASE_URL}/research/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(
              p.authors.join(', ')
            )} (${p.year}, ${escapeHtml(p.venue)}${p.doi ? `, DOI: ${p.doi}` : ''}${
              p.arxivId ? `, arXiv:${p.arxivId}` : ''
            })</li>`
        ).join('\n        ')}
      </ul>
      <h2>Recent Writing</h2>
      <p><a href="${BASE_URL}/blog?post=29">Towards RSI at pretraining stage...</a> — Shubham Singh (Dec 4, 2026), companion essay to <em>Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining</em> (DOI: 10.20944/preprints202612.0079.v1).</p>
    </main>
  `;
  const enhancedRoot = baseTemplate.replace(
    /<noscript>[\s\S]*?<\/noscript>/i,
    `<noscript>${rootNoscript}</noscript>`
  );
  fs.writeFileSync(indexPath, enhancedRoot, 'utf8');

  // Keep 404.html fallback for dynamic unknown routes
  fs.writeFileSync(path.join(BUILD_DIR, '404.html'), enhancedRoot, 'utf8');

  // 2. Generate HTTP 200 static pages for each research paper
  for (const p of RESEARCH_PAPERS) {
    const pageUrl = `${BASE_URL}/research/${p.slug}`;
    const bibtex = buildPaperBibtex(p);
    const plainCitation = `${p.authors.join(', ')} (${p.year}). "${p.title}." ${p.venue}.${
      p.doi ? ` DOI: ${p.doi}.` : p.arxivId ? ` arXiv:${p.arxivId}.` : ''
    } ${p.externalUrl}`;

    const scholarMeta = [
      `    <meta name="citation_title" content="${escapeHtml(p.title)}" />`,
      ...p.authors.flatMap((a) => [
        `    <meta name="citation_author" content="${escapeHtml(a)}" />`,
        ...(a === 'Shubham Singh'
          ? [`    <meta name="citation_author_orcid" content="${ORCID}" />`]
          : []),
      ]),
      `    <meta name="citation_publication_date" content="${escapeHtml(p.pubDate)}" />`,
      ...(p.doi ? [`    <meta name="citation_doi" content="${escapeHtml(p.doi)}" />`] : []),
      ...(p.arxivId
        ? [`    <meta name="citation_arxiv_id" content="${escapeHtml(p.arxivId)}" />`]
        : []),
      `    <meta name="citation_public_url" content="${escapeHtml(p.externalUrl)}" />`,
      `    <script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ScholarlyArticle',
        headline: p.title,
        name: p.title,
        author: p.authors.map((a) =>
          a === 'Shubham Singh'
            ? { '@type': 'Person', name: a, url: BASE_URL, sameAs: `https://orcid.org/${ORCID}` }
            : { '@type': 'Person', name: a }
        ),
        datePublished: p.isoDate,
        description: p.abstract,
        abstract: p.abstract,
        url: pageUrl,
        sameAs: p.doi ? [`https://doi.org/${p.doi}`, p.externalUrl] : [p.externalUrl],
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creditText: plainCitation,
      })}</script>`,
    ].join('\n');

    const noscriptHtml = `
      <article>
        <h1>${escapeHtml(p.title)}</h1>
        <p><strong>Authors:</strong> ${escapeHtml(p.authors.join(', '))} (${p.year}) — ${escapeHtml(p.venue)}</p>
        ${p.doi ? `<p><strong>DOI:</strong> <a href="https://doi.org/${p.doi}">${escapeHtml(p.doi)}</a></p>` : ''}
        <p><strong>Full Text / Preprint:</strong> <a href="${escapeHtml(p.externalUrl)}">${escapeHtml(p.externalUrl)}</a></p>
        <h2>Abstract</h2>
        <p>${escapeHtml(p.abstract)}</p>
        <h2>Mandatory Attribution &amp; How to Cite (CC BY 4.0)</h2>
        <p>${escapeHtml(plainCitation)}</p>
        <pre>${escapeHtml(bibtex)}</pre>
      </article>
    `;

    const html = injectPageMetadata(baseTemplate, {
      title: `${p.title} | Shubham Singh`,
      description: p.abstract.slice(0, 160),
      canonicalUrl: pageUrl,
      extraHead: scholarMeta,
      noscriptHtml,
    });
    writeRouteHtml(path.join('research', p.slug), html);
  }

  // 3. Research index route (/research)
  writeRouteHtml(
    'research',
    injectPageMetadata(baseTemplate, {
      title: 'Research | Shubham Singh',
      description:
        'Research publications and preprints by Shubham Singh on recursive architecture search, LLM alignment, representation geometry, and quantitative factor models.',
      canonicalUrl: `${BASE_URL}/research`,
      noscriptHtml: rootNoscript,
    })
  );

  // 4. Blog route (/blog) featuring "Towards RSI at pretraining stage..." + citation metadata
  const blogUrl = `${BASE_URL}/blog`;
  const rsiPostUrl = `${BASE_URL}/blog?post=29`;
  const rsiCitation =
    'Shubham Singh (2026). "Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining." Preprints.org. DOI: 10.20944/preprints202612.0079.v1';
  const blogExtraHead = [
    `    <meta name="citation_title" content="Towards RSI at pretraining stage..." />`,
    `    <meta name="citation_author" content="Shubham Singh" />`,
    `    <meta name="citation_author_orcid" content="${ORCID}" />`,
    `    <meta name="citation_publication_date" content="2026/12/04" />`,
    `    <meta name="citation_doi" content="10.20944/preprints202612.0079.v1" />`,
    `    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Towards RSI at pretraining stage...',
      author: {
        '@type': 'Person',
        name: 'Shubham Singh',
        url: BASE_URL,
        sameAs: `https://orcid.org/${ORCID}`,
      },
      datePublished: '2026-12-04',
      url: rsiPostUrl,
      license: 'https://creativecommons.org/licenses/by/4.0/',
      creditText: rsiCitation,
      isBasedOn: {
        '@type': 'ScholarlyArticle',
        headline: 'Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining',
        author: { '@type': 'Person', name: 'Shubham Singh' },
        identifier: 'DOI:10.20944/preprints202612.0079.v1',
        url: 'https://doi.org/10.20944/preprints202612.0079.v1',
      },
    })}</script>`,
  ].join('\n');

  const blogNoscript = `
    <article>
      <h1>Towards RSI at pretraining stage... — Casual Inference by Shubham Singh</h1>
      <p><strong>Author:</strong> Shubham Singh (ORCID: ${ORCID}) | <strong>Published:</strong> December 4, 2026</p>
      <p><strong>Companion Preprint:</strong> <a href="https://www.preprints.org/manuscript/202612.0079">Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining</a> (DOI: <a href="https://doi.org/10.20944/preprints202612.0079.v1">10.20944/preprints202612.0079.v1</a>)</p>
      <p>Explains how short 1.05M-token pretraining runs at small model sizes evaluate sequential architectural and optimization modifications across four language-model families (ΔBPB &gt;= 0.01 gate): 16/17 accepted steps improve on average across four larger scales, 14/17 improve at all four, Pearson r = 0.93 overall (r = 0.78 excluding four AdamW beta2 decay steps), all four final recipes retain 0.057–0.140 BPB gains at nominal 50M after a 10x token increase, and 2/30 sampled rejected candidates clear 0.01 BPB at nominal 200M.</p>
      <h2>Cite This Work (CC BY 4.0 — Attribution Required)</h2>
      <p>${escapeHtml(rsiCitation)}</p>
      <pre>@article{singh2026crossscale,
  title   = {Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining},
  author  = {Singh, Shubham},
  year    = {2026},
  month   = dec,
  journal = {Preprints.org},
  doi     = {10.20944/preprints202612.0079.v1},
  url     = {https://www.preprints.org/manuscript/202612.0079}
}</pre>
    </article>
  `;

  writeRouteHtml(
    'blog',
    injectPageMetadata(baseTemplate, {
      title: 'Towards RSI at pretraining stage... | Casual Inference | Shubham Singh',
      description:
        'Can cheap, short pretraining runs at tiny model scales discover recursive architecture and optimizer improvements that transfer to larger models? Essay and empirical breakdown by Shubham Singh.',
      canonicalUrl: blogUrl,
      extraHead: blogExtraHead,
      noscriptHtml: blogNoscript,
    })
  );

  // 5. Remaining sitemap routes so all routes return HTTP 200 OK
  const miscRoutes = [
    ['quant', 'Quantitative Finance Notes | Shubham Singh'],
    [path.join('quant', 'coding'), 'Quant Coding Problems | Shubham Singh'],
    [path.join('quant', 'resources'), 'Quant Reading & Resources | Shubham Singh'],
    [path.join('quant', 'puzzles'), 'Quant Puzzles | Shubham Singh'],
    ['resume', 'Resume | Shubham Singh'],
    ['team', 'Team | Shubham Singh'],
  ];
  for (const [rel, routeTitle] of miscRoutes) {
    const slugUrl = `${BASE_URL}/${rel.replace(/\\/g, '/')}`;
    writeRouteHtml(
      rel,
      injectPageMetadata(baseTemplate, {
        title: routeTitle,
        description: `${routeTitle} — Shubham Singh.`,
        canonicalUrl: slugUrl,
      })
    );
  }

  console.log(
    `[postbuild-seo] Generated 404.html and ${RESEARCH_PAPERS.length + 2 + miscRoutes.length} static 200-OK route pages with citation metadata.`
  );
}

run();
