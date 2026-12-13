import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest, apiRequestBlob } from "../services/api";
import "../styles/case-resources.css";

const STATUS_LABELS = {
  open: "Open",
  in_progress: "In progress",
  closed: "Closed",
};

function formatDate(value) {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function decodeLegalText(value) {
  if (!value) return "";

  const element = document.createElement("textarea");
  let text = String(value);

  for (let i = 0; i < 2; i++) {
    element.innerHTML = text;

    if (element.value === text) break;

    text = element.value;
  }

  return text
    .replace(/\r\n?/g, "\n")
    .replace(/&#x20;/gi, " ");
}

function formatFileSize(bytes) {
  const size = Number(bytes);

  if (!Number.isFinite(size) || size <= 0) return "-";

  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function CaseDetailsPage() {
  const { caseId } = useParams();
  const navigate = useNavigate();

  const [caseData, setCaseData] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    caseReference: "",
    status: "open",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Legal provision resources
  const [linkedSections, setLinkedSections] = useState([]);
  const [sectionsLoading, setSectionsLoading] = useState(true);
  const [resourceError, setResourceError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [sectionNotes, setSectionNotes] = useState("");
  const [linking, setLinking] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  // Case sharing
  const [lawyerEmail, setLawyerEmail] = useState("");
  const [shares, setShares] = useState([]);
  const [sharesLoading, setSharesLoading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState("");
  const [removingShareId, setRemovingShareId] = useState(null);

  // Case documents (PDFs)
  const [documents, setDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(true);
  const [documentError, setDocumentError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [openingDocId, setOpeningDocId] = useState(null);
  const [downloadingDocId, setDownloadingDocId] = useState(null);
  const [deletingDocId, setDeletingDocId] = useState(null);

  const isOwner = caseData?.access === "owner";

  const loadLinkedSections = useCallback(async () => {
    setSectionsLoading(true);
    setResourceError("");

    try {
      const result = await apiRequest(`/cases/${caseId}/sections`);
      setLinkedSections(result.data?.sections || []);
    } catch (requestError) {
      setResourceError(requestError.message);
    } finally {
      setSectionsLoading(false);
    }
  }, [caseId]);

  const loadCaseShares = useCallback(async () => {
    setSharesLoading(true);
    setShareError("");

    try {
      const result = await apiRequest(`/cases/${caseId}/shares`);
      setShares(result.data?.shares || []);
    } catch (requestError) {
      setShareError(requestError.message);
    } finally {
      setSharesLoading(false);
    }
  }, [caseId]);

  const loadDocuments = useCallback(async () => {
    setDocumentsLoading(true);
    setDocumentError("");

    try {
      const result = await apiRequest(`/cases/${caseId}/documents`);
      setDocuments(result.data?.documents || []);
    } catch (requestError) {
      setDocumentError(requestError.message);
    } finally {
      setDocumentsLoading(false);
    }
  }, [caseId]);

  const loadCase = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiRequest(`/cases/${caseId}`);
      const item = result.data.case;

      if (!item) {
        throw new Error("The case could not be found.");
      }

      setCaseData(item);

      setForm({
        title: item.title || "",
        description: item.description || "",
        caseReference: item.caseReference || "",
        status: item.status || "open",
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [caseId]);

  useEffect(() => {
    loadCase();
    loadLinkedSections();
    loadDocuments();
  }, [loadCase, loadLinkedSections, loadDocuments]);

  useEffect(() => {
    if (isOwner) {
      loadCaseShares();
    } else {
      setShares([]);
    }
  }, [isOwner, loadCaseShares]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function cancelEditing() {
    setForm({
      title: caseData.title || "",
      description: caseData.description || "",
      caseReference: caseData.caseReference || "",
      status: caseData.status || "open",
    });

    setEditing(false);
    setError("");
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (form.title.trim().length < 3) {
      setError("The case title must contain at least 3 characters.");
      return;
    }

    setSaving(true);

    try {
      const result = await apiRequest(`/cases/${caseId}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: form.title.trim(),
          description: form.description.trim(),
          caseReference: form.caseReference.trim(),
          status: form.status,
        }),
      });

      const updatedCase = result.data.case;

      setCaseData(updatedCase);

      setForm({
        title: updatedCase.title || "",
        description: updatedCase.description || "",
        caseReference: updatedCase.caseReference || "",
        status: updatedCase.status || "open",
      });

      setEditing(false);
      setNotice("Case information has been updated.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleShareCase(event) {
    event.preventDefault();

    const email = lawyerEmail.trim().toLowerCase();

    if (!email) {
      setShareError("Enter the lawyer's registered email address.");
      return;
    }

    setSharing(true);
    setShareError("");
    setNotice("");

    try {
      const result = await apiRequest(`/cases/${caseId}/shares`, {
        method: "POST",
        body: JSON.stringify({ email }),
      });

      setLawyerEmail("");
      setNotice(
        result.message || "Case shared with lawyer successfully."
      );

      await loadCaseShares();
    } catch (requestError) {
      setShareError(requestError.message);
    } finally {
      setSharing(false);
    }
  }

  async function handleRevokeShare(shareId, lawyerName) {
    const confirmed = window.confirm(
      `Revoke ${lawyerName}'s access to this case?`
    );

    if (!confirmed) return;

    setRemovingShareId(shareId);
    setShareError("");
    setNotice("");

    try {
      const result = await apiRequest(
        `/cases/${caseId}/shares/${shareId}`,
        { method: "DELETE" }
      );

      setNotice(result.message || "Lawyer access revoked successfully.");

      setShares((previous) =>
        previous.filter((share) => share.share_id !== shareId)
      );
    } catch (requestError) {
      setShareError(requestError.message);
    } finally {
      setRemovingShareId(null);
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setDocumentError("");
  }

  async function handleUploadDocument(event) {
    event.preventDefault();

    if (!selectedFile) {
      setDocumentError("Choose a PDF file to upload.");
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setDocumentError("Only PDF files are allowed.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setDocumentError("PDF must not exceed 10 MB.");
      return;
    }

    setUploading(true);
    setDocumentError("");
    setNotice("");

    const formData = new FormData();
    formData.append("document", selectedFile);

    try {
      const result = await apiRequest(`/cases/${caseId}/documents`, {
        method: "POST",
        body: formData,
      });

      setNotice(result.message || "Document uploaded successfully.");
      setSelectedFile(null);

      const fileInput = document.getElementById("case-document-input");
      if (fileInput) fileInput.value = "";

      await loadDocuments();
    } catch (requestError) {
      setDocumentError(requestError.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleViewDocument(documentId) {
    setOpeningDocId(documentId);
    setDocumentError("");

    try {
      const { blob } = await apiRequestBlob(
        `/cases/${caseId}/documents/${documentId}/view`
      );

      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");

      setTimeout(() => window.URL.revokeObjectURL(url), 60000);
    } catch (requestError) {
      setDocumentError(requestError.message);
    } finally {
      setOpeningDocId(null);
    }
  }

  async function handleDownloadDocument(documentId, filename) {
    setDownloadingDocId(documentId);
    setDocumentError("");

    try {
      const { blob } = await apiRequestBlob(
        `/cases/${caseId}/documents/${documentId}/download`
      );

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = filename || "document.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (requestError) {
      setDocumentError(requestError.message);
    } finally {
      setDownloadingDocId(null);
    }
  }

  async function handleDeleteDocument(documentId, filename) {
    const confirmed = window.confirm(
      `Delete "${filename}"? This cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingDocId(documentId);
    setDocumentError("");
    setNotice("");

    try {
      const result = await apiRequest(
        `/cases/${caseId}/documents/${documentId}`,
        { method: "DELETE" }
      );

      setNotice(result.message || "Document deleted successfully.");

      setDocuments((previous) =>
        previous.filter((doc) => doc.id !== documentId)
      );
    } catch (requestError) {
      setDocumentError(requestError.message);
    } finally {
      setDeletingDocId(null);
    }
  }

  async function handleLegalSearch(event) {
    event.preventDefault();

    const query = searchQuery.trim();

    if (query.length < 2) {
      setSearchError("Enter at least 2 characters to search.");
      setSearchResults([]);
      return;
    }

    setSearching(true);
    setSearchError("");
    setSearchResults([]);
    setSelectedVersion(null);

    try {
      const result = await apiRequest(
        `/legal/search?q=${encodeURIComponent(query)}`
      );

      setSearchResults(result.data?.results || []);

      if (!result.data?.results?.length) {
        setSearchError("No matching legal provisions were found.");
      }
    } catch (requestError) {
      setSearchError(requestError.message);
    } finally {
      setSearching(false);
    }
  }

  async function handleLinkSection(event) {
    event.preventDefault();

    if (!selectedVersion) return;

    setLinking(true);
    setResourceError("");
    setNotice("");

    try {
      await apiRequest(`/cases/${caseId}/sections`, {
        method: "POST",
        body: JSON.stringify({
          sectionVersionId: selectedVersion.version_id,
          notes: sectionNotes.trim(),
        }),
      });

      setNotice(
        `Section ${selectedVersion.section_number} linked to this case.`
      );

      setSelectedVersion(null);
      setSectionNotes("");
      setSearchQuery("");
      setSearchResults([]);
      setSearchError("");

      await loadLinkedSections();
    } catch (requestError) {
      setResourceError(requestError.message);
    } finally {
      setLinking(false);
    }
  }

  async function handleRemoveSection(caseSectionId) {
    const confirmed = window.confirm(
      "Remove this legal provision from the case?"
    );

    if (!confirmed) return;

    setRemovingId(caseSectionId);
    setResourceError("");
    setNotice("");

    try {
      await apiRequest(
        `/cases/${caseId}/sections/${caseSectionId}`,
        { method: "DELETE" }
      );

      setLinkedSections((previous) =>
        previous.filter(
          (section) => section.case_section_id !== caseSectionId
        )
      );

      setNotice("Legal provision removed from the case.");
    } catch (requestError) {
      setResourceError(requestError.message);
    } finally {
      setRemovingId(null);
    }
  }

  if (loading) {
    return (
      <section className="case-details-page">
        <div className="case-details-state">
          Loading case details...
        </div>
      </section>
    );
  }

  if (!caseData) {
    return (
      <section className="case-details-page">
        <Link to="/account" className="case-back-link">
          Back to dashboard
        </Link>

        <div className="case-details-error" role="alert">
          {error || "This case could not be found or you do not have access."}
        </div>
      </section>
    );
  }

  return (
    <section className="case-details-page">
      <div className="case-details-top">
        <Link to="/account" className="case-back-link">
          &larr; Back to cases
        </Link>

        <span className="eyebrow">CASE WORKSPACE</span>
      </div>

      <div className="case-details-heading">
        <div>
          <span className="case-reference">
            {caseData.caseReference || `Case #${caseData.id}`}
          </span>

          <h1>{caseData.title}</h1>

          <div className="case-details-badges">
            <span className={`case-status status-${caseData.status}`}>
              {STATUS_LABELS[caseData.status] || caseData.status}
            </span>

            <span className="case-access-label">
              {isOwner ? "Owner access" : "Shared read-only access"}
            </span>
          </div>
        </div>

        {isOwner && !editing && (
          <button
            type="button"
            className="primary-button case-edit-button"
            onClick={() => {
              setNotice("");
              setError("");
              setEditing(true);
            }}
          >
            Edit case
          </button>
        )}
      </div>

      {notice && (
        <div className="dashboard-notice">{notice}</div>
      )}

      {error && (
        <div className="dashboard-error" role="alert">
          {error}
        </div>
      )}

      {editing ? (
        <form className="case-details-panel" onSubmit={handleSave}>
          <div className="case-panel-heading">
            <h2>Edit case information</h2>
            <p>Changes are saved to your PakLaw case record.</p>
          </div>

          <label className="case-detail-field">
            Case title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              minLength={3}
              maxLength={200}
              required
              disabled={saving}
            />
          </label>

          <label className="case-detail-field">
            Case reference
            <input
              name="caseReference"
              value={form.caseReference}
              onChange={handleChange}
              maxLength={100}
              disabled={saving}
            />
          </label>

          <label className="case-detail-field">
            Case status
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              disabled={saving}
            >
              <option value="open">Open</option>
              <option value="in_progress">In progress</option>
              <option value="closed">Closed</option>
            </select>
          </label>

          <label className="case-detail-field">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={10000}
              rows={6}
              disabled={saving}
            />
          </label>

          <div className="case-details-actions">
            <button
              type="button"
              className="dashboard-secondary-button"
              onClick={cancelEditing}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      ) : (
        <div className="case-details-grid">
          <section className="case-details-panel">
            <div className="case-panel-heading">
              <h2>Case information</h2>
              <p>Core information associated with this legal matter.</p>
            </div>

            <div className="case-information-row">
              <span>Case title</span>
              <strong>{caseData.title}</strong>
            </div>

            <div className="case-information-row">
              <span>Reference</span>
              <strong>{caseData.caseReference || "Not provided"}</strong>
            </div>

            <div className="case-information-row">
              <span>Status</span>
              <strong>
                {STATUS_LABELS[caseData.status] || caseData.status}
              </strong>
            </div>

            <div className="case-information-row">
              <span>Access</span>
              <strong>{isOwner ? "Owner" : "Read only"}</strong>
            </div>
          </section>

          <section className="case-details-panel">
            <div className="case-panel-heading">
              <h2>Case timeline</h2>
              <p>Record creation and latest update information.</p>
            </div>

            <div className="case-information-row">
              <span>Created</span>
              <strong>{formatDate(caseData.createdAt)}</strong>
            </div>

            <div className="case-information-row">
              <span>Last updated</span>
              <strong>{formatDate(caseData.updatedAt)}</strong>
            </div>
          </section>

          <section className="case-details-panel case-description-panel">
            <div className="case-panel-heading">
              <h2>Description</h2>
            </div>

            <p className="case-full-description">
              {caseData.description || "No description has been added."}
            </p>
          </section>
        </div>
      )}

      {/* CASE SHARING */}
      {isOwner && (
        <section className="case-details-panel case-sharing-panel">
          <div className="case-panel-heading">
            <h2>Share case with a lawyer</h2>
            <p>
              Give a registered PakLaw lawyer read-only access to this
              case and its linked legal provisions.
            </p>
          </div>

          {shareError && (
            <div className="dashboard-error" role="alert">
              {shareError}
            </div>
          )}

          <form
            className="case-resource-search-form"
            onSubmit={handleShareCase}
          >
            <input
              type="email"
              value={lawyerEmail}
              onChange={(event) => setLawyerEmail(event.target.value)}
              placeholder="Enter lawyer's registered email"
              required
              disabled={sharing}
            />

            <button
              type="submit"
              className="primary-button"
              disabled={sharing}
            >
              {sharing ? "Sharing..." : "Share case"}
            </button>
          </form>

          <div className="case-linked-sections">
            <div className="case-linked-heading">
              <h3>Lawyers with access</h3>
              <span>{shares.length} active</span>
            </div>

            {sharesLoading ? (
              <p className="case-resource-message">
                Loading sharing information...
              </p>
            ) : shares.length === 0 ? (
              <p className="case-resource-message">
                This case has not been shared with any lawyers.
              </p>
            ) : (
              <div className="case-linked-list">
                {shares.map((share) => (
                  <article
                    className="case-linked-card"
                    key={share.share_id}
                  >
                    <div className="case-linked-card-heading">
                      <div>
                        <h4>{share.lawyer_name}</h4>
                        <p>{share.lawyer_email}</p>
                        <span>
                          Shared {formatDate(share.created_at)}
                        </span>
                      </div>

                      <span className="case-resource-version-label">
                        Read-only access
                      </span>
                    </div>

                    <div className="case-linked-footer">
                      <span>Can view this case and its resources</span>

                      <button
                        type="button"
                        className="case-remove-section-button"
                        onClick={() =>
                          handleRevokeShare(
                            share.share_id,
                            share.lawyer_name
                          )
                        }
                        disabled={removingShareId === share.share_id}
                      >
                        {removingShareId === share.share_id
                          ? "Revoking..."
                          : "Revoke access"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CASE DOCUMENTS */}
      <section className="case-details-panel case-resources-panel">
        <div className="case-panel-heading">
          <h2>Case documents</h2>
          <p>
            PDF documents attached to this case. Only PDFs up to 10 MB are
            accepted.
          </p>
        </div>

        {documentError && (
          <div className="dashboard-error" role="alert">
            {documentError}
          </div>
        )}

        {isOwner && (
          <form
            className="case-resource-search-form"
            onSubmit={handleUploadDocument}
          >
            <input
              id="case-document-input"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              disabled={uploading}
            />

            <button
              type="submit"
              className="primary-button"
              disabled={uploading || !selectedFile}
            >
              {uploading ? "Uploading..." : "Upload PDF"}
            </button>
          </form>
        )}

        <div className="case-linked-sections">
          <div className="case-linked-heading">
            <h3>Uploaded documents</h3>
            <span>{documents.length} file(s)</span>
          </div>

          {documentsLoading ? (
            <p className="case-resource-message">Loading documents...</p>
          ) : documents.length === 0 ? (
            <p className="case-resource-message">
              No documents have been uploaded to this case yet.
            </p>
          ) : (
            <div className="case-linked-list">
              {documents.map((doc) => (
                <article className="case-linked-card" key={doc.id}>
                  <div className="case-linked-card-heading">
                    <div>
                      <h4>{doc.original_filename}</h4>

                      <p>{formatFileSize(doc.file_size)}</p>

                      <span>
                        Uploaded by {doc.uploaded_by_name || "Case user"}
                        {" | "}
                        {formatDate(doc.created_at)}
                      </span>
                    </div>
                  </div>

                  <div className="case-linked-footer">
                    <div className="case-resource-result-actions">
                      <button
                        type="button"
                        className="dashboard-secondary-button"
                        onClick={() => handleViewDocument(doc.id)}
                        disabled={openingDocId === doc.id}
                      >
                        {openingDocId === doc.id ? "Opening..." : "View"}
                      </button>

                      <button
                        type="button"
                        className="dashboard-secondary-button"
                        onClick={() =>
                          handleDownloadDocument(
                            doc.id,
                            doc.original_filename
                          )
                        }
                        disabled={downloadingDocId === doc.id}
                      >
                        {downloadingDocId === doc.id
                          ? "Downloading..."
                          : "Download"}
                      </button>

                      {isOwner && (
                        <button
                          type="button"
                          className="case-remove-section-button"
                          onClick={() =>
                            handleDeleteDocument(
                              doc.id,
                              doc.original_filename
                            )
                          }
                          disabled={deletingDocId === doc.id}
                        >
                          {deletingDocId === doc.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {!isOwner && (
          <p className="case-resource-message">
            You have read-only access to this case. You can view and
            download documents but cannot upload or delete them.
          </p>
        )}
      </section>

      {/* CASE RESOURCES */}
      <section className="case-details-panel case-resources-panel">
        <div className="case-panel-heading">
          <h2>Case resources</h2>
          <p>
            Legal provisions associated with this case and the exact
            legislation versions relied upon.
          </p>
        </div>

        {resourceError && (
          <div className="dashboard-error" role="alert">
            {resourceError}
          </div>
        )}

        {isOwner && (
          <div className="case-resource-search">
            <h3>Find legal provisions</h3>

            <form
              className="case-resource-search-form"
              onSubmit={handleLegalSearch}
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by section number or keyword..."
                minLength={2}
                maxLength={150}
              />

              <button
                type="submit"
                className="primary-button"
                disabled={searching}
              >
                {searching ? "Searching..." : "Search law"}
              </button>
            </form>

            {searchError && (
              <p className="case-resource-message">
                {searchError}
              </p>
            )}

            {searchResults.length > 0 && (
              <div className="case-resource-results">
                <h4>Search results</h4>

                {searchResults.map((section) => (
                  <article
                    className="case-resource-result"
                    key={section.version_id}
                  >
                    <div>
                      <strong>
                        Section {section.section_number} - {section.heading}
                      </strong>

                      <p>{section.act_title}</p>

                      <span>
                        Version {section.version_number}
                      </span>
                    </div>

                    <div className="case-resource-result-actions">
                      <Link
                        to={`/legal/sections/${section.section_id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="case-resource-link"
                      >
                        View provision
                      </Link>

                      <button
                        type="button"
                        className="dashboard-secondary-button"
                        onClick={() => {
                          setSelectedVersion(section);
                          setSectionNotes("");
                        }}
                      >
                        Select
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {selectedVersion && (
              <form
                className="case-link-section-form"
                onSubmit={handleLinkSection}
              >
                <h4>
                  Link Section {selectedVersion.section_number}
                </h4>

                <p>
                  {selectedVersion.heading} - {selectedVersion.act_title}
                  {" | "}Version {selectedVersion.version_number}
                </p>

                <label className="case-detail-field">
                  Relevance notes (optional)
                  <textarea
                    value={sectionNotes}
                    onChange={(event) => setSectionNotes(event.target.value)}
                    maxLength={2000}
                    rows={3}
                    placeholder="Explain why this provision is relevant to the case..."
                    disabled={linking}
                  />
                </label>

                <div className="case-details-actions">
                  <button
                    type="button"
                    className="dashboard-secondary-button"
                    onClick={() => setSelectedVersion(null)}
                    disabled={linking}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={linking}
                  >
                    {linking ? "Linking..." : "Add to case"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="case-linked-sections">
          <div className="case-linked-heading">
            <h3>Linked legal provisions</h3>
            <span>{linkedSections.length} linked</span>
          </div>

          {sectionsLoading ? (
            <p className="case-resource-message">
              Loading linked provisions...
            </p>
          ) : linkedSections.length === 0 ? (
            <p className="case-resource-message">
              No legal provisions have been linked to this case yet.
            </p>
          ) : (
            <div className="case-linked-list">
              {linkedSections.map((section) => (
                <article
                  className="case-linked-card"
                  key={section.case_section_id}
                >
                  <div className="case-linked-card-heading">
                    <div>
                      <h4>
                        Section {section.section_number} - {section.heading}
                      </h4>

                      <p>{section.act_title}</p>

                      <span>
                        Version {section.version_number}
                        {" | "}Linked {formatDate(section.linked_at)}
                      </span>
                    </div>

                    <span className="case-resource-version-label">
                      Saved version {section.version_number}
                    </span>
                  </div>

                  <details className="case-linked-legal-text">
                    <summary>Read saved legal provision</summary>

                    <div className="case-linked-legal-content">
                      <p>
                        {decodeLegalText(section.content) ||
                          "Legal text is unavailable for this version."}
                      </p>

                      {section.source_name && (
                        <span>Source: {section.source_name}</span>
                      )}

                      {section.effective_from && (
                        <span>
                          Effective from: {formatDate(section.effective_from)}
                        </span>
                      )}

                      {section.source_url && (
                        <a
                          href={section.source_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Open original source
                        </a>
                      )}
                    </div>
                  </details>

                  {section.notes && (
                    <div className="case-linked-notes">
                      <strong>Relevance notes</strong>
                      <p>{section.notes}</p>
                    </div>
                  )}

                  <div className="case-linked-footer">
                    <span>
                      Added by {section.added_by_name || "Case user"}
                    </span>

                    {isOwner && (
                      <button
                        type="button"
                        className="case-remove-section-button"
                        onClick={() =>
                          handleRemoveSection(section.case_section_id)
                        }
                        disabled={
                          removingId === section.case_section_id
                        }
                      >
                        {removingId === section.case_section_id
                          ? "Removing..."
                          : "Remove provision"}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {!isOwner && (
          <p className="case-resource-message">
            You have read-only access to this case. You can view linked
            provisions but cannot add or remove them.
          </p>
        )}
      </section>

      <button
        type="button"
        className="dashboard-secondary-button case-return-button"
        onClick={() => navigate("/account")}
      >
        Return to dashboard
      </button>
    </section>
  );
}

export default CaseDetailsPage;