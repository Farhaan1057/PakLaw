import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

const STATUS_LABELS = {
  open: "Open",
  in_progress: "In progress",
  closed: "Closed",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function AccountPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [form, setForm] = useState({
    title: "",
    description: "",
    caseReference: "",
  });

  const loadCases = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiRequest("/cases");
      setCases(result.data.cases || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role !== "admin") {
      loadCases();
    }
  }, [loadCases, user?.role]);

  // Admins manage everything from /admin now; this keeps a direct visit
  // to /account from showing a broken citizen/lawyer dashboard.
  useEffect(() => {
    if (user?.role === "admin") {
      navigate("/admin", { replace: true });
    }
  }, [user?.role, navigate]);

  const filteredCases = useMemo(() => {
    const query = search.trim().toLowerCase();

    return cases.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      const matchesSearch =
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.caseReference?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [cases, search, statusFilter]);

  const counts = useMemo(
    () => ({
      total: cases.length,
      open: cases.filter((item) => item.status === "open").length,
      inProgress: cases.filter((item) => item.status === "in_progress").length,
      closed: cases.filter((item) => item.status === "closed").length,
    }),
    [cases],
  );

  function handleFormChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleCreateCase(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (form.title.trim().length < 3) {
      setError("Case title must contain at least 3 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const result = await apiRequest("/cases", {
        method: "POST",
        body: JSON.stringify({
          title: form.title.trim(),
          description: form.description.trim(),
          caseReference: form.caseReference.trim(),
        }),
      });

      const createdCase = result.data.case;

      setCases((previous) => [createdCase, ...previous]);
      setForm({ title: "", description: "", caseReference: "" });
      setShowForm(false);
      setNotice("Your case has been created successfully.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(caseItem, nextStatus) {
    if (caseItem.access !== "owner" || caseItem.status === nextStatus) {
      return;
    }

    setError("");
    setNotice("");
    setUpdatingId(caseItem.id);

    try {
      const result = await apiRequest(`/cases/${caseItem.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });

      const updatedCase = result.data.case;

      setCases((previous) =>
        previous.map((item) => (item.id === caseItem.id ? updatedCase : item)),
      );

      setNotice("Case status updated.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setUpdatingId(null);
    }
  }

  if (!user) {
    return null;
  }

  if (user.role === "admin") {
    return null;
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">
            {user.role === "lawyer" ? "LAWYER WORKSPACE" : "CITIZEN WORKSPACE"}
          </span>
          <h1>Welcome, {user.fullName}</h1>
          <p>
            {user.role === "lawyer"
              ? "Review your cases and access matters shared with you."
              : "Manage your legal matters from one workspace."}
          </p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <span>Total cases</span>
          <strong>{loading ? "—" : counts.total}</strong>
        </div>
        <div className="dashboard-stat">
          <span>Open</span>
          <strong>{loading ? "—" : counts.open}</strong>
        </div>
        <div className="dashboard-stat">
          <span>In progress</span>
          <strong>{loading ? "—" : counts.inProgress}</strong>
        </div>
        <div className="dashboard-stat">
          <span>Closed</span>
          <strong>{loading ? "—" : counts.closed}</strong>
        </div>
      </div>

      <div className="case-section-heading">
        <div>
          <span className="eyebrow">CASE MANAGEMENT</span>
          <h2>Your cases</h2>
        </div>

        <button
          type="button"
          className="primary-button dashboard-create-button"
          onClick={() => {
            setShowForm((previous) => !previous);
            setError("");
            setNotice("");
          }}
        >
          {showForm ? "Cancel" : "Create a case"}
        </button>
      </div>

      {notice && <div className="dashboard-notice">{notice}</div>}
      {error && (
        <div className="dashboard-error" role="alert">
          {error}
        </div>
      )}

      {showForm && (
        <form className="case-form" onSubmit={handleCreateCase}>
          <div className="case-form-heading">
            <h3>New case</h3>
            <p>Enter the basic information for this legal matter.</p>
          </div>

          <label>
            Case title
            <input
              name="title"
              value={form.title}
              onChange={handleFormChange}
              minLength={3}
              maxLength={200}
              required
              disabled={submitting}
            />
          </label>

          <label>
            Case reference
            <input
              name="caseReference"
              value={form.caseReference}
              onChange={handleFormChange}
              maxLength={100}
              disabled={submitting}
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleFormChange}
              maxLength={10000}
              rows={4}
              disabled={submitting}
            />
          </label>

          <div className="case-form-actions">
            <button
              type="button"
              className="dashboard-secondary-button"
              onClick={() => setShowForm(false)}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
            >
              {submitting ? "Creating..." : "Create case"}
            </button>
          </div>
        </form>
      )}

      <div className="case-toolbar">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search your cases"
          aria-label="Search cases"
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Filter cases by status"
        >
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="in_progress">In progress</option>
          <option value="closed">Closed</option>
        </select>

        <button
          type="button"
          className="dashboard-secondary-button"
          onClick={loadCases}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {loading ? (
        <div className="dashboard-state">Loading your cases...</div>
      ) : filteredCases.length === 0 ? (
        <div className="dashboard-empty">
          <h3>{cases.length === 0 ? "No cases yet" : "No matching cases"}</h3>
          <p>
            {cases.length === 0
              ? "Cases you create or receive through sharing will appear here."
              : "Try changing your search or status filter."}
          </p>
          {cases.length === 0 && (
            <button
              type="button"
              className="primary-button"
              onClick={() => setShowForm(true)}
            >
              Create your first case
            </button>
          )}
        </div>
      ) : (
        <div className="case-list">
          {filteredCases.map((item) => {
            const isOwner = item.access === "owner";

            return (
              <article className="case-card" key={item.id}>
                <div className="case-card-main">
                  <div className="case-card-title">
                    <div>
                      <h3>{item.title}</h3>
                      <span className="case-reference">
                        {item.caseReference || `Case #${item.id}`}
                      </span>
                    </div>

                    <span className={`case-status status-${item.status}`}>
                      {STATUS_LABELS[item.status] || item.status}
                    </span>
                  </div>

                  {item.description && (
                    <p className="case-description">{item.description}</p>
                  )}

                  <div className="case-card-meta">
                    <span>Created {formatDate(item.createdAt)}</span>
                    <span>
                      {isOwner ? "Owner access" : "Shared read-only access"}
                    </span>
                  </div>
                </div>

                <div className="case-card-actions">
                  <button
                    type="button"
                    className="dashboard-secondary-button"
                    onClick={() => navigate(`/cases/${item.id}`)}
                  >
                    View case
                  </button>
                  {isOwner ? (
                    <label className="case-status-control">
                      <span>Update status</span>
                      <select
                        value={item.status}
                        disabled={updatingId === item.id}
                        onChange={(event) =>
                          handleStatusChange(item, event.target.value)
                        }
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In progress</option>
                        <option value="closed">Closed</option>
                      </select>
                    </label>
                  ) : (
                    <span className="read-only-label">Read only</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default AccountPage;