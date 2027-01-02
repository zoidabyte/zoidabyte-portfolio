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
    <section className="recognition-section section-wrap" id="recognition">
      <SectionLabel number="03">EXPERIENCE INDEX / RECOGNITION & COMMUNITY</SectionLabel>

      <div className="recognition-heading">
        <div>
          <h2>
            Recognition & <i>Affiliations.</i>
          </h2>
          <p>
            Competitive milestones, awards, and communities that have shaped
            my work in technology.
          </p>
        </div>
        <span className="recognition-period">
          RECORDS <b>•</b> 2025—2027
        </span>
      </div>

      <div className="recognition-grid">
        <section className="recognition-panel recognition-panel--competitions" aria-labelledby="competition-panel-title">
          <div className="recognition-panel-kicker">
            <span>01 / COMPETITIONS & RECOGNITION</span>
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
                    <span className="recognition-trigger-copy">
                      <strong>{record.name}</strong>
                      <small>{record.date}</small>
                    </span>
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
                          <span className="recognition-result-context">
                            {result.context}
                          </span>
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
            <span className="recognition-archive-note">FULL COMPETITION RECORD</span>
          </div>
        </section>

        <section className="recognition-panel recognition-panel--affiliations" aria-labelledby="affiliations-panel-title">
          <div className="recognition-panel-kicker">
            <span>02 / AFFILIATIONS & COMMUNITY</span>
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
                    <span
                      className={`recognition-affiliation-mark recognition-affiliation-mark--${affiliation.id}`}
                      aria-hidden="true"
                    >
                      {affiliation.mark}
                    </span>
                    <span className="recognition-affiliation-copy">
                      <strong>{affiliation.name}</strong>
                      <small>{affiliation.status}</small>
                    </span>
                    <span className="recognition-trigger-symbol" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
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
            <span aria-hidden="true">◎</span>
            <p>Building connections. Growing together.</p>
          </div>
        </section>
      </div>

      <div className="recognition-technical-footer" aria-hidden="true">
        <span>FIG. 03 / RECOGNITION & AFFILIATIONS</span>
        <span className="recognition-ruler" />
        <span>EWV PORTFOLIO <b>///</b></span>
      </div>
    </section>
  );
}
