import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  MapPin,
  ShieldAlert,
} from "lucide-react";

import { getConstituency } from "../lib/api";

const statusIcon = {
  COMPLETED: Check,
  ONGOING: Clock3,
  DELAYED: ShieldAlert,
  ANNOUNCED: Clock3,
  SANCTIONED: Clock3,
};

function formatStatus(status = "") {
  return status.replace(/_/g, " ");
}

function formatAmount(value) {
  if (typeof value !== "number") {
    return "—";
  }

  return `₹${value.toLocaleString("en-IN")}`;
}

function RepresentativeCard({ term }) {
  const politician = term?.politicianId;

  if (!politician) {
    return null;
  }

  return (
    <a
      className="compact-rep"
      href={`/politician/${politician.slug}`}
    >
      <div>
        <span className="tag">
          {term.office}
        </span>

        <h3>{politician.name}</h3>

        <p>
          {politician.party?.abbreviation ||
            politician.party?.name ||
            "Party unavailable"}
          {" · "}
          {term.electionYear}
        </p>
      </div>

      <div className="compact-score">
        <span>
          {term.status === "CURRENT"
            ? "Current"
            : "Latest term"}
        </span>

        <ArrowRight size={17} />
      </div>
    </a>
  );
}

export default function Constituency({ slug = "shegaon" }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadConstituency() {
      try {
        setLoading(true);
        setError("");

        const result = await getConstituency(slug);

        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              "Unable to load this constituency."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadConstituency();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const assemblyRepresentative =
    data?.representatives?.assembly || [];

  const lokSabhaRepresentative =
    data?.representatives?.lokSabha || [];

  const projects = data?.projects || [];

  const stats = data?.projectStats || {
    total: 0,
    completed: 0,
    ongoing: 0,
    delayed: 0,
  };

  const location = data?.location;

  const representativeCount = useMemo(
    () =>
      assemblyRepresentative.length +
      lokSabhaRepresentative.length,
    [
      assemblyRepresentative.length,
      lokSabhaRepresentative.length,
    ]
  );

  if (loading) {
    return (
      <main className="detail-page wrap">
        <p className="eyebrow">
          Loading constituency
        </p>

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
          <p className="eyebrow">
            Record unavailable
          </p>

          <h1>
            {error ||
              "Constituency not found."}
          </h1>

          <p className="detail-meta">
            Make sure the HamaraNeta API and MongoDB
            are running.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="detail-page wrap">
      <a className="back-link" href="/">
        <ArrowLeft size={16} />
        Back to HamaraNeta
      </a>

      <header className="constituency-header">
        <div>
          <p className="eyebrow">
            Constituency record
          </p>

          <h1>{location?.name || "—"}</h1>

          <p className="detail-meta">
            {location?.district || "—"}
            {" · "}
            {location?.state || "—"}
          </p>
        </div>

        <div className="geo-card">
          <MapPin size={17} />

          <span>
            {data.assembly?.name ||
              "Assembly unavailable"}
            {" Assembly"}
            <br />
            {data.lokSabha?.name ||
              "Lok Sabha unavailable"}
            {" Lok Sabha"}
          </span>
        </div>
      </header>

      <section className="stats-strip">
        <div>
          <strong>{stats.total}</strong>
          <span>projects tracked</span>
        </div>

        <div>
          <strong>{stats.completed}</strong>
          <span>completed</span>
        </div>

        <div>
          <strong>{stats.ongoing}</strong>
          <span>ongoing</span>
        </div>

        <div>
          <strong>{stats.delayed}</strong>
          <span>delayed</span>
        </div>
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <span>01</span>
          <h2>Your representatives</h2>
        </div>

        <div className="compact-reps">
          {assemblyRepresentative.map((term) => (
            <RepresentativeCard
              key={`assembly-${term._id}`}
              term={term}
            />
          ))}

          {lokSabhaRepresentative.map((term) => (
            <RepresentativeCard
              key={`lok-sabha-${term._id}`}
              term={term}
            />
          ))}
        </div>

        {representativeCount === 0 && (
          <p className="detail-meta">
            No representative records are available
            for this constituency yet.
          </p>
        )}
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <span>02</span>
          <h2>Projects we're tracking</h2>
        </div>

        {projects.length === 0 ? (
          <p className="detail-meta">
            No verified projects are currently
            linked to this constituency.
          </p>
        ) : (
          <div className="project-list">
            {projects.map((project) => {
              const Icon =
                statusIcon[project.status] ||
                Clock3;

              return (
                <article
                  className="project-row"
                  key={project._id}
                >
                  <div
                    className={`status-icon ${(
                      project.status || ""
                    ).toLowerCase()}`}
                  >
                    <Icon size={15} />
                  </div>

                  <div className="project-info">
                    <div className="project-meta">
                      <span>
                        {project.department ||
                          "Department unavailable"}
                      </span>

                      <span>
                        {project.location?.locality ||
                          location?.name ||
                          "Location unavailable"}
                      </span>
                    </div>

                    <h3>{project.name}</h3>
                  </div>

                  <div className="project-right">
                    <strong>
                      {formatAmount(
                        project.cost?.sanctioned
                      )}
                    </strong>

                    <span>
                      {formatStatus(
                        project.status
                      )}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <span>03</span>
          <h2>Political history</h2>
        </div>

        <div className="history-list">
          {data.history?.assembly?.map((term) => (
            <div
              className="history-row"
              key={`assembly-history-${term._id}`}
            >
              <strong>
                {term.electionYear}
              </strong>

              <span>
                {term.politicianId?.name ||
                  "Unknown representative"}
                {" · "}
                Assembly
                {" · "}
                {term.status === "CURRENT"
                  ? "Current term"
                  : "Completed term"}
              </span>
            </div>
          ))}

          {data.history?.lokSabha?.map((term) => (
            <div
              className="history-row"
              key={`lok-history-${term._id}`}
            >
              <strong>
                {term.electionYear}
              </strong>

              <span>
                {term.politicianId?.name ||
                  "Unknown representative"}
                {" · "}
                Lok Sabha
                {" · "}
                {term.status === "CURRENT"
                  ? "Current term"
                  : "Completed term"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="evidence-callout">
        <p className="eyebrow">
          The standard
        </p>

        <h2>
          A project only counts as someone's work
          when the evidence supports the connection.
        </h2>

        <p>
          HamaraNeta separates government execution
          from political claims and keeps the source
          behind the record.
        </p>
      </section>
    </main>
  );
}