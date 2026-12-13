
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

function LegalSectionPage() {
  const { sectionId } = useParams();

  const [section, setSection] = useState(null);
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSection() {
      setLoading(true);
      setError("");
      setHistoryError("");
      setSection(null);
      setVersions([]);

      try {
        // The legal provision is the primary request.
        const sectionResponse = await apiRequest(
          `/legal/sections/${sectionId}`
        );

        if (!active) return;

        const currentSection = sectionResponse.data?.section || null;
        setSection(currentSection);

        if (!currentSection) {
          setError("Legal section not found.");
          return;
        }

        // History is optional and must not block the legal text.
        try {
          const historyResponse = await apiRequest(
            `/legal/sections/${sectionId}/history`
          );

          if (active) {
            setVersions(historyResponse.data?.versions || []);
          }
        } catch (historyErr) {
          if (active) {
            setHistoryError(historyErr.message);
          }
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSection();

    return () => {
      active = false;
    };
  }, [sectionId]);

  if (loading) {
    return (
      <div className="legal-detail-page">
        <div className="legal-detail-state">
          Loading legal provision...
        </div>
      </div>
    );
  }

  if (error || !section) {
    return (
      <div className="legal-detail-page">
        <Link to="/legal" className="legal-back-link">
          Back to legal research
        </Link>

        <div className="legal-error">
          {error || "Legal section not found."}
        </div>
      </div>
    );
  }

  const isMetadataOnly =
    section.content?.startsWith("METADATA-ONLY RECORD");

  const sourceUrl =
    section.version_source_url || section.act_source_url;

  return (
    <div className="legal-detail-page">
      <Link to="/legal" className="legal-back-link">
        ← Back to legal research
      </Link>

      <header className="legal-detail-header">
        <span className="legal-eyebrow">
          {section.act_title}
        </span>

        <h1>
          Section {section.section_number}
          {section.heading ? ` — ${section.heading}` : ""}
        </h1>

        <div className="legal-detail-meta">
          {section.short_title && (
            <span>{section.short_title}</span>
          )}

          {section.act_year && (
            <span>Act of {section.act_year}</span>
          )}

          {section.category_name && (
            <span>{section.category_name}</span>
          )}
        </div>
      </header>

      <div className="legal-detail-layout">
        <main className="legal-provision-panel">
          <div className="legal-panel-title">
            <div>
              <span className="legal-eyebrow">
                CURRENT PROVISION
              </span>

              <h2>Legal text</h2>
            </div>

            {section.version_number && (
              <span className="legal-version-tag">
                Version {section.version_number}
              </span>
            )}
          </div>

          {isMetadataOnly ? (
            <div className="legal-empty">
              <h3>Full statutory text not yet imported</h3>

              <p>
                PakLaw currently contains the section number and
                heading, but its complete statutory wording has
                not yet been added.
              </p>

              <p>
                Consult the official source and relevant Gazette
                notifications before relying on this provision.
              </p>
            </div>
          ) : section.content ? (
            <div
              className="legal-provision-content"
              style={{
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                lineHeight: 1.85,
              }}
            >
              {section.content}
            </div>
          ) : (
            <div className="legal-empty">
              <h3>Text not available</h3>

              <p>
                A current statutory text version has not been
                recorded for this section.
              </p>
            </div>
          )}

          <div className="legal-source-details">
            <h3>Source information</h3>

            <p>
              <strong>Act source:</strong>{" "}
              {section.act_source_name || "Not recorded"}
            </p>

            <p>
              <strong>Version source:</strong>{" "}
              {section.version_source_name || "Not recorded"}
            </p>

            <p>
              <strong>Effective from:</strong>{" "}
              {section.effective_from
                ? new Date(
                    section.effective_from
                  ).toLocaleDateString()
                : "Not recorded"}
            </p>

            {sourceUrl && (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open source document ↗
              </a>
            )}
          </div>

          <p className="legal-source-disclaimer">
            The displayed text is sourced from the recorded
            legislation document. Check subsequent Gazette
            amendments and official publications to establish
            the applicable current law.
          </p>
        </main>

        <aside className="legal-history-panel">
          <span className="legal-eyebrow">
            REVISION RECORD
          </span>

          <h2>Version history</h2>

          {historyError && (
            <div className="legal-error">
              Version history could not be loaded: {historyError}
            </div>
          )}

          {!historyError && versions.length === 0 ? (
            <p className="legal-history-empty">
              No version history has been recorded.
            </p>
          ) : (
            <div className="legal-version-list">
              {versions.map((version) => {
                const metadataOnly =
                  version.content?.startsWith(
                    "METADATA-ONLY RECORD"
                  );

                return (
                  <article
                    className="legal-version-item"
                    key={version.id}
                  >
                    <div className="legal-version-heading">
                      <strong>
                        Version {version.version_number}
                      </strong>

                      {version.is_current && (
                        <span>Current</span>
                      )}
                    </div>

                    <p>
                      Content status:{" "}
                      {metadataOnly
                        ? "Metadata only"
                        : version.content
                          ? "Text recorded"
                          : "No text recorded"}
                    </p>

                    <p>
                      Effective from:{" "}
                      {version.effective_from
                        ? new Date(
                            version.effective_from
                          ).toLocaleDateString()
                        : "Not recorded"}
                    </p>

                    <p>
                      Source:{" "}
                      {version.source_name || "Not recorded"}
                    </p>

                    <p>
                      Recorded:{" "}
                      {version.created_at
                        ? new Date(
                            version.created_at
                          ).toLocaleDateString()
                        : "Not recorded"}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default LegalSectionPage;
