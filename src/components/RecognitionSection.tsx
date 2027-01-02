import { useState } from "react";
import { SectionLabel } from "./SectionLabel";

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
  id: string;
  name: string;
  status: string;
  detail: string;
  mark: string;
  website?: string;
};

const affiliations: Affiliation[] = [
  {
    id: "hack-club",
    name: "Hack Club",
    status: "Accepted member",
    detail: "Membership acceptance confirmed.",
    mark: "H",
    website: "https://hackclub.com/"
  },
  {
    id: "isyc",
    name: "ISYC",
    status: "Confirmed member",
    detail: "Membership confirmed via acceptance email.",
    mark: "✳"
  },
  {
    id: "google-developer-groups",
    name: "Google Developer Groups",
    status: "Community participant",
    detail:
      "Community welcome received. Local chapter membership has not been confirmed, so this is listed as community participation rather than chapter membership.",
    mark: "G",
    website: "https://gdg.community.dev/"
  }
];

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5H4v15h15v-7M14 4h6v6M20 4l-9 9" />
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
    <section className="recognition-section section-wrap" id="recognition" aria-labelledby="recognition-title">
        <SectionLabel number="03">EXPERIENCE INDEX / RECOGNITION &amp; COMMUNITY</SectionLabel>

        <div className="section-heading">
          <div>
            <h2 id="recognition-title">
              Recognition &amp; <i>Affiliations.</i>
            </h2>
            <p>
              Competitions, awards, and communities that have shaped my journey in technology.
            </p>
          </div>
        </div>

        <div className="rx-grid">
          <section className="rx-panel rx-panel--competitions" aria-labelledby="competition-panel-title">
            <div className="rx-kicker">
              <span>01 / COMPETITIONS &amp; RECOGNITION</span>
              <span className="rx-count">
                {String(competitionRecords.length).padStart(2, "0")} RECORDS
              </span>
            </div>
            <h3 id="competition-panel-title">Competitive Record</h3>
            <div className="rx-desc">
              <p>A timeline of major competitions and achievements.</p>
            </div>

            <div className="rx-list">
              {competitionRecords.map((record, index) => {
                const isOpen = openCompetitions.has(record.id);
                const panelId = `competition-details-${record.id}`;
                return (
                  <div className={`rx-item${isOpen ? " is-open" : ""}`} key={record.id}>
                    <button
                      className="rx-row"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleCompetition(record.id)}
                    >
                      <span className="rx-index">{String(index + 1).padStart(2, "0")}</span>
                      <strong>{record.name}</strong>
                      <span className="rx-date">{record.date}</span>
                      <span className="rx-symbol" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                    <div className="rx-details" id={panelId} hidden={!isOpen}>
                      <ul>
                        {record.results.map((result, i) => (
                          <li key={`${record.id}-${i}`}>
                            <span className="rx-context">{result.context}</span>
                            <span>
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

            <div className="rx-actions">
              <button
                type="button"
                onClick={() =>
                  setOpenCompetitions(
                    allCompetitionsOpen
                      ? new Set()
                      : new Set(competitionRecords.map((record) => record.id))
                  )
                }
              >
                {allCompetitionsOpen ? "COLLAPSE ALL" : "EXPAND ALL"}
                <span aria-hidden="true">{allCompetitionsOpen ? "−" : "›"}</span>
              </button>
              <span className="rx-archive">FULL COMPETITION RECORD</span>
            </div>
          </section>

          <section className="rx-panel rx-panel--affiliations" aria-labelledby="affiliations-panel-title">
            <div className="rx-kicker">
              <span>02 / AFFILIATIONS &amp; COMMUNITY</span>
            </div>
            <h3 id="affiliations-panel-title">Communities &amp; Networks</h3>
            <div className="rx-desc">
              <p>Organizations and communities I’m part of.</p>
            </div>

            <div className="rx-affiliations">
              {affiliations.map((affiliation) => {
                const isOpen = openAffiliations.has(affiliation.id);
                const panelId = `affiliation-details-${affiliation.id}`;
                return (
                  <div className={`rx-item${isOpen ? " is-open" : ""}`} key={affiliation.id}>
                    <div className="rx-aff-row">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleAffiliation(affiliation.id)}
                      >
                        <span className={`rx-mark rx-mark--${affiliation.id}`} aria-hidden="true">
                          {affiliation.mark}
                        </span>
                        <span>
                          <strong>{affiliation.name}</strong>
                          <small>{affiliation.status}</small>
                        </span>
                      </button>
                      {affiliation.website ? (
                        <a
                          className="rx-external"
                          href={affiliation.website}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${affiliation.name} website`}
                        >
                          <ExternalIcon />
                        </a>
                      ) : (
                        <span className="rx-external is-disabled" title="No verified website">
                          <ExternalIcon />
                        </span>
                      )}
                    </div>
                    <div className="rx-details" id={panelId} hidden={!isOpen}>
                      <p>{affiliation.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rx-note">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3" />
                <circle cx="5" cy="10" r="2" />
                <circle cx="19" cy="10" r="2" />
                <path d="M7 19c0-7 10-7 10 0M1 18c0-4 3-5 6-4M23 18c0-4-3-5-6-4" />
              </svg>
              <p>Building connections. Growing together.</p>
            </div>
          </section>
        </div>
    </section>
  );
}
