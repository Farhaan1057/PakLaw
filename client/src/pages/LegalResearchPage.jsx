
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function LegalResearchPage() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const [acts, setActs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [results, setResults] = useState([]);

  const [selectedAct, setSelectedAct] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [selectedBrowseAct, setSelectedBrowseAct] = useState(null);
  const [actSections, setActSections] = useState([]);

  const [loadingLibrary, setLoadingLibrary] = useState(true);
  const [searching, setSearching] = useState(false);
  const [loadingSections, setLoadingSections] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadLibrary() {
      try {
        const [actsResponse, categoriesResponse] = await Promise.all([
          apiRequest("/legal/acts"),
          apiRequest("/legal/categories"),
        ]);

        if (!active) return;

        setActs(actsResponse.data?.acts || []);
        setCategories(categoriesResponse.data?.categories || []);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoadingLibrary(false);
      }
    }

    loadLibrary();

    return () => {
      active = false;
    };
  }, []);

  async function runSearch(
    searchQuery,
    actFilter = selectedAct,
    categoryFilter = selectedCategory
  ) {
    const cleanQuery = searchQuery.trim();

    if (cleanQuery.length < 2) {
      setError("Enter at least two characters to search.");
      return;
    }

    setSearching(true);
    setError("");
    setSubmittedQuery(cleanQuery);
    setSelectedBrowseAct(null);
    setActSections([]);

    try {
      const params = new URLSearchParams();
      params.set("q", cleanQuery);

      if (actFilter) params.set("actId", actFilter);
      if (categoryFilter) params.set("categoryId", categoryFilter);

      const response = await apiRequest(
        `/legal/search?${params.toString()}`
      );

      setResults(response.data?.results || []);
    } catch (err) {
      setResults([]);
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    runSearch(query);
  }

  function handleActFilterChange(value) {
    setSelectedAct(value);
    runSearch(submittedQuery, value, selectedCategory);
  }

  function handleCategoryFilterChange(value) {
    setSelectedCategory(value);
    runSearch(submittedQuery, selectedAct, value);
  }

  function clearFilters() {
    setSelectedAct("");
    setSelectedCategory("");
    runSearch(submittedQuery, "", "");
  }

  function clearSearch() {
    setQuery("");
    setSubmittedQuery("");
    setSelectedAct("");
    setSelectedCategory("");
    setResults([]);
    setSelectedBrowseAct(null);
    setActSections([]);
    setError("");
  }

  async function browseAct(act) {
    setSelectedBrowseAct(act);
    setSubmittedQuery("");
    setQuery("");
    setResults([]);
    setSelectedAct("");
    setSelectedCategory("");
    setError("");
    setLoadingSections(true);

    try {
      const response = await apiRequest(
        `/legal/acts/${act.id}/sections`
      );

      setActSections(response.data?.sections || []);
    } catch (err) {
      setActSections([]);
      setError(err.message);
    } finally {
      setLoadingSections(false);
    }
  }

  function backToActs() {
    setSelectedBrowseAct(null);
    setActSections([]);
    setError("");
  }

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="legal-hero-inner">
          <span className="legal-eyebrow">
            PAKISTANI LEGAL LIBRARY
          </span>

          <h1>Research the law with clarity.</h1>

          <p>
            Search legal provisions, explore acts and review available
            amendments in one place.
          </p>

          <form className="legal-search-form" onSubmit={handleSearch}>
            <label className="sr-only" htmlFor="legal-search">
              Search legal provisions
            </label>

            <input
              id="legal-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by section number, keyword or topic"
            />

            <button type="submit" disabled={searching}>
              {searching ? "Searching..." : "Search"}
            </button>
          </form>

          <div className="legal-search-note">
            Public legal research. No account required.
          </div>
        </div>
      </section>

      <section className="legal-content">
        <div className="legal-content-heading">
          <div>
            <span className="legal-eyebrow">
              EXPLORE THE LIBRARY
            </span>

            <h2>Legal research</h2>

            <p>
              Browse available legislation or search for a specific
              provision.
            </p>
          </div>
        </div>

        {error && <div className="legal-error">{error}</div>}

        <div className="legal-library-overview">
          <div className="legal-overview-card">
            <span>Acts available</span>
            <strong>{loadingLibrary ? "—" : acts.length}</strong>
          </div>

          <div className="legal-overview-card">
            <span>Legal categories</span>
            <strong>{loadingLibrary ? "—" : categories.length}</strong>
          </div>
        </div>

        {submittedQuery && (
          <>
            <div className="legal-results-heading">
              <div>
                <h2>Results for "{submittedQuery}"</h2>
                <p>
                  {searching
                    ? "Searching..."
                    : `${results.length} matching provisions`}
                </p>
              </div>

              <button
                type="button"
                className="legal-clear-button"
                onClick={clearSearch}
              >
                Clear search
              </button>
            </div>

            <div className="legal-filter-bar">
              <label>
                <span>Filter by Act</span>

                <select
                  value={selectedAct}
                  onChange={(event) =>
                    handleActFilterChange(event.target.value)
                  }
                  disabled={searching}
                >
                  <option value="">All acts</option>

                  {acts.map((act) => (
                    <option key={act.id} value={act.id}>
                      {act.short_title || act.title}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Filter by category</span>

                <select
                  value={selectedCategory}
                  onChange={(event) =>
                    handleCategoryFilterChange(event.target.value)
                  }
                  disabled={searching}
                >
                  <option value="">All categories</option>

                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className="legal-clear-button"
                onClick={clearFilters}
                disabled={
                  searching || (!selectedAct && !selectedCategory)
                }
              >
                Clear filters
              </button>
            </div>

            {searching ? (
              <div className="legal-empty">
                Updating search results...
              </div>
            ) : results.length > 0 ? (
              <div className="legal-result-list">
                {results.map((item) => {
                  const metadataOnly =
                    item.content?.startsWith("METADATA-ONLY RECORD");

                  return (
                    <article
                      className="legal-result-card"
                      key={item.version_id}
                    >
                      <div className="legal-result-topline">
                        <span>Section {item.section_number}</span>

                        {item.category_name && (
                          <span>{item.category_name}</span>
                        )}
                      </div>

                      <h3>
                        {item.heading ||
                          `Section ${item.section_number}`}
                      </h3>

                      <p className="legal-result-act">
                        {item.act_title}
                        {item.short_title
                          ? ` (${item.short_title})`
                          : ""}
                      </p>

                      <p className="legal-result-excerpt">
                        {metadataOnly
                          ? "Full statutory wording has not yet been imported for this provision."
                          : item.content
                            ? item.content.length > 280
                              ? `${item.content.slice(0, 280)}...`
                              : item.content
                            : "No statutory wording is currently recorded."}
                      </p>

                      <div className="legal-result-footer">
                        <span>
                          Version {item.version_number}
                          {metadataOnly ? " · Metadata only" : ""}
                        </span>

                        <Link
                          to={`/legal/sections/${item.section_id}`}
                        >
                          View provision
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="legal-empty">
                <h3>No matching provisions found</h3>
                <p>
                  Try another keyword or change your filters.
                </p>
              </div>
            )}
          </>
        )}

        {!submittedQuery && (
          <>
            {selectedBrowseAct ? (
              <div className="legal-act-browser">
                <button
                  type="button"
                  className="legal-back-button"
                  onClick={backToActs}
                >
                  ← Back to all Acts
                </button>

                <div className="legal-results-heading">
                  <div>
                    <span className="legal-eyebrow">
                      {selectedBrowseAct.short_title}
                    </span>

                    <h2>{selectedBrowseAct.title}</h2>

                    <p>
                      {selectedBrowseAct.act_year
                        ? `Act of ${selectedBrowseAct.act_year}`
                        : "Year not specified"}
                      {" · "}
                      {actSections.length} sections
                    </p>
                  </div>
                </div>

                {loadingSections ? (
                  <div className="legal-empty">
                    Loading sections...
                  </div>
                ) : actSections.length === 0 ? (
                  <div className="legal-empty">
                    <h3>No sections found</h3>
                    <p>
                      This Act currently has no section records in the
                      library.
                    </p>
                  </div>
                ) : (
                  <div className="legal-result-list">
                    {actSections.map((section) => {
                      const metadataOnly =
                        section.content?.startsWith(
                          "METADATA-ONLY RECORD"
                        );

                      return (
                        <article
                          className="legal-result-card"
                          key={section.section_id}
                        >
                          <div className="legal-result-topline">
                            <span>
                              Section {section.section_number}
                            </span>

                            {section.category_name && (
                              <span>{section.category_name}</span>
                            )}
                          </div>

                          <h3>
                            {section.heading ||
                              `Section ${section.section_number}`}
                          </h3>

                          <p className="legal-result-excerpt">
                            {metadataOnly
                              ? "Full statutory wording not yet imported."
                              : section.content
                                ? section.content.slice(0, 280)
                                : "No statutory wording recorded."}
                          </p>

                          <div className="legal-result-footer">
                            <span>
                              {metadataOnly
                                ? "Metadata only"
                                : `Version ${section.version_number || "not recorded"}`}
                            </span>

                            <Link
                              to={`/legal/sections/${section.section_id}`}
                            >
                              View provision
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="legal-act-browser">
                <div className="legal-results-heading">
                  <div>
                    <h2>Browse legislation</h2>
                    <p>
                      Select an Act to view its available sections.
                    </p>
                  </div>
                </div>

                {loadingLibrary ? (
                  <div className="legal-empty">
                    Loading legislation...
                  </div>
                ) : acts.length === 0 ? (
                  <div className="legal-empty">
                    <h3>No Acts available</h3>
                    <p>
                      Legislation will appear here when records are
                      added to the library.
                    </p>
                  </div>
                ) : (
                  <div className="legal-act-list">
                    {acts.map((act) => (
                      <button
                        type="button"
                        className="legal-act-card"
                        key={act.id}
                        onClick={() => browseAct(act)}
                      >
                        <div className="legal-act-info">
                          <span className="legal-act-year">
                            {act.act_year || "Year not specified"}
                          </span>

                          <h3>{act.title}</h3>

                          {act.short_title && <p>{act.short_title}</p>}
                        </div>

                        <div className="legal-act-count">
                          <strong>{act.section_count}</strong>
                          <span>Sections</span>
                          <span className="legal-act-open">
                            Explore →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default LegalResearchPage;
