import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  MapPin,
} from 'lucide-react';

import {
  pilotConstituency,
  pilotPoliticians,
  pilotProjects,
} from '../data/mockData';

const statusIcon = {
  COMPLETED: Check,
  ONGOING: Clock3,
  DELAYED: Clock3,
};

export default function Constituency() {
  return (
    <main className="detail-page wrap">
      <a className="back-link" href="/">
        <ArrowLeft size={16} />
        Back to HamaraNeta
      </a>

      <header className="constituency-header">
        <div>
          <p className="eyebrow">Pilot constituency</p>

          <h1>{pilotConstituency.name}</h1>

          <p className="detail-meta">
            {pilotConstituency.district} · {pilotConstituency.state}
          </p>
        </div>

        <div className="geo-card">
          <MapPin size={17} />

          <span>
            {pilotConstituency.assembly} Assembly
            <br />
            {pilotConstituency.lokSabha} Lok Sabha
          </span>
        </div>
      </header>

      <section className="stats-strip">
        <div>
          <strong>{pilotConstituency.trackedProjects}</strong>
          <span>projects tracked</span>
        </div>

        <div>
          <strong>{pilotConstituency.completedProjects}</strong>
          <span>completed</span>
        </div>

        <div>
          <strong>{pilotConstituency.ongoingProjects}</strong>
          <span>ongoing</span>
        </div>

        <div>
          <strong>{pilotConstituency.delayedProjects}</strong>
          <span>delayed</span>
        </div>
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <span>01</span>
          <h2>Your representatives</h2>
        </div>

        <div className="compact-reps">
          {pilotPoliticians.map((person) => (
            <a
              className="compact-rep"
              href={`/politician/${person.slug}`}
              key={person.slug}
            >
              <div>
                <span className="tag">{person.office}</span>

                <h3>{person.name}</h3>

                <p>
                  {person.party} · {person.constituency}
                </p>
              </div>

              <div className="compact-score">
                <strong>{person.score.toFixed(1)}</strong>
                <span>/10</span>
                <ArrowRight size={17} />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <span>02</span>
          <h2>Projects we're tracking</h2>
        </div>

        <div className="project-list">
          {pilotProjects.map((project) => {
            const Icon = statusIcon[project.status] || Clock3;

            return (
              <article
                className="project-row"
                key={project.name}
              >
                <div
                  className={`status-icon ${project.status.toLowerCase()}`}
                >
                  <Icon size={15} />
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.locality}</span>
                  </div>

                  <h3>{project.name}</h3>
                </div>

                <div className="project-right">
                  <strong>{project.amount}</strong>
                  <span>{project.status.replace('_', ' ')}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="evidence-callout">
        <p className="eyebrow">The standard</p>

        <h2>
          A project only counts as someone's work when the evidence supports
          the connection.
        </h2>

        <p>
          HamaraNeta will separate government execution from political claims,
          and show the source for each attribution.
        </p>
      </section>
    </main>
  );
}