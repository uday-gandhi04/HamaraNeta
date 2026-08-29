import { useState } from 'react';
import { ArrowRight, Landmark, MapPinned, Search, ShieldCheck } from 'lucide-react';
import { pilotConstituency, pilotPoliticians } from '../data/mockData';

function Metric({ label, value }) {
  return (
    <div className="metric-row">
      <span>{label}</span>
      <div className="metric-line">
        <i style={{ width: `${Number(value) * 10}%` }} />
      </div>
      <b>{Number(value).toFixed(1)}</b>
    </div>
  );
}

function Timeline({ year, text, current }) {
  return (
    <div className="timeline-item">
      <div className={current ? 'dot active' : 'dot'} />
      <strong>{year}</strong>
      <span>{text}</span>
    </div>
  );
}

function Money({ label, amount, pct }) {
  return (
    <div className="money-row">
      <div>
        <strong>{label}</strong>
        <span>{amount}</span>
      </div>
      <div className="money-track">
        <i style={{ width: pct }} />
      </div>
      <small>{pct}</small>
    </div>
  );
}

export default function Home() {
  const [query, setQuery] = useState('');

  const search = query.trim().toLowerCase();

  const results = [
    ...pilotPoliticians.map((p) => ({ ...p, kind: 'politician' })),
    { ...pilotConstituency, slug: 'shegaon', kind: 'constituency' },
  ].filter((item) => {
    if (!search) return false;

    const text = [
      item.name,
      item.fullName,
      item.constituency,
      item.district,
      item.state,
      item.assembly,
      item.lokSabha,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return text.includes(search);
  });

  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">Civic accountability, without the noise.</p>

          <h1>
            Know who represents you.
            <br />
            <em>Know what they've done.</em>
          </h1>

          <p className="lede">
            HamaraNeta brings together verified public records, constituency
            projects and legislative activity — then turns the evidence into a
            simple report card.
          </p>

          <div className="search-wrap">
            <Search size={20} aria-hidden="true" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your city, constituency or politician"
              aria-label="Search"
            />

            <span className="search-key">/</span>
          </div>

          {search && (
            <div className="search-results">
              {results.length === 0 && (
                <div className="search-empty">
                  Nothing found yet. The pilot currently covers Shegaon and
                  Buldhana.
                </div>
              )}

              {results.map((item) =>
                item.kind === 'constituency' ? (
                  <a
                    className="result"
                    href={`/constituency/${item.slug}`}
                    key="shegaon"
                  >
                    <MapPinned size={16} />

                    <span>
                      <strong>{item.name}</strong>
                      <small>
                        Constituency · {item.district}, {item.state}
                      </small>
                    </span>
                  </a>
                ) : (
                  <a
                    className="result"
                    href={`/politician/${item.slug}`}
                    key={item.slug}
                  >
                    <Landmark size={16} />

                    <span>
                      <strong>{item.name}</strong>
                      <small>
                        {item.office} · {item.party}
                      </small>
                    </span>
                  </a>
                )
              )}
            </div>
          )}
        </div>

        <div className="hero-mark" aria-hidden="true">
          <div className="score-face">
            <span>6.4</span>
            <small>/10</small>
          </div>

          <div className="score-caption">
            A score is only useful when
            <br />
            you can see the evidence.
          </div>
        </div>
      </section>

      <section className="band dark wrap-wide">
        <div className="band-inner">
          <p className="eyebrow inverse">Pilot constituency</p>

          <div className="pilot-row">
            <div>
              <h2>Shegaon</h2>
              <p>Buldhana · Maharashtra</p>
            </div>

            <a
              className="text-link inverse-link"
              href="/constituency/shegaon"
            >
              Explore constituency
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-heading">
          <span>01</span>
          <h2>Your representatives</h2>
        </div>

        <div className="rep-grid">
          {pilotPoliticians.map((person, index) => (
            <article
              className={`rep-card ${index === 0 ? 'featured' : ''}`}
              key={person.slug}
            >
              <div className="card-top">
                <span className="tag">
                  {person.office} · {person.constituency}
                </span>

                <span className="data-dot high">
                  {person.confidence}
                </span>
              </div>

              <h3>{person.name}</h3>

              <div className="rep-score">
                <strong>{person.score.toFixed(1)}</strong>
                <span>/ 10</span>
              </div>

              <div className="mini-bars">
                <Metric
                  label="Legislative"
                  value={person.scores.legislative}
                />

                <Metric
                  label="Development"
                  value={person.scores.development}
                />

                <Metric
                  label="Transparency"
                  value={person.scores.transparency}
                />
              </div>

              <a
                href={`/politician/${person.slug}`}
                className="text-link"
              >
                View report card
                <ArrowRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="paper-section wrap-wide">
        <div className="wrap section split">
          <div className="split-title">
            <span>02</span>
            <h2>What happened here?</h2>
          </div>

          <div>
            <p className="big-copy">
              We don't start with a score. We start with the record.
            </p>

            <div className="timeline">
              {pilotPoliticians[0].history.map((item) => (
                <Timeline key={item.year} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-heading">
          <span>03</span>
          <h2>Where did the money go?</h2>
        </div>

        <div className="money-layout">
          <div className="money-number">
            <span>₹</span>
            <strong>5.32</strong>
            <small>crore tracked · prototype data</small>
          </div>

          <div className="money-list">
            <Money
              label="Infrastructure"
              amount="₹3.80 Cr"
              pct="71%"
            />

            <Money
              label="Education"
              amount="₹1.10 Cr"
              pct="21%"
            />

            <Money
              label="Healthcare"
              amount="₹0.42 Cr"
              pct="8%"
            />
          </div>
        </div>
      </section>

      <section id="sources" className="evidence wrap-wide">
        <div className="wrap evidence-grid">
          <div>
            <p className="eyebrow">04 · Evidence first</p>
            <h2>Every important number gets a trail.</h2>
          </div>

          <div className="evidence-copy">
            <p>
              Government records, Parliament data, election affidavits and
              verified secondary sources are stored alongside the metric they
              support.
            </p>

            <div className="source-note">
              <ShieldCheck size={18} />

              <span>
                Prototype figures are clearly labelled until they are connected
                to verified source records.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section final-note">
        <div className="final-box">
          <p className="eyebrow">05 · The rule</p>

          <h2>
            We don't decide who's good.
            <br />
            <em>We show you the evidence.</em>
          </h2>

          <p>Scores summarize the record. They never replace it.</p>
        </div>
      </section>
    </>
  );
}