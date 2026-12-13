
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import "../styles/admin.css";

const EMPTY_CATEGORY = { name: "", slug: "", description: "" };

const EMPTY_ACT = {
  title: "",
  shortTitle: "",
  actYear: "",
  jurisdiction: "Pakistan",
  sourceName: "",
  sourceUrl: "",
};

const EMPTY_SECTION = {
  actId: "",
  categoryId: "",
  sectionNumber: "",
  heading: "",
};

const EMPTY_VERSION = {
  content: "",
  sourceName: "",
  sourceUrl: "",
  effectiveFrom: "",
};

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "categories", label: "Categories" },
  { id: "acts", label: "Legal acts" },
  { id: "sections", label: "Sections & versions" },
  { id: "users", label: "Users" },
  { id: "cases", label: "Cases" },
];

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

function AdminDashboardPage() {
  const { user, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [statistics, setStatistics] = useState(null);

  const [categories, setCategories] = useState([]);
  const [acts, setActs] = useState([]);
  const [sections, setSections] = useState([]);
  const [users, setUsers] = useState([]);
  const [cases, setCases] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  const [categoryForm, setCategoryForm] = useState(EMPTY_CATEGORY);
  const [actForm, setActForm] = useState(EMPTY_ACT);
  const [sectionForm, setSectionForm] = useState(EMPTY_SECTION);
  const [versionForm, setVersionForm] = useState(EMPTY_VERSION);

  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editingActId, setEditingActId] = useState(null);
  const [editingSectionId, setEditingSectionId] = useState(null);
  const [versionSection, setVersionSection] = useState(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [
        dashboardResult,
        categoryResult,
        actResult,
        sectionResult,
        userResult,
        caseResult,
      ] = await Promise.all([
        apiRequest("/admin/dashboard"),
        apiRequest("/admin/categories"),
        apiRequest("/admin/acts"),
        apiRequest("/admin/sections"),
        apiRequest("/admin/users"),
        apiRequest("/admin/cases"),
      ]);

      setStatistics(dashboardResult.data.statistics);
      setCategories(categoryResult.data.categories || []);
      setActs(actResult.data.acts || []);
      setSections(sectionResult.data.sections || []);
      setUsers(userResult.data.users || []);
      setCases(caseResult.data.cases || []);
    } catch (requestError) {
      setError(requestError.message || "Unable to load administration data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    return categories.filter(
      (item) =>
        !query ||
        item.name?.toLowerCase().includes(query) ||
        item.slug?.toLowerCase().includes(query),
    );
  }, [categories, search]);

  const filteredActs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return acts.filter(
      (item) =>
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.short_title?.toLowerCase().includes(query) ||
        String(item.act_year || "").includes(query),
    );
  }, [acts, search]);

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sections.filter(
      (item) =>
        !query ||
        item.section_number?.toLowerCase().includes(query) ||
        item.heading?.toLowerCase().includes(query) ||
        item.act_title?.toLowerCase().includes(query) ||
        item.category_name?.toLowerCase().includes(query),
    );
  }, [sections, search]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter(
      (item) =>
        !query ||
        item.full_name?.toLowerCase().includes(query) ||
        item.email?.toLowerCase().includes(query) ||
        item.role?.toLowerCase().includes(query),
    );
  }, [users, search]);

  const filteredCases = useMemo(() => {
    const query = search.trim().toLowerCase();

    return cases.filter(
      (item) =>
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.owner_name?.toLowerCase().includes(query) ||
        item.owner_email?.toLowerCase().includes(query) ||
        item.case_reference?.toLowerCase().includes(query) ||
        item.status?.toLowerCase().includes(query),
    );
  }, [cases, search]);

  function clearMessages() {
    setError("");
    setNotice("");
  }

  function cancelCategoryEdit() {
    setEditingCategoryId(null);
    setCategoryForm(EMPTY_CATEGORY);
  }

  function cancelActEdit() {
    setEditingActId(null);
    setActForm(EMPTY_ACT);
  }

  function cancelSectionEdit() {
    setEditingSectionId(null);
    setSectionForm(EMPTY_SECTION);
  }

  function startCategoryEdit(item) {
    clearMessages();
    setEditingCategoryId(item.id);
    setCategoryForm({
      name: item.name || "",
      slug: item.slug || "",
      description: item.description || "",
    });
    setActiveTab("categories");
  }

  function startActEdit(item) {
    clearMessages();
    setEditingActId(item.id);
    setActForm({
      title: item.title || "",
      shortTitle: item.short_title || "",
      actYear: item.act_year ?? "",
      jurisdiction: item.jurisdiction || "",
      sourceName: item.source_name || "",
      sourceUrl: item.source_url || "",
    });
    setActiveTab("acts");
  }

  function startSectionEdit(item) {
    clearMessages();
    setEditingSectionId(item.id);
    setSectionForm({
      actId: String(item.act_id),
      categoryId: item.category_id ? String(item.category_id) : "",
      sectionNumber: item.section_number || "",
      heading: item.heading || "",
    });
    setActiveTab("sections");
  }

  async function saveCategory(event) {
    event.preventDefault();
    clearMessages();

    if (categoryForm.name.trim().length < 2) {
      setError("Enter a category name containing at least 2 characters.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        name: categoryForm.name.trim(),
        slug: categoryForm.slug.trim(),
        description: categoryForm.description.trim(),
      };

      const result = await apiRequest(
        editingCategoryId
          ? `/admin/categories/${editingCategoryId}`
          : "/admin/categories",
        {
          method: editingCategoryId ? "PATCH" : "POST",
          body: JSON.stringify(payload),
        },
      );

      setNotice(result.message || "Category saved.");
      cancelCategoryEdit();
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function saveAct(event) {
    event.preventDefault();
    clearMessages();

    if (actForm.title.trim().length < 2) {
      setError("Enter a legal act title.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        title: actForm.title.trim(),
        shortTitle: actForm.shortTitle.trim(),
        actYear: actForm.actYear === "" ? null : Number(actForm.actYear),
        jurisdiction: actForm.jurisdiction.trim(),
        sourceName: actForm.sourceName.trim(),
        sourceUrl: actForm.sourceUrl.trim() || null,
      };

      const result = await apiRequest(
        editingActId ? `/admin/acts/${editingActId}` : "/admin/acts",
        {
          method: editingActId ? "PATCH" : "POST",
          body: JSON.stringify(payload),
        },
      );

      setNotice(result.message || "Legal act saved.");
      cancelActEdit();
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function saveSection(event) {
    event.preventDefault();
    clearMessages();

    if (
      !sectionForm.actId ||
      !sectionForm.sectionNumber.trim() ||
      !sectionForm.heading.trim()
    ) {
      setError("Select an act and provide the section number and heading.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        actId: Number(sectionForm.actId),
        categoryId: sectionForm.categoryId
          ? Number(sectionForm.categoryId)
          : null,
        sectionNumber: sectionForm.sectionNumber.trim(),
        heading: sectionForm.heading.trim(),
      };

      const result = await apiRequest(
        editingSectionId
          ? `/admin/sections/${editingSectionId}`
          : "/admin/sections",
        {
          method: editingSectionId ? "PATCH" : "POST",
          body: JSON.stringify(payload),
        },
      );

      setNotice(result.message || "Legal section saved.");
      cancelSectionEdit();
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function saveVersion(event) {
    event.preventDefault();
    clearMessages();

    if (versionForm.content.trim().length < 10) {
      setError("Legal text must contain at least 10 characters.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        content: versionForm.content.trim(),
        sourceName: versionForm.sourceName.trim(),
        sourceUrl: versionForm.sourceUrl.trim() || null,
        effectiveFrom: versionForm.effectiveFrom || null,
      };

      const result = await apiRequest(
        `/legal/sections/${versionSection.id}/versions`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        },
      );

      setNotice(result.message || "Legal text version published.");
      setVersionSection(null);
      setVersionForm(EMPTY_VERSION);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function changeUserRole(item, newRole) {
    if (!["citizen", "lawyer"].includes(newRole)) return;
    if (newRole === item.role) return;
    if (item.deleted_at) return;

    const confirmed = window.confirm(
      `Change ${item.full_name}'s role from ${item.role} to ${newRole}?`,
    );

    if (!confirmed) return;

    clearMessages();
    setSaving(true);

    try {
      const result = await apiRequest(`/admin/users/${item.id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: newRole }),
      });

      setNotice(result.message || "User role updated successfully.");
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message || "Unable to update user role.");
    } finally {
      setSaving(false);
    }
  }

  async function changeUserStatus(item) {
    if (
      item.role === "admin" ||
      String(item.id) === String(user.id) ||
      item.deleted_at
    ) {
      return;
    }

    const nextStatus = !item.is_active;
    const action = nextStatus ? "activate" : "deactivate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${item.full_name}'s account?`,
    );

    if (!confirmed) return;

    clearMessages();
    setSaving(true);

    try {
      const result = await apiRequest(`/admin/users/${item.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ is_active: nextStatus }),
      });

      setNotice(
        result.message ||
          `User account ${nextStatus ? "activated" : "deactivated"} successfully.`,
      );

      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message || "Unable to update account status.");
    } finally {
      setSaving(false);
    }
  }

  async function removeUser(item) {
    if (
      item.role === "admin" ||
      String(item.id) === String(user.id) ||
      item.deleted_at
    ) {
      return;
    }

    const confirmed = window.confirm(
      `Remove ${item.full_name} (${item.email})? Their account will be anonymized and disabled. Existing cases and documents will be preserved.`,
    );

    if (!confirmed) return;

    clearMessages();
    setSaving(true);

    try {
      const result = await apiRequest(`/admin/users/${item.id}`, {
        method: "DELETE",
      });

      setNotice(result.message || "User account removed successfully.");
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message || "Unable to remove user account.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(kind, item) {
    const labels = {
      category: item.name,
      act: item.title,
      section: `Section ${item.section_number}`,
    };

    const endpoints = {
      category: `/admin/categories/${item.id}`,
      act: `/admin/acts/${item.id}`,
      section: `/admin/sections/${item.id}`,
    };

    if (!window.confirm(`Delete ${labels[kind]}? This cannot be undone.`)) {
      return;
    }

    clearMessages();
    setSaving(true);

    try {
      const result = await apiRequest(endpoints[kind], {
        method: "DELETE",
      });

      setNotice(result.message || "Record deleted.");

      if (kind === "category" && editingCategoryId === item.id) {
        cancelCategoryEdit();
      }

      if (kind === "act" && editingActId === item.id) {
        cancelActEdit();
      }

      if (kind === "section" && editingSectionId === item.id) {
        cancelSectionEdit();
      }

      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  function openVersionEditor(item) {
    clearMessages();
    setVersionSection(item);
    setVersionForm(EMPTY_VERSION);
    setActiveTab("sections");
  }

  if (!user || user.role !== "admin") return null;

  const statCards = [
    ["Users", statistics?.users],
    ["Legal acts", statistics?.acts],
    ["Categories", statistics?.categories],
    ["Legal sections", statistics?.sections],
    ["Text versions", statistics?.versions],
    ["Cases", statistics?.cases],
    ["PDF documents", statistics?.documents],
  ];

  return (
    <section className="admin-page">
      <div className="admin-heading">
        <div>
          <span className="eyebrow">PAKLAW ADMINISTRATION</span>
          <h1>Admin workspace</h1>
          <p>Manage the legal library and monitor platform content.</p>
        </div>

        <div className="admin-heading-actions">
          <button
            type="button"
            className="dashboard-secondary-button"
            onClick={loadDashboard}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh data"}
          </button>
        </div>
      </div>

      <div className="admin-welcome">
        <div>
          <strong>{user.fullName}</strong>
          <span>{user.email}</span>
        </div>
        <span className="admin-role">Administrator</span>
      </div>

      <nav className="admin-tabs" aria-label="Administration sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? "admin-tab active" : "admin-tab"}
            onClick={() => {
              clearMessages();
              setSearch("");
              setActiveTab(tab.id);
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {notice && (
        <div className="dashboard-notice" role="status">
          {notice}
        </div>
      )}

      {error && (
        <div className="dashboard-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="admin-state">Loading administration data...</div>
      ) : (
        <>
          {activeTab === "overview" && (
            <section className="admin-panel">
              <div className="admin-section-title">
                <div>
                  <span className="eyebrow">PLATFORM SUMMARY</span>
                  <h2>Content overview</h2>
                </div>
                <p>Live totals from the PakLaw database.</p>
              </div>

              <div className="admin-stat-grid">
                {statCards.map(([label, value]) => (
                  <article className="admin-stat-card" key={label}>
                    <span>{label}</span>
                    <strong>{value ?? "—"}</strong>
                  </article>
                ))}
              </div>

              <div className="admin-overview-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setActiveTab("categories")}
                >
                  Manage categories
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setActiveTab("acts")}
                >
                  Manage legal acts
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setActiveTab("sections")}
                >
                  Manage sections
                </button>
              </div>
            </section>
          )}

          {activeTab === "categories" && (
            <section className="admin-panel">
              <div className="admin-section-title">
                <div>
                  <span className="eyebrow">LEGAL TAXONOMY</span>
                  <h2>Categories</h2>
                </div>
                <span className="admin-count">{categories.length} total</span>
              </div>

              <form className="admin-form" onSubmit={saveCategory}>
                <h3>
                  {editingCategoryId ? "Edit category" : "Add a category"}
                </h3>

                <div className="admin-form-grid">
                  <label>
                    Category name *
                    <input
                      value={categoryForm.name}
                      onChange={(e) =>
                        setCategoryForm((p) => ({
                          ...p,
                          name: e.target.value,
                        }))
                      }
                      maxLength={100}
                      required
                    />
                  </label>

                  <label>
                    Slug (optional)
                    <input
                      value={categoryForm.slug}
                      onChange={(e) =>
                        setCategoryForm((p) => ({
                          ...p,
                          slug: e.target.value,
                        }))
                      }
                      maxLength={120}
                      placeholder="Generated from name if blank"
                    />
                  </label>

                  <label className="admin-field-wide">
                    Description
                    <textarea
                      value={categoryForm.description}
                      onChange={(e) =>
                        setCategoryForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      rows={2}
                      maxLength={1000}
                    />
                  </label>
                </div>

                <div className="admin-form-actions">
                  {editingCategoryId && (
                    <button
                      type="button"
                      className="dashboard-secondary-button"
                      onClick={cancelCategoryEdit}
                    >
                      Cancel edit
                    </button>
                  )}

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingCategoryId
                        ? "Save category"
                        : "Create category"}
                  </button>
                </div>
              </form>

              <div className="admin-list-toolbar">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search categories"
                  aria-label="Search categories"
                />
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Slug</th>
                      <th>Sections</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCategories.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.name}</strong>
                          {item.description && <small>{item.description}</small>}
                        </td>
                        <td>{item.slug}</td>
                        <td>{item.section_count}</td>
                        <td className="admin-row-actions">
                          <button
                            type="button"
                            onClick={() => startCategoryEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => deleteRecord("category", item)}
                            disabled={saving}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredCategories.length === 0 && (
                      <tr>
                        <td colSpan="4" className="admin-empty-cell">
                          No categories found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === "acts" && (
            <section className="admin-panel">
              <div className="admin-section-title">
                <div>
                  <span className="eyebrow">LEGISLATION</span>
                  <h2>Legal acts</h2>
                </div>
                <span className="admin-count">{acts.length} total</span>
              </div>

              <form className="admin-form" onSubmit={saveAct}>
                <h3>{editingActId ? "Edit legal act" : "Add a legal act"}</h3>

                <div className="admin-form-grid">
                  <label className="admin-field-wide">
                    Act title *
                    <input
                      value={actForm.title}
                      onChange={(e) =>
                        setActForm((p) => ({ ...p, title: e.target.value }))
                      }
                      maxLength={255}
                      required
                    />
                  </label>

                  <label>
                    Short title
                    <input
                      value={actForm.shortTitle}
                      onChange={(e) =>
                        setActForm((p) => ({
                          ...p,
                          shortTitle: e.target.value,
                        }))
                      }
                      maxLength={100}
                    />
                  </label>

                  <label>
                    Year
                    <input
                      type="number"
                      min="1000"
                      max="3000"
                      value={actForm.actYear}
                      onChange={(e) =>
                        setActForm((p) => ({ ...p, actYear: e.target.value }))
                      }
                    />
                  </label>

                  <label>
                    Jurisdiction
                    <input
                      value={actForm.jurisdiction}
                      onChange={(e) =>
                        setActForm((p) => ({
                          ...p,
                          jurisdiction: e.target.value,
                        }))
                      }
                      maxLength={150}
                    />
                  </label>

                  <label>
                    Source name
                    <input
                      value={actForm.sourceName}
                      onChange={(e) =>
                        setActForm((p) => ({
                          ...p,
                          sourceName: e.target.value,
                        }))
                      }
                      maxLength={255}
                    />
                  </label>

                  <label className="admin-field-wide">
                    Source URL
                    <input
                      type="url"
                      value={actForm.sourceUrl}
                      onChange={(e) =>
                        setActForm((p) => ({
                          ...p,
                          sourceUrl: e.target.value,
                        }))
                      }
                      placeholder="https://"
                    />
                  </label>
                </div>

                <div className="admin-form-actions">
                  {editingActId && (
                    <button
                      type="button"
                      className="dashboard-secondary-button"
                      onClick={cancelActEdit}
                    >
                      Cancel edit
                    </button>
                  )}

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingActId
                        ? "Save act"
                        : "Create act"}
                  </button>
                </div>
              </form>

              <div className="admin-list-toolbar">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search legal acts"
                  aria-label="Search legal acts"
                />
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Act</th>
                      <th>Year</th>
                      <th>Jurisdiction</th>
                      <th>Sections</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredActs.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.title}</strong>
                          {item.short_title && <small>{item.short_title}</small>}
                        </td>
                        <td>{item.act_year || "—"}</td>
                        <td>{item.jurisdiction || "—"}</td>
                        <td>{item.section_count}</td>
                        <td className="admin-row-actions">
                          <button
                            type="button"
                            onClick={() => startActEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => deleteRecord("act", item)}
                            disabled={saving}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredActs.length === 0 && (
                      <tr>
                        <td colSpan="5" className="admin-empty-cell">
                          No legal acts found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === "sections" && (
            <section className="admin-panel">
              <div className="admin-section-title">
                <div>
                  <span className="eyebrow">PROVISIONS & VERSION HISTORY</span>
                  <h2>Legal sections</h2>
                </div>
                <span className="admin-count">{sections.length} total</span>
              </div>

              <form className="admin-form" onSubmit={saveSection}>
                <h3>
                  {editingSectionId
                    ? "Edit legal section"
                    : "Add a legal section"}
                </h3>

                <div className="admin-form-grid">
                  <label>
                    Legal act *
                    <select
                      value={sectionForm.actId}
                      onChange={(e) =>
                        setSectionForm((p) => ({ ...p, actId: e.target.value }))
                      }
                      required
                    >
                      <option value="">Select an act</option>
                      {acts.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Category
                    <select
                      value={sectionForm.categoryId}
                      onChange={(e) =>
                        setSectionForm((p) => ({
                          ...p,
                          categoryId: e.target.value,
                        }))
                      }
                    >
                      <option value="">No category</option>
                      {categories.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Section number *
                    <input
                      value={sectionForm.sectionNumber}
                      onChange={(e) =>
                        setSectionForm((p) => ({
                          ...p,
                          sectionNumber: e.target.value,
                        }))
                      }
                      maxLength={50}
                      required
                    />
                  </label>

                  <label>
                    Heading *
                    <input
                      value={sectionForm.heading}
                      onChange={(e) =>
                        setSectionForm((p) => ({
                          ...p,
                          heading: e.target.value,
                        }))
                      }
                      maxLength={500}
                      required
                    />
                  </label>
                </div>

                <div className="admin-form-actions">
                  {editingSectionId && (
                    <button
                      type="button"
                      className="dashboard-secondary-button"
                      onClick={cancelSectionEdit}
                    >
                      Cancel edit
                    </button>
                  )}

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={saving || acts.length === 0}
                  >
                    {saving
                      ? "Saving..."
                      : editingSectionId
                        ? "Save section"
                        : "Create section"}
                  </button>
                </div>
              </form>

              {versionSection && (
                <form
                  className="admin-form admin-version-form"
                  onSubmit={saveVersion}
                >
                  <div className="admin-version-heading">
                    <div>
                      <span className="eyebrow">PUBLISH LEGAL TEXT</span>
                      <h3>
                        New version — Section {versionSection.section_number}
                      </h3>
                      <p>
                        {versionSection.heading} · {versionSection.act_title}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="dashboard-secondary-button"
                      onClick={() => setVersionSection(null)}
                    >
                      Close
                    </button>
                  </div>

                  <div className="admin-form-grid">
                    <label className="admin-field-wide">
                      Legal text *
                      <textarea
                        value={versionForm.content}
                        onChange={(e) =>
                          setVersionForm((p) => ({
                            ...p,
                            content: e.target.value,
                          }))
                        }
                        rows={10}
                        minLength={10}
                        maxLength={50000}
                        required
                      />
                    </label>

                    <label>
                      Source name
                      <input
                        value={versionForm.sourceName}
                        onChange={(e) =>
                          setVersionForm((p) => ({
                            ...p,
                            sourceName: e.target.value,
                          }))
                        }
                        maxLength={255}
                      />
                    </label>

                    <label>
                      Effective from
                      <input
                        type="date"
                        value={versionForm.effectiveFrom}
                        onChange={(e) =>
                          setVersionForm((p) => ({
                            ...p,
                            effectiveFrom: e.target.value,
                          }))
                        }
                      />
                    </label>

                    <label className="admin-field-wide">
                      Source URL
                      <input
                        type="url"
                        value={versionForm.sourceUrl}
                        onChange={(e) =>
                          setVersionForm((p) => ({
                            ...p,
                            sourceUrl: e.target.value,
                          }))
                        }
                        placeholder="https://"
                      />
                    </label>
                  </div>

                  <p className="admin-version-warning">
                    Publishing a new version marks the previous current version
                    as historical. Existing case links remain attached to their
                    original version.
                  </p>

                  <div className="admin-form-actions">
                    <button
                      type="button"
                      className="dashboard-secondary-button"
                      onClick={() => setVersionSection(null)}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="primary-button"
                      disabled={saving}
                    >
                      {saving ? "Publishing..." : "Publish version"}
                    </button>
                  </div>
                </form>
              )}

              <div className="admin-list-toolbar">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search section, heading, act or category"
                  aria-label="Search legal sections"
                />
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Section</th>
                      <th>Act</th>
                      <th>Category</th>
                      <th>Current version</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredSections.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>Section {item.section_number}</strong>
                          <small>{item.heading}</small>
                        </td>

                        <td>{item.act_title}</td>
                        <td>{item.category_name || "—"}</td>

                        <td>
                          {item.has_current_version ? (
                            <>
                              <span className="admin-version-badge">
                                v{item.current_version_number}
                              </span>
                              <small>
                                Effective{" "}
                                {formatDate(item.current_effective_from)}
                              </small>
                            </>
                          ) : (
                            <span className="admin-missing-version">
                              No text version
                            </span>
                          )}
                        </td>

                        <td className="admin-row-actions admin-section-actions">
                          <Link
                            to={`/legal/sections/${item.id}`}
                            className="admin-inline-link"
                          >
                            History
                          </Link>

                          <button
                            type="button"
                            onClick={() => openVersionEditor(item)}
                          >
                            Add version
                          </button>

                          <button
                            type="button"
                            onClick={() => startSectionEdit(item)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="danger"
                            onClick={() => deleteRecord("section", item)}
                            disabled={saving}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredSections.length === 0 && (
                      <tr>
                        <td colSpan="5" className="admin-empty-cell">
                          No legal sections found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="admin-footnote">
                Section text is maintained through version history. Publishing
                a new version preserves previous text instead of overwriting it.
              </p>
            </section>
          )}

          {activeTab === "users" && (
            <section className="admin-panel">
              <div className="admin-section-title">
                <div>
                  <span className="eyebrow">PLATFORM ACCOUNTS</span>
                  <h2>Registered users</h2>
                </div>
                <span className="admin-count">{users.length} total</span>
              </div>

              <div className="admin-list-toolbar">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email or role"
                  aria-label="Search users"
                />
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Account status</th>
                      <th>Registered</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((item) => {
                      const isProtected =
                        item.role === "admin" ||
                        String(item.id) === String(user.id);

                      const isRemoved = Boolean(item.deleted_at);

                      return (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.full_name}</strong>
                          </td>

                          <td>{item.email}</td>

                          <td>
                            <span className="admin-version-badge">
                              {item.role}
                            </span>
                          </td>

                          <td>
                            {isRemoved ? (
                              <span className="admin-missing-version">
                                Removed
                              </span>
                            ) : item.is_active ? (
                              <span className="admin-version-badge">
                                Active
                              </span>
                            ) : (
                              <span className="admin-missing-version">
                                Deactivated
                              </span>
                            )}
                          </td>

                          <td>{formatDate(item.created_at)}</td>

                          <td className="admin-row-actions">
                            {isProtected || isRemoved ? (
                              <span className="admin-footnote">
                                {isRemoved ? "Removed" : "Protected"}
                              </span>
                            ) : (
                              <>
                                <select
                                  value={item.role}
                                  disabled={saving}
                                  onChange={(e) =>
                                    changeUserRole(item, e.target.value)
                                  }
                                  aria-label={`Change role for ${item.full_name}`}
                                >
                                  <option value="citizen">Citizen</option>
                                  <option value="lawyer">Lawyer</option>
                                </select>

                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={() => changeUserStatus(item)}
                                >
                                  {item.is_active ? "Deactivate" : "Activate"}
                                </button>

                                <button
                                  type="button"
                                  className="danger"
                                  disabled={saving}
                                  onClick={() => removeUser(item)}
                                >
                                  Remove
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })}

                    {filteredUsers.length === 0 && (
                      <tr>
                        <td colSpan="6" className="admin-empty-cell">
                          No users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="admin-footnote">
                Administrators and your own account are protected. Deactivated
                accounts cannot log in. Removing a user anonymizes and disables
                their account while preserving their existing cases and
                documents. Passwords and private credentials are never
                displayed.
              </p>
            </section>
          )}

          {activeTab === "cases" && (
            <section className="admin-panel">
              <div className="admin-section-title">
                <div>
                  <span className="eyebrow">PLATFORM ACTIVITY</span>
                  <h2>Registered cases</h2>
                </div>
                <span className="admin-count">{cases.length} total</span>
              </div>

              <div className="admin-list-toolbar">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search case, owner, reference or status"
                  aria-label="Search cases"
                />
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Case</th>
                      <th>Owner</th>
                      <th>Reference</th>
                      <th>Status</th>
                      <th>Created</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCases.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.title}</strong>
                        </td>

                        <td>
                          <strong>{item.owner_name}</strong>
                          <small>{item.owner_email}</small>
                        </td>

                        <td>{item.case_reference || "—"}</td>

                        <td>
                          <span className="admin-version-badge">
                            {item.status?.replace("_", " ") || "—"}
                          </span>
                        </td>

                        <td>{formatDate(item.created_at)}</td>
                      </tr>
                    ))}

                    {filteredCases.length === 0 && (
                      <tr>
                        <td colSpan="5" className="admin-empty-cell">
                          No cases found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="admin-footnote">
                This is an administrative overview of case records. Private
                case descriptions and uploaded documents are not displayed.
              </p>
            </section>
          )}
        </>
      )}
    </section>
  );
}

export default AdminDashboardPage;
