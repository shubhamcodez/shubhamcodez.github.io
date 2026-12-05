import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import JourneyIntoQuantFinance from './blog/JourneyIntoQuantFinance';
import MLInTrading from './blog/MLInTrading';
import FutureOfAlgoTrading from './blog/FutureOfAlgoTrading';
import RiskManagement from './blog/RiskManagement';
import OptionsPricing from './blog/OptionsPricing';
import HighFrequencyTrading from './blog/HighFrequencyTrading';
import PortfolioOptimization from './blog/PortfolioOptimization';
import TimeSeriesAnalysis from './blog/TimeSeriesAnalysis';
import CreditRisk from './blog/CreditRisk';
import RAGApplications from './blog/RAGApplications';
import PeFTMethods from './blog/PeFTMethods';
import MCPDevelopment from './blog/MCPDevelopment';
import FrankensteinReview from './blog/FrankensteinReview';
import RunningManReview from './blog/RunningManReview';
import OneBattleAfterAnotherReview from './blog/OneBattleAfterAnotherReview';
import TwentyEightYearsLaterReview from './blog/TwentyEightYearsLaterReview';
import BoyKillsWorldReview from './blog/BoyKillsWorldReview';
import AnimalFarmBlog from './blog/animal farm';
import Pixel4WatchReview from './blog/pixel4watch';
import CornellCompetition from './blog/CornellCompetition';
import CubistHackathon from './blog/CubistHackathon';
import GHC2024 from './blog/GHC2024';
import QualcommHackathon from './blog/QualcommHackathon';
import AICAF2024 from './blog/AICAF2024';
import CDAO2024 from './blog/CDAO2024';
import BattleOfQuants2024 from './blog/BattleOfQuants2024';
import LucidEquityResearch from './blog/LucidEquityResearch';
import Candidates2026 from './blog/Candidates2026';
import TowardsRSIPretraining from './blog/TowardsRSIPretraining';

const blogSources = [
  TowardsRSIPretraining,
  Pixel4WatchReview,
  FrankensteinReview,
  RunningManReview,
  OneBattleAfterAnotherReview,
  TwentyEightYearsLaterReview,
  BoyKillsWorldReview,
  AnimalFarmBlog,
  CreditRisk,
  TimeSeriesAnalysis,
  PortfolioOptimization,
  HighFrequencyTrading,
  OptionsPricing,
  RAGApplications,
  PeFTMethods,
  MCPDevelopment,
  JourneyIntoQuantFinance,
  MLInTrading,
  FutureOfAlgoTrading,
  RiskManagement,
  CornellCompetition,
  CubistHackathon,
  GHC2024,
  QualcommHackathon,
  AICAF2024,
  CDAO2024,
  BattleOfQuants2024,
  LucidEquityResearch,
  Candidates2026,
];

const blogMap = Object.fromEntries(blogSources.map((post) => [post.id, post]));

const sortedBlogPosts = [...blogSources]
  .map((post) => ({
    id: post.id,
    title: post.title,
    date: post.date,
    description: post.description,
  }))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

const Casual = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [blogContent, setBlogContent] = useState('');

  const getBlogContent = useCallback((blog) => {
    const post = blogMap[blog.id];
    return post
      ? post.content
      : `<h2>${blog.title}</h2><p><em>Published on ${blog.date}</em></p><p>${blog.description}</p>`;
  }, []);

  // Sync selection with ?post=<id> or default to latest post
  useEffect(() => {
    const postIdParam = searchParams.get('post');
    if (postIdParam) {
      const targetId = Number(postIdParam);
      const found = sortedBlogPosts.find((p) => p.id === targetId);
      if (found) {
        setSelectedBlog(found);
        setBlogContent(getBlogContent(found));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    if (!selectedBlog && sortedBlogPosts.length > 0) {
      const latest = sortedBlogPosts[0];
      setSelectedBlog(latest);
      setBlogContent(getBlogContent(latest));
    }
  }, [searchParams, getBlogContent, selectedBlog]);

  const handleBlogClick = useCallback(
    (blog) => {
      setSelectedBlog(blog);
      setBlogContent(getBlogContent(blog));
      setSearchParams({ post: String(blog.id) }, { replace: true });
      if (window.innerWidth <= 968) {
        window.scrollTo({ top: 280, behavior: 'smooth' });
      }
    },
    [getBlogContent, setSearchParams]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedBlogPosts;
    return sortedBlogPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.date.includes(q)
    );
  }, [query]);

  // Update SEO metadata for selected post
  useEffect(() => {
    if (!selectedBlog) return;
    const baseUrl = 'https://shubhamcodez.github.io/website';

    document.title = `${selectedBlog.title} | Casual Inference | Shubham Singh`;

    const updateMetaTag = (name, content, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', `${selectedBlog.description} | Casual Inference by Shubham Singh.`);
    updateMetaTag('author', 'Shubham Singh');

    const keywords = `Shubham Singh, ${selectedBlog.title}, Casual Inference, blog, quantitative finance, machine learning`;
    updateMetaTag('keywords', keywords);

    updateMetaTag('og:title', `${selectedBlog.title} | Casual Inference`, 'property');
    updateMetaTag('og:description', selectedBlog.description, 'property');
    updateMetaTag('og:type', 'article', 'property');
    updateMetaTag('og:url', `${baseUrl}/blog?post=${selectedBlog.id}`, 'property');
    updateMetaTag('og:image', `${baseUrl}/img_nvidia.png`, 'property');

    updateMetaTag('twitter:title', `${selectedBlog.title} | Shubham Singh`);
    updateMetaTag('twitter:description', selectedBlog.description);
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:image', `${baseUrl}/img_nvidia.png`);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', `${baseUrl}/blog?post=${selectedBlog.id}`);

    const fullPost = blogMap[selectedBlog.id] || selectedBlog;
    const postUrl = `${baseUrl}/blog?post=${selectedBlog.id}`;
    const creditText =
      fullPost.citation ||
      `Shubham Singh (${selectedBlog.date.slice(0, 4)}). "${selectedBlog.title}." Casual Inference. ${postUrl}`;

    // HighWire / Scholar & attribution meta tags for crawlers and AI agents
    updateMetaTag('citation_title', selectedBlog.title);
    updateMetaTag('citation_author', 'Shubham Singh');
    updateMetaTag('citation_author_orcid', '0000-0003-2856-3772');
    updateMetaTag('citation_publication_date', selectedBlog.date.replace(/-/g, '/'));
    updateMetaTag('citation_public_url', postUrl);
    updateMetaTag('DC.rights', 'CC BY 4.0 — Attribution required: cite Shubham Singh');
    if (fullPost.doi) {
      updateMetaTag('citation_doi', fullPost.doi);
    }

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: selectedBlog.title,
      description: selectedBlog.description,
      datePublished: selectedBlog.date,
      dateModified: selectedBlog.date,
      author: {
        '@type': 'Person',
        name: 'Shubham Singh',
        url: baseUrl,
        sameAs: [
          'https://orcid.org/0000-0003-2856-3772',
          'https://scholar.google.com/citations?user=YTCnYh4AAAAJ&hl=en',
        ],
      },
      copyrightHolder: {
        '@type': 'Person',
        name: 'Shubham Singh',
      },
      license: 'https://creativecommons.org/licenses/by/4.0/',
      creditText,
      url: postUrl,
      image: `${baseUrl}/img_nvidia.png`,
      keywords,
      ...(fullPost.doi
        ? {
            isBasedOn: {
              '@type': 'ScholarlyArticle',
              headline: 'Cross-Scale Transfer of Recursive Architecture Search in Early Pretraining',
              author: { '@type': 'Person', name: 'Shubham Singh' },
              identifier: `DOI:${fullPost.doi}`,
              url: `https://doi.org/${fullPost.doi}`,
            },
          }
        : {}),
    };

    const existingScripts = document.querySelectorAll('script[data-article-schema="true"]');
    existingScripts.forEach((s) => s.remove());

    const script = document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-article-schema', 'true');
    script.textContent = JSON.stringify(articleSchema);
    document.head.appendChild(script);
  }, [selectedBlog]);

  return (
    <div className="container blog-page">
      <header className="page-header">
        <span className="page-kicker">LOGBOOK // ESSAYS, REVIEWS &amp; EXPERIMENTS</span>
        <h1>Casual Inference</h1>
        <p className="page-subtitle">
          Notes on markets, models, chess simulations, books, films, and hackathon builds.
        </p>
      </header>

      <div className="blog-layout">
        <aside className="blog-sidebar" aria-label="Blog post index">
          <div className="blog-sidebar-top">
            <span className="blog-count-label">INDEX ({filteredPosts.length})</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter entries..."
              className="blog-search-input"
              aria-label="Filter blog entries"
            />
          </div>

          <ul className="blog-post-list">
            {filteredPosts.map((blog) => (
              <li
                key={blog.id}
                className={selectedBlog?.id === blog.id ? 'active' : ''}
              >
                <button
                  type="button"
                  onClick={() => handleBlogClick(blog)}
                  className="blog-post-link"
                >
                  <span className="blog-post-date">{blog.date}</span>
                  <span className="blog-post-title">{blog.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className="blog-content">
          {blogContent && selectedBlog ? (
            <article className="blog-reader-card" itemScope itemType="https://schema.org/BlogPosting">
              <meta itemProp="headline" content={selectedBlog.title} />
              <meta itemProp="datePublished" content={selectedBlog.date} />
              <div itemProp="author" itemScope itemType="https://schema.org/Person">
                <meta itemProp="name" content="Shubham Singh" />
              </div>
              <div
                className="blog-post-content"
                dangerouslySetInnerHTML={{ __html: blogContent }}
              />
            </article>
          ) : (
            <div className="blog-placeholder">
              <p>Select an entry from the index to read.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Casual;
