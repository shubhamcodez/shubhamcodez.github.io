import React from 'react';

// Consolidated Tables 1 & 2 of Singh (IJEAST 2023, DOI: 10.33564/IJEAST.2023.v07i10.026)
const EARTH_OBS_DATASETS = [
  { variable: 'Soil Moisture', name: 'Copernicus C3S Gridded Soil Moisture', spatial: '0.25° × 0.25°', temporal: '1978 – Present', cadence: '10-day', selected: false },
  { variable: 'Soil Moisture', name: 'NASA–USDA Global Surface Soil Moisture', spatial: '0.25° × 0.25°', temporal: '2015 – 2020', cadence: '3-day', selected: false },
  { variable: 'Soil Moisture', name: 'NASA–USDA Enhanced Surface Soil Moisture', spatial: '10 km × 10 km', temporal: '2015 – 2020', cadence: '3-day', selected: true },
  { variable: 'Temperature', name: 'NOAA CPC Global Unified Temperature', spatial: '0.5° × 0.5°', temporal: '1979 – Present', cadence: 'Daily', selected: false },
  { variable: 'Temperature', name: 'WorldClim 2.1 Climate Surfaces', spatial: '2.5 arc-min', temporal: '1970 – 2018', cadence: 'Monthly', selected: false },
  { variable: 'Temperature', name: 'CRU TS v4.06 High-Resolution Grid', spatial: '0.5° × 0.5°', temporal: '1901 – 2021', cadence: 'Monthly', selected: false },
  { variable: 'Temperature', name: 'CHELSA v2.1 Climatologies', spatial: '30 arc-sec', temporal: '1980 – 2019', cadence: 'Monthly', selected: false },
  { variable: 'Temperature', name: 'HadEX3 Land In-Situ Extremes', spatial: '1.25° × 1.875°', temporal: '1901 – 2018', cadence: 'Daily', selected: false },
  { variable: 'Temperature', name: 'Berkeley Earth Land/Ocean Record', spatial: '1° × 1°', temporal: '1833 – Present', cadence: 'Monthly', selected: false },
  { variable: 'Temp. & Precip.', name: 'Copernicus ERA5-Land Monthly Reanalysis', spatial: '0.1° (~9 km)', temporal: '1950 – Present', cadence: 'Monthly', selected: true },
  { variable: 'Precipitation', name: 'NOAA NCEP CPC CAMS_OPI v0208', spatial: '2.5° × 2.5°', temporal: '1979 – Present', cadence: 'Monthly', selected: false },
  { variable: 'Precipitation', name: 'CHIRPS InfraRed + Station Precipitation', spatial: '0.05° × 0.05°', temporal: '1981 – 2022', cadence: 'Daily / Monthly', selected: false },
];

// Exact Telangana Mandal normalized deviance rankings from Tables 3–8 (pp. 180–181)
const SOIL_MOISTURE_DEVIANCE = {
  top: [
    { mandal: 'Chinnambavi', val: 1.0 },
    { mandal: 'Pentlavelli', val: 0.968607 },
    { mandal: 'Kuravi', val: 0.552656 },
    { mandal: 'Adavidevulapally', val: 0.533208 },
    { mandal: 'Dornakal', val: 0.529491 },
  ],
  bottom: [
    { mandal: 'Balapur', val: -1.0 },
    { mandal: 'Shamshabad', val: -0.96492 },
    { mandal: 'Rajendranagar', val: -0.92257 },
    { mandal: 'Hayathnagar', val: -0.88956 },
    { mandal: 'Bandlaguda', val: -0.88618 },
  ],
};

const TEMP_ANOMALY_DEVIANCE = {
  coolest: [
    { mandal: 'Aswaraopeta', val: -1.0 },
    { mandal: 'Dammapeta', val: -0.97605 },
    { mandal: 'Sathupally', val: -0.95808 },
    { mandal: 'Mulakalapally', val: -0.88323 },
    { mandal: 'Annapureddipalle', val: -0.87725 },
  ],
  warmest: [
    { mandal: 'Bheemaram', val: 1.0 },
    { mandal: 'Mandamarri', val: 1.0 },
    { mandal: 'Naspur', val: 0.997006 },
  ],
};

const PRECIP_ANOMALY_DEVIANCE = {
  wettest: [
    { mandal: 'Abdullapurmet', val: 1.0 },
    { mandal: 'Achampet', val: 0.996643 },
    { mandal: 'Adavidevulapally', val: 0.993208 },
    { mandal: 'Addagudur', val: 0.989825 },
    { mandal: 'Addakal', val: 0.986468 },
  ],
  driest: [
    { mandal: 'Dhoolumitta', val: -1.0 },
    { mandal: 'Masaipet', val: -0.99657 },
    { mandal: 'Chowtakur', val: -0.99313 },
    { mandal: 'Chandur', val: -0.9897 },
    { mandal: 'Mosra', val: -0.98626 },
  ],
};

const ClimateResilientAgriculture = () => {
  return (
    <>
      <div className="paper-kpi-grid" role="region" aria-label="Headline Telangana positive deviance metrics">
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">10 km Grid</span>
          <span className="paper-kpi-label">NASA–USDA Enhanced Surface Soil Moisture resolution at 3-day cadence</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">1950 – Present</span>
          <span className="paper-kpi-label">Copernicus ERA5-Land baseline used for in-situ temperature &amp; rainfall anomalies</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">STL + OLS Slope</span>
          <span className="paper-kpi-label">Loess seasonal-trend decomposition isolating mandal-level resilience trajectories</span>
        </div>
        <div className="paper-kpi-card">
          <span className="paper-kpi-val">UNDP DiCRA</span>
          <span className="paper-kpi-label">Open geospatial policy platform deployed for Telangana agricultural adaptation</span>
        </div>
      </div>

      <section className="paper-section">
        <h2>Motivation &amp; Data-Powered Positive Deviance (DPPD)</h2>
        <p>
          Rising surface temperatures and erratic monsoon rainfall disproportionately threaten smallholder agriculture across India:
          empirical agronomic benchmarks cited in Section II show that each <strong>+1°C global temperature increase</strong> depresses yields by{' '}
          <strong>7.4% in maize</strong>, <strong>6.0% in wheat</strong>, <strong>3.2% in rice</strong>, and <strong>3.1% in soybean</strong>.
          Rather than imposing top-down prescriptions, <strong>Data-Powered Positive Deviance (DPPD)</strong> combines satellite earth
          observation with time-series decomposition to identify sub-districts (<em>mandals</em>) in <strong>Telangana, India</strong> that
          sustain superior soil-moisture retention and favorable micro-climatic trajectories despite facing comparable regional climate stress.
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 250"
              role="img"
              aria-label="Two-part visualization showing staple crop yield loss per +1 degree Celsius warming and the 4-stage STL Data-Powered Positive Deviance pipeline"
            >
              <defs>
                <marker id="craArrGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E5B869" />
                </marker>
              </defs>

              {/* Left Panel: Staple Crop Sensitivity per +1C */}
              <g transform="translate(18, 16)">
                <rect x="0" y="0" width="320" height="218" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#D98A7C" fontFamily="var(--font-mono)" fontSize="9.8" letterSpacing="0.04em">
                  YIELD LOSS PER +1°C WARMING (SEC. II)
                </text>

                {[
                  { crop: 'Maize', loss: 7.4, c: '#D98A7C', f: 'rgba(217,138,124,0.36)' },
                  { crop: 'Wheat', loss: 6.0, c: '#D98A7C', f: 'rgba(217,138,124,0.28)' },
                  { crop: 'Rice', loss: 3.2, c: '#E5B869', f: 'rgba(229,184,105,0.28)' },
                  { crop: 'Soybean', loss: 3.1, c: '#E5B869', f: 'rgba(229,184,105,0.24)' },
                ].map((d, i) => {
                  const y = 48 + i * 38;
                  const w = (d.loss / 8.5) * 170;
                  return (
                    <g key={d.crop}>
                      <text x="76" y={y + 13} textAnchor="end" fill="#E6EAF2" fontSize="10.8">
                        {d.crop}
                      </text>
                      <rect x="86" y={y + 1} width={w} height="16" rx="2.5" fill={d.f} stroke={d.c} strokeWidth="1" />
                      <text x={92 + w} y={y + 13} fill={d.c} fontFamily="var(--font-mono)" fontSize="9.8" fontWeight="600">
                        −{d.loss.toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
                <text x="16" y="206" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.8">
                  Source benchmark: Zhao et al. (2017) / Vogel et al. (2019)
                </text>
              </g>

              {/* Right Panel: DPPD + STL Methodology Workflow (Paper Fig. 2 & Sec. III) */}
              <g transform="translate(354, 16)">
                <rect x="0" y="0" width="508" height="218" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                <text x="16" y="23" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.8" letterSpacing="0.04em">
                  DPPD GEOSPATIAL ANOMALY &amp; STL TREND-SLOPE WORKFLOW (FIG. 2 &amp; SEC. III)
                </text>

                {[
                  { x: 16, y: 42, w: 224, t: '1. Climatological Baseline', s: '30–50 yr reference μ_clim (ERA5 / NASA-USDA)' },
                  { x: 268, y: 42, w: 224, t: '2. Anomaly Extraction', s: 'A(t) = (X_obs(t) − μ_clim) / μ_clim per grid cell' },
                  { x: 16, y: 128, w: 224, t: '3. Loess STL Decomposition', s: 'Y_m(t) = Trend_m(t) + Seasonal_m(t) + Residual' },
                  { x: 268, y: 128, w: 224, t: '4. Mandal OLS Trend Ranking', s: 'Slope β_m = d(Trend_m)/dt → Normalize [−1, +1]' },
                ].map((b) => (
                  <g key={b.t}>
                    <rect x={b.x} y={b.y} width={b.w} height="64" rx="6" fill="rgba(16,20,30,0.92)" stroke="rgba(229,184,105,0.3)" />
                    <text x={b.x + 12} y={b.y + 24} fill="#F4F6FA" fontSize="11.2" fontWeight="500">{b.t}</text>
                    <text x={b.x + 12} y={b.y + 44} fill="#9CC0F9" fontFamily="var(--font-mono)" fontSize="9">{b.s}</text>
                  </g>
                ))}

                <line x1="240" y1="74" x2="266" y2="74" stroke="#E5B869" strokeWidth="1.3" markerEnd="url(#craArrGold)" />
                <path d="M 380 106 L 380 117 L 128 117 L 128 126" fill="none" stroke="#E5B869" strokeWidth="1.3" markerEnd="url(#craArrGold)" />
                <line x1="240" y1="160" x2="266" y2="160" stroke="#E5B869" strokeWidth="1.3" markerEnd="url(#craArrGold)" />
              </g>
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 1 (Paper Fig. 2 &amp; Sec. II–III)</span>
            Agronomic thermal sensitivity benchmark alongside the four-step Data-Powered Positive Deviance (DPPD) pipeline: climatological anomaly normalization followed by Loess Seasonal-Trend decomposition (STL) and coordinate-wise OLS trend-slope ranking across Telangana mandals.
          </figcaption>
        </figure>
      </section>

      <section className="paper-section">
        <h2>Earth-Observation &amp; Reanalysis Datasets Evaluated</h2>
        <p>
          Twelve public satellite and meteorological datasets were audited across spatial resolution, baseline length, and revisit cadence
          before selecting <strong>NASA–USDA Enhanced Surface Soil Moisture (10 km, 3-day)</strong> and <strong>Copernicus ERA5-Land (1950–present, monthly)</strong> for Telangana mandal-scale modeling:
        </p>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 1 (Paper Tables 1 &amp; 2) · Public Gridded Soil Moisture, Temperature &amp; Precipitation Datasets Audited</div>
          <table>
            <thead>
              <tr>
                <th>Climatic Axis</th>
                <th>Dataset / Mission</th>
                <th>Spatial Resolution</th>
                <th>Temporal Coverage</th>
                <th>Cadence</th>
                <th>Study Role</th>
              </tr>
            </thead>
            <tbody>
              {EARTH_OBS_DATASETS.map((d) => (
                <tr key={d.name}>
                  <td><strong>{d.variable}</strong></td>
                  <td>{d.name}</td>
                  <td><code>{d.spatial}</code></td>
                  <td>{d.temporal}</td>
                  <td>{d.cadence}</td>
                  <td>
                    <span className={`paper-pill ${d.selected ? 'paper-pill-gold' : ''}`}>
                      {d.selected ? 'Selected Primary' : 'Benchmarked'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="paper-section">
        <h2>Telangana Mandal-Level Deviance Results</h2>
        <p>
          Applying STL trend-slope regression and min–max normalization onto <code>[−1, +1]</code> across Telangana&apos;s administrative
          mandals surfaces clear geographic positive and negative deviants across all three agro-climatic variables:
        </p>

        <figure className="paper-figure">
          <div className="paper-figure-canvas">
            <svg
              className="paper-svg"
              viewBox="0 0 880 318"
              role="img"
              aria-label="Three-panel diverging horizontal bar chart of Top and Bottom Telangana Mandals across Soil Moisture, Temperature Anomalies, and Precipitation Anomalies"
            >
              {[
                {
                  title: 'A · SOIL MOISTURE DEVIANCE',
                  sub: 'Tables 3 & 4 (Resilient vs. Urban/Dry)',
                  rows: [
                    ...SOIL_MOISTURE_DEVIANCE.top.slice(0, 4),
                    ...SOIL_MOISTURE_DEVIANCE.bottom.slice(0, 4).reverse(),
                  ],
                },
                {
                  title: 'B · TEMPERATURE ANOMALY',
                  sub: 'Tables 5 & 6 (Coolest vs. Warmest)',
                  rows: [
                    ...TEMP_ANOMALY_DEVIANCE.coolest.slice(0, 4),
                    ...TEMP_ANOMALY_DEVIANCE.warmest,
                  ],
                },
                {
                  title: 'C · PRECIPITATION ANOMALY',
                  sub: 'Tables 7 & 8 (Wettest vs. Driest)',
                  rows: [
                    ...PRECIP_ANOMALY_DEVIANCE.wettest.slice(0, 4),
                    ...PRECIP_ANOMALY_DEVIANCE.driest.slice(0, 4).reverse(),
                  ],
                },
              ].map((panel, pIdx) => {
                const gx = 16 + pIdx * 288;
                const zeroX = 168; // inside 272px card: leftbars go to 98, rightbars go to 238 (halfSpan = 64px)
                return (
                  <g key={panel.title} transform={`translate(${gx}, 14)`}>
                    <rect x="0" y="0" width="272" height="290" rx="8" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.075)" />
                    <text x="12" y="21" fill="#E5B869" fontFamily="var(--font-mono)" fontSize="9.6" letterSpacing="0.04em">
                      {panel.title}
                    </text>
                    <text x="12" y="36" fill="#8A94A6" fontSize="9.8">{panel.sub}</text>

                    <line x1={zeroX} y1="48" x2={zeroX} y2="262" stroke="rgba(255,255,255,0.2)" />
                    <text x={zeroX - 64} y="278" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.5">−1.0</text>
                    <text x={zeroX} y="278" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.5">0.0</text>
                    <text x={zeroX + 64} y="278" textAnchor="middle" fill="#667082" fontFamily="var(--font-mono)" fontSize="8.5">+1.0</text>

                    {panel.rows.map((r, rIdx) => {
                      const y = 54 + rIdx * 25.5;
                      const w = Math.abs(r.val) * 64;
                      // For temperature, negative anomaly (cooler) is favorable; for soil moisture & precip, positive is higher moisture/rain
                      const favorable = pIdx === 1 ? r.val < 0 : r.val > 0;
                      const color = favorable ? '#E5B869' : '#D98A7C';
                      const fill = favorable ? 'rgba(229,184,105,0.32)' : 'rgba(217,138,124,0.32)';
                      const bx = r.val >= 0 ? zeroX : zeroX - w;
                      return (
                        <g key={r.mandal}>
                          <text x="98" y={y + 11} textAnchor="end" fill="#E6EAF2" fontSize="9.2">
                            {r.mandal.length > 13 ? `${r.mandal.slice(0, 12)}…` : r.mandal}
                          </text>
                          <rect x={bx} y={y + 1} width={w} height="13" rx="2" fill={fill} stroke={color} strokeWidth="0.9" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
          <figcaption className="paper-figcaption">
            <span className="paper-fig-kicker">Figure 2 (Paper Figs. 3–5 &amp; Tables 3–8)</span>
            Normalized STL trend-slope deviance scores (<code>[−1.0, +1.0]</code>) across extreme Telangana mandals. Champagne gold denotes agronomically favorable regimes (positive soil-moisture retention in <em>Chinnambavi</em> and <em>Pentlavelli</em>, cooler thermal anomalies in <em>Aswaraopeta</em>, and positive rainfall trends in <em>Abdullapurmet</em> and <em>Adavidevulapally</em>).
          </figcaption>
        </figure>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 2 (Paper Tables 3 &amp; 4) · Telangana Mandal Normalized Soil Moisture Deviance Extremes</div>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Top-5 Positive Soil Moisture Mandals</th>
                <th className="paper-num">Normalized Deviance</th>
                <th>Bottom-5 Negative Soil Moisture Mandals</th>
                <th className="paper-num">Normalized Deviance</th>
              </tr>
            </thead>
            <tbody>
              {SOIL_MOISTURE_DEVIANCE.top.map((t, i) => {
                const b = SOIL_MOISTURE_DEVIANCE.bottom[i];
                return (
                  <tr key={t.mandal}>
                    <td><code>#{i + 1}</code></td>
                    <td><strong>{t.mandal}</strong></td>
                    <td className="paper-num paper-best">+{t.val.toFixed(6)}</td>
                    <td>{b.mandal}</td>
                    <td className="paper-num">{b.val.toFixed(5)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="paper-table-wrap">
          <div className="paper-table-caption">Table 3 (Paper Tables 5–8) · Temperature &amp; Precipitation Anomaly Extremes Across Telangana Mandals</div>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Coolest / Favorable Temp. Mandals (Table 5)</th>
                <th className="paper-num">Temp. Dev.</th>
                <th>Positive Precip. Trend (Table 8)</th>
                <th className="paper-num">Precip. Dev.</th>
                <th>Dry / Negative Precip. (Table 7)</th>
                <th className="paper-num">Precip. Dev.</th>
              </tr>
            </thead>
            <tbody>
              {PRECIP_ANOMALY_DEVIANCE.wettest.map((w, i) => {
                const c = TEMP_ANOMALY_DEVIANCE.coolest[i];
                const d = PRECIP_ANOMALY_DEVIANCE.driest[i];
                return (
                  <tr key={w.mandal}>
                    <td><code>#{i + 1}</code></td>
                    <td><strong>{c.mandal}</strong></td>
                    <td className="paper-num paper-best">{c.val.toFixed(5)}</td>
                    <td><strong>{w.mandal}</strong></td>
                    <td className="paper-num paper-ice">+{w.val.toFixed(6)}</td>
                    <td>{d.mandal}</td>
                    <td className="paper-num">{d.val.toFixed(5)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="paper-table-note">
            Highest warming temperature-anomaly mandals (Paper Table 6): <strong>Bheemaram</strong> (<code>+1.000000</code>), <strong>Mandamarri</strong> (<code>+1.000000</code>), and <strong>Naspur</strong> (<code>+0.997006</code>). Notably, <strong>Adavidevulapally</strong> ranks in the Top-5 for both soil moisture retention (<code>+0.533208</code>) and positive precipitation trend (<code>+0.993208</code>).
          </div>
        </div>
      </section>

      <section className="paper-section">
        <h2>Policy Deployment on UNDP DiCRA &amp; Limitations</h2>
        <ul>
          <li>
            <strong>Open Geospatial Platform Integration:</strong> Generated datasets and mandal-level deviance rankings were contributed to the open-access{' '}
            <a href="https://dicra.undp.org.in/" target="_blank" rel="noopener noreferrer" className="inline-accent-link">
              UNDP Data in Climate Resilient Agriculture (DiCRA)
            </a>{' '}
            platform (<a href="https://github.com/undpindia/dicra" target="_blank" rel="noopener noreferrer" className="inline-accent-link">github.com/undpindia/dicra</a>) to guide farmer training programs, targeted irrigation subsidies, and drought-preparedness policy in Telangana.
          </li>
          <li>
            <strong>Methodological Constraints:</strong> Ground-level longitudinal crop-yield records at mandal granularity remain limited in public archives, and satellite soil-moisture grids (10 km) smooth parcel-level irrigation differences, motivating future fusion with high-resolution optical/SAR parcel data.
          </li>
        </ul>
      </section>
    </>
  );
};

export default ClimateResilientAgriculture;
