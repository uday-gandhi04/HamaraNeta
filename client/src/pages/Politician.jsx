import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";

import { getPolitician } from "../lib/api";

function formatMetricName(value = "") {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatMetricValue(metric) {
  const value = metric?.value;

  if (
    typeof value === "number" &&
    metric?.metric?.toLowerCase().includes("percentage")
  ) {
    return `${value}%`;
  }

  return value ?? "—";
}

function formatBenchmark(metric) {
  const benchmark = metric?.benchmark;

  if (!benchmark) return "";

  const parts = [];

  if (benchmark.stateAverage !== undefined) {
    parts.push(`State avg. ${benchmark.stateAverage}`);
  }

  if (benchmark.nationalAverage !== undefined) {
    parts.push(`National avg. ${benchmark.nationalAverage}`);
  }

  return parts.join(" · ");
}

export default function Politician({ slug }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadPolitician() {
      try {
        setLoading(true);
        setError("");

        const result = await getPolitician(slug);

        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load this politician.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPolitician();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const currentTerm = useMemo(() => {
    if (!data?.terms?.length) return null;

    return (
      data.terms.find((term) => term.status === "CURRENT") ||
      data.terms.find((term) => term.status === "current") ||
      data.terms[0]
    );
  }, [data]);

  if (loading) {
    return (
      <main className="detail-page wrap">
        <p className="eyebrow">Loading record</p>
        <h1>Fetching the public record...</h1>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="detail-page wrap">
        <a className="back-link" href="/">
          <ArrowLeft size={16} />
          Back to HamaraNeta
        </a>

        <section className="detail-section">
          <p className="eyebrow">Record unavailable</p>

          <h1>{error || "Politician not found."}</h1>

          <p className="detail-meta">
            Make sure the HamaraNeta API and MongoDB are running.
          </p>
        </section>
      </main>
    );
  }

  const { politician, terms = [], metrics = [], projects = [], score } = data;

  const categoryLabels = {
    legislative: "Legislative",
    development: "Development",
    publicMoney: "Public money",
    representation: "Representation",
    transparency: "Transparency",
  };

  return (
    <main className="detail-page wrap">
      <a className="back-link" href="/">
        <ArrowLeft size={16} />
        Back to HamaraNeta
      </a>

      <header className="detail-header">
        <div>
          <p className="eyebrow">
            {politician.type || currentTerm?.office || "Representative"}
            {" · "}
            {currentTerm?.constituencyId?.name ||
              currentTerm?.constituencyName ||
              "Constituency unavailable"}
          </p>

          <h1>{politician.name}</h1>

          <p className="detail-meta">
            {politician.party?.abbreviation ||
              politician.party?.name ||
              "Party unavailable"}
            {" · "}
            {politician.fullName || politician.name}
          </p>
        </div>

        <div className="detail-score">
          {score?.overall !== null && score?.overall !== undefined ? (
            <>
              <strong>{score.overall}</strong>
              <span>/10</span>
              <small>overall report card</small>
            </>
          ) : (
            <>
              <strong>—</strong>
              <span>/10</span>
              <small>not enough data yet</small>
            </>
          )}
        </div>
      </header>

      <div className="confidence-strip">
        <ShieldCheck size={17} />

        <span>
          <strong>
            {currentTerm?.dataConfidence || "MEDIUM"} data confidence.
          </strong>{" "}
          This record is being read from the HamaraNeta database.
        </span>
      </div>

      <section className="detail-grid">
        <div className="detail-main">
          <section className="detail-section">
            <div className="section-heading">
              <span>01</span>
              <h2>Score breakdown</h2>
            </div>

            <div className="score-table">
              {Object.entries(categoryLabels).map(([key, label]) => {
                const value = score?.categories?.[key];

                return (
                  <div className="score-row" key={key}>
                    <span>{label}</span>

                    <div className="metric-line">
                      <i
                        style={{
                          width:
                            typeof value === "number" ? `${value * 10}%` : "0%",
                        }}
                      />
                    </div>

                    <strong>
                      {typeof value === "number" ? value.toFixed(1) : "—"}
                    </strong>
                  </div>
                );
              })}
            </div>

            <p className="detail-meta">
              Scores are calculated only from verified metrics currently
              available for this representative. Missing data is not treated as
              a zero.
            </p>

            <div className="score-coverage">
              <span>Data coverage</span>

              <strong>{score?.coverage?.percentage ?? 0}%</strong>

              <small>
                {score?.coverage?.availableCategories ?? 0} of{" "}
                {score?.coverage?.totalCategories ?? 5} categories available
              </small>
            </div>
          </section>

          <section className="detail-section">
            <div className="section-heading">
              <span>02</span>
              <h2>Legislative record</h2>
            </div>

            {metrics.length === 0 ? (
              <p className="detail-meta">
                No metric records have been imported yet.
              </p>
            ) : (
              <div className="facts-grid">
                {metrics.map((metric) => (
                  <div className="fact" key={metric._id || metric.metric}>
                    <span>{formatMetricName(metric.metric)}</span>

                    <strong>{formatMetricValue(metric)}</strong>

                    <small>
                      {formatBenchmark(metric) ||
                        metric.confidence ||
                        "Verified metric"}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="detail-section">
            <div className="section-heading">
              <span>03</span>
              <h2>Political history</h2>
            </div>

            {terms.length === 0 ? (
              <p className="detail-meta">
                No political terms have been imported yet.
              </p>
            ) : (
              <div className="history-list">
                {terms.map((term) => (
                  <div className="history-row" key={term._id}>
                    <strong>{term.electionYear || "—"}</strong>

                    <span>
                      {term.office || "Representative"}
                      {" · "}
                      {term.party || "Party unavailable"}
                      {" · "}
                      {term.status === "CURRENT"
                        ? "Current term"
                        : "Completed term"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="detail-section">
            <div className="section-heading">
              <span>04</span>
              <h2>Linked projects</h2>
            </div>

            {projects.length === 0 ? (
              <p className="detail-meta">
                No projects have been linked to this politician yet.
              </p>
            ) : (
              <div className="project-list">
                {projects.map((project) => (
                  <article className="project-row" key={project._id}>
                    <div className="status-icon">
                      <span />
                    </div>

                    <div className="project-info">
                      <div className="project-meta">
                        <span>
                          {project.department || "Department unavailable"}
                        </span>

                        <span>
                          {project.location?.locality || "Location unavailable"}
                        </span>
                      </div>

                      <h3>{project.name}</h3>
                    </div>

                    <div className="project-right">
                      <strong>
                        {project.cost?.sanctioned
                          ? `₹${Number(project.cost.sanctioned).toLocaleString(
                              "en-IN",
                            )}`
                          : "—"}
                      </strong>

                      <span>{project.status || "Unknown"}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="detail-aside">
          <div className="aside-box">
            <p className="eyebrow">What this means</p>

            <p>
              HamaraNeta keeps the underlying public record separate from the
              final score. Evidence comes first; scoring comes afterwards.
            </p>

            <a href="#sources" className="text-link">
              See methodology
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="aside-box" id="sources">
            <p className="eyebrow">Evidence trail</p>

            {metrics.length === 0 ? (
              <p>
                Source records will appear here as the data pipeline is
                connected.
              </p>
            ) : (
              <div className="source-list">
                {metrics.map((metric) => (
                  <div
                    className="source-item"
                    key={metric._id || metric.metric}
                  >
                    <strong>{formatMetricName(metric.metric)}</strong>

                    {metric.sourceId?.url ? (
                      <a
                        className="source-button"
                        href={metric.sourceId.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>
                          {metric.sourceId.publisher || "Open source"}
                        </span>

                        <ExternalLink size={15} />
                      </a>
                    ) : (
                      <span className="detail-meta">Source unavailable</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}
