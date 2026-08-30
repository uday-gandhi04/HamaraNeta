import { useState } from "react";
import {
  ArrowRight,
  Landmark,
  MapPinned,
  Search,
  ShieldCheck,
} from "lucide-react";
import { pilotConstituency, pilotPoliticians } from "../data/mockData";
import { searchHamaraNeta } from "../lib/api";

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
      <div className={current ? "dot active" : "dot"} />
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
  const [query, setQuery] = useState("");

  const [searchResults, setSearchResults] = useState({
    politicians: [],
    constituencies: [],
  });

  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  const search = query.trim();

  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (!search) {
        setSearchResults({
          politicians: [],
          constituencies: [],
        });

        setSearching(false);
        setSearchError("");

        return;
      }

      try {
        setSearching(true);
        setSearchError("");

        const results = await searchHamaraNeta(search);

        setSearchResults(results);
      } catch (error) {
        console.error("Search failed:", error);

        setSearchResults({
          politicians: [],
          constituencies: [],
        });

        setSearchError("Search is temporarily unavailable.");
      } finally {
        setSearching(false);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [search]);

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
              {searching && (
                <div className="search-empty">Searching HamaraNeta...</div>
              )}

              {!searching &&
                !searchError &&
                searchResults.constituencies.length === 0 &&
                searchResults.politicians.length === 0 && (
                  <div className="search-empty">Nothing found.</div>
                )}

              {!searching && searchError && (
                <div className="search-empty">{searchError}</div>
              )}

              {!searching &&
                searchResults.constituencies.map((item) => {
                  const slug = item.matchedLocality
                    ? item.matchedLocality
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")
                    : item.slug;

                  return (
                    <a
                      className="result"
                      href={`/constituency/${slug}`}
                      key={`constituency-${item._id}`}
                    >
                      <MapPinned size={16} />

                      <span>
                        <strong>{item.matchedLocality || item.name}</strong>

                        <small>
                          {item.matchedLocality
                            ? `Locality · ${item.name} Assembly`
                            : `${item.type} · ${item.district}`}
                        </small>
                      </span>
                    </a>
                  );
                })}

              {!searching &&
                searchResults.politicians.map((person) => (
                  <a
                    className="result"
                    href={`/politician/${person.slug}`}
                    key={`politician-${person._id}`}
                  >
                    <Landmark size={16} />

                    <span>
                      <strong>{person.name}</strong>

                      <small>
                        {person.type}
                        {" · "}
                        {person.party?.abbreviation ||
                          person.party?.name ||
                          "Party unavailable"}
                      </small>
                    </span>
                  </a>
                ))}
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

            <a className="text-link inverse-link" href="/constituency/shegaon">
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
              className={`rep-card ${index === 0 ? "featured" : ""}`}
              key={person.slug}
            >
              <div className="card-top">
                <span className="tag">
                  {person.office} · {person.constituency}
                </span>

                <span className="data-dot high">{person.confidence}</span>
              </div>

              <h3>{person.name}</h3>

              <div className="rep-score">
                <strong>{person.score.toFixed(1)}</strong>
                <span>/ 10</span>
              </div>

              <div className="mini-bars">
                <Metric label="Legislative" value={person.scores.legislative} />

                <Metric label="Development" value={person.scores.development} />

                <Metric
                  label="Transparency"
                  value={person.scores.transparency}
                />
              </div>

              <a href={`/politician/${person.slug}`} className="text-link">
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
            <Money label="Infrastructure" amount="₹3.80 Cr" pct="71%" />

            <Money label="Education" amount="₹1.10 Cr" pct="21%" />

            <Money label="Healthcare" amount="₹0.42 Cr" pct="8%" />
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
