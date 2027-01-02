import { useState } from "react";

type RecognitionResult = {
  context: string;
  project: string;
  recognition: string;
};

type CompetitionRecord = {
  id: string;
  name: string;
  date: string;
  results: RecognitionResult[];
};

const competitionRecords: CompetitionRecord[] = [
  {
    id: "5th-robolution",
    name: "5th Robolution",
    date: "2026",
    results: [
      {
        context: "REGIONAL",
        project: "FLOODNAV",
        recognition: "Recognition for Promising Technology for Disaster Resilience"
      },
      {
        context: "REGIONAL",
        project: "E-Robot Quiz Bee",
        recognition: "2nd Place"
      },
      {
        context: "NATIONAL",
        project: "M.O.V.E.R.",
        recognition: "DOST-TAPI Choice Award"
      },
      {
        context: "NATIONAL",
        project: "M.O.V.E.R.",
        recognition: "3rd Place — Freestyle Category"
      },
      {
        context: "NATIONAL",
        project: "E-Robot Quiz Bee",
        recognition: "4th Place"
      }
    ]
  },
  {
    id: "4th-robolution",
    name: "4th Robolution",
    date: "SY 2025–2026",
    results: [
      {
        context: "REGIONAL",
        project: "E-Robot Quiz Bee",
        recognition: "5th Place"
      }
    ]
  },
  {
    id: "dstf",
    name: "Division Science & Technology Fair (DSTF)",
    date: "2025–2027",
    results: [
      {
        context: "SY 2026–2027",
        project: "M.O.V.E.R.",
        recognition: "1st Place — Research: Robotics & Intelligent Machines Category"
      },
      {
        context: "SY 2025–2026",
        project: "Sumo Bot Robotics",
        recognition: "1st Place — Junior High School Category"
      }
    ]
  },
  {
    id: "braniac-robotics",
    name: "Braniac Robotics Competition",
    date: "JAN 2026",
    results: [
      {
        context: "CONCEPT CATEGORY",
        project: "Robotics Competition",
        recognition: "4th Runner-Up"
      }
    ]
  },
  {
    id: "robosim",
    name: "RoboSim",
    date: "SY 2025–2026",
    results: [
      {
        context: "JUNIOR HIGH SCHOOL GROUP",
        project: "First Batch",
        recognition: "Jury Award"
      },
      {
        context: "JUNIOR HIGH SCHOOL GROUP",
        project: "Second Batch",
        recognition: "3rd Place"
      }
    ]
  },
  {
    id: "workshops-exposure",
    name: "Workshops & International Exposure",
    date: "2025–2026",
    results: [
      {
        context: "INTERNATIONAL",
        project: "World Robotics Olympiad: Asia Pacific Open Championship (2025)",
        recognition: "Observer"
      },
      {
        context: "WORKSHOP",
        project: "Circuit: Robotics Roadshow (SY 2025–2026)",
        recognition: "Participant"
      },
      {
        context: "WORKSHOP",
        project: "Young Inventors Competition (SY 2025–2026)",
        recognition: "Workshop Participant"
      }
    ]
  }
];

type Affiliation = {
  id: "hack-club" | "isyc" | "google-developer-groups";
  name: string;
  status: string;
  detail: string;
  mark: "hack" | "isyc" | "google";
  website?: string;
};

const affiliations: Affiliation[] = [
  {
    id: "hack-club",
    name: "Hack Club",
    status: "Accepted member",
    detail: "Membership acceptance confirmed.",
    mark: "hack",
    website: "https://hackclub.com/"
  },
  {
    id: "isyc",
    name: "ISYC",
    status: "Confirmed member",
    detail: "Membership confirmed via acceptance email.",
    mark: "isyc"
  },
  {
    id: "google-developer-groups",
    name: "Google Developer Groups",
    status: "Community participant",
    detail:
      "Community welcome received. Local chapter membership has not been confirmed, so this is listed as community participation rather than chapter membership.",
    mark: "google",
    website: "https://gdg.community.dev/"
  }
];

function AffiliationMark({ mark }: { mark: Affiliation["mark"] }) {
  if (mark === "hack") {
    return <span className="recognition-mark-hack">H</span>;
  }

  if (mark === "isyc") {
    return (
      <svg className="recognition-mark-isyc" viewBox="0 0 48 48" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <ellipse
            key={index}
            cx="24"
            cy="9"
            rx="5.2"
            ry="7.2"
            transform={`rotate(${index * 45} 24 24)`}
          />
        ))}
        <circle cx="24" cy="24" r="4.2" />
      </svg>
    );
  }

  return <span className="recognition-mark-google">G</span>;
}

function ExternalLinkMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </svg>
  );
}

export function RecognitionSection() {
  const [openCompetitions, setOpenCompetitions] = useState<Set<string>>(
    () => new Set()
  );
  const [openAffiliations, setOpenAffiliations] = useState<Set<string>>(
    () => new Set()
  );

  const allCompetitionsOpen =
    openCompetitions.size === competitionRecords.length;

  const setAllCompetitionsOpen = (open: boolean) => {
    setOpenCompetitions(
      open ? new Set(competitionRecords.map((record) => record.id)) : new Set()
    );
  };

  const toggleCompetition = (id: string) => {
    setOpenCompetitions((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAffiliation = (id: string) => {
    setOpenAffiliations((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="recognition-section section-wrap" id="recognition">
      <span className="recognition-crosshair recognition-crosshair--left" aria-hidden="true">+</span>
      <span className="recognition-crosshair recognition-crosshair--right" aria-hidden="true">+</span>

      <div className="recognition-topline">
        <div className="recognition-section-index">
          <span className="recognition-orange-square" aria-hidden="true" />
          <span>03 / EXPERIENCE INDEX</span>
        </div>
        <span className="recognition-topline-rule" aria-hidden="true" />
        <span className="recognition-period">RECORDS <b>•</b> 2025—2027</span>
      </div>

      <header className="recognition-heading">
        <h2>
          Recognition & <i>Affiliations.</i>
        </h2>
        <p>
          Competitions, awards, and communities that have shaped my journey in technology.
        </p>
      </header>

      <div className="recognition-divider" aria-hidden="true">
        <span />
      </div>

      <div className="recognition-grid">
        <section
          className="recognition-panel recognition-panel--competitions"
          aria-labelledby="competition-panel-title"
        >
          <div className="recognition-panel-kicker">
            <span className="recognition-panel-label">01 / COMPETITIONS & RECOGNITION</span>
            <span className="recognition-record-count">
              {String(competitionRecords.length).padStart(2, "0")} RECORDS
            </span>
          </div>

          <div className="recognition-panel-heading">
            <div>
              <h3 id="competition-panel-title">Competitive Record</h3>
              <p>A timeline of major competitions and achievements.</p>
            </div>
            <span className="recognition-hatch" aria-hidden="true" />
          </div>

          <div className="recognition-accordion-list">
            {competitionRecords.map((record, index) => {
              const isOpen = openCompetitions.has(record.id);
              const panelId = `competition-details-${record.id}`;

              return (
                <div className="recognition-accordion-item" key={record.id}>
                  <button
                    className={`recognition-accordion-trigger${isOpen ? " is-open" : ""}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCompetition(record.id)}
                  >
                    <span className="recognition-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong className="recognition-competition-name">{record.name}</strong>
                    <span className="recognition-competition-date">{record.date}</span>
                    <span className="recognition-trigger-symbol" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="recognition-accordion-panel"
                    id={panelId}
                    hidden={!isOpen}
                  >
                    <ul className="recognition-results">
                      {record.results.map((result, resultIndex) => (
                        <li key={`${record.id}-${resultIndex}`}>
                          <span className="recognition-result-context">{result.context}</span>
                          <span className="recognition-result-copy">
                            <strong>{result.project}</strong>
                            <small>{result.recognition}</small>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="recognition-panel-footer">
            <button
              className="recognition-text-action"
              type="button"
              aria-pressed={allCompetitionsOpen}
              onClick={() => setAllCompetitionsOpen(!allCompetitionsOpen)}
            >
              {allCompetitionsOpen ? "COLLAPSE ALL" : "EXPAND ALL"}
              <span aria-hidden="true">{allCompetitionsOpen ? "−" : "›"}</span>
            </button>
            <button
              className="recognition-text-action recognition-archive-action"
              type="button"
              onClick={() => setAllCompetitionsOpen(true)}
            >
              VIEW FULL ARCHIVE <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>

        <section
          className="recognition-panel recognition-panel--affiliations"
          aria-labelledby="affiliations-panel-title"
        >
          <div className="recognition-panel-kicker">
            <span className="recognition-panel-label">02 / AFFILIATIONS & COMMUNITY</span>
            <span className="recognition-hatch" aria-hidden="true" />
          </div>

          <div className="recognition-panel-heading">
            <div>
              <h3 id="affiliations-panel-title">Communities & Networks</h3>
              <p>Organizations and communities I’m part of.</p>
            </div>
          </div>

          <div className="recognition-affiliation-list">
            {affiliations.map((affiliation) => {
              const isOpen = openAffiliations.has(affiliation.id);
              const panelId = `affiliation-details-${affiliation.id}`;

              return (
                <div className="recognition-affiliation-item" key={affiliation.id}>
                  <button
                    className={`recognition-affiliation-trigger${isOpen ? " is-open" : ""}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleAffiliation(affiliation.id)}
                  >
                    <span className="recognition-affiliation-mark" aria-hidden="true">
                      <AffiliationMark mark={affiliation.mark} />
                    </span>
                    <span className="recognition-affiliation-copy">
                      <strong>{affiliation.name}</strong>
                      <small>{affiliation.status}</small>
                    </span>
                    <span className="recognition-external-mark"><ExternalLinkMark /></span>
                  </button>

                  <div
                    className="recognition-affiliation-details"
                    id={panelId}
                    hidden={!isOpen}
                  >
                    <p>{affiliation.detail}</p>
                    {affiliation.website && (
                      <a href={affiliation.website} target="_blank" rel="noreferrer">
                        ORGANIZATION WEBSITE <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="recognition-community-note">
            <svg viewBox="0 0 32 28" aria-hidden="true">
              <circle cx="11" cy="7" r="4" />
              <circle cx="23" cy="9" r="3.2" />
              <path d="M2.5 24c0-5 3.5-8 8.5-8s8.5 3 8.5 8M19 17c4.8-.7 8.6 2.1 9 6.2" />
            </svg>
            <p>Building connections. Growing together.</p>
          </div>
        </section>
      </div>

      <div className="recognition-technical-footer" aria-hidden="true">
        <span>FIG. 03 / RECOGNITION & AFFILIATIONS</span>
        <span className="recognition-ruler" />
        <span className="recognition-footer-brand">
          <i /> EWV PORTFOLIO <b>///</b>
        </span>
      </div>
    </section>
  );
}
