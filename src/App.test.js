import React from 'react';
import { render, screen } from '@testing-library/react';
import PaperDetail from './components/PaperDetail';

let mockPaperId = 'cross-scale-recursive-architecture-search';

jest.mock(
  'react-router-dom',
  () => ({
    useParams: () => ({ paperId: mockPaperId }),
    useLocation: () => ({ pathname: `/research/${mockPaperId}`, search: '' }),
    Link: ({ to, children, ...rest }) => (
      <a href={to} {...rest}>
        {children}
      </a>
    ),
  }),
  { virtual: true }
);

const RESEARCH_SLUGS = [
  'cross-scale-recursive-architecture-search',
  'alignment-quality-index',
  'systems-engineering-llm',
  'kan-autoencoders',
  'bitcoin-risk-factors',
  'transformer-ethereum',
  'brainvoxgen',
  'climate-resilient-agriculture',
];

describe('All 8 /research/:paperId pages render figures, graphs, and quantitative tables', () => {
  test.each(RESEARCH_SLUGS)('/research/%s renders KPI cards, multiple figures, and tables cleanly', (slug) => {
    mockPaperId = slug;
    const { container } = render(<PaperDetail />);

    expect(screen.queryByText(/Paper Not Found/i)).not.toBeInTheDocument();

    const kpiCards = container.querySelectorAll('.paper-kpi-card');
    const figures = container.querySelectorAll('figure.paper-figure');
    const tables = container.querySelectorAll('table');

    expect(kpiCards.length).toBeGreaterThanOrEqual(4);
    expect(figures.length).toBeGreaterThanOrEqual(2);
    expect(tables.length).toBeGreaterThanOrEqual(1);

    const html = container.innerHTML;
    expect(html).not.toContain('NaN');
  });
});
