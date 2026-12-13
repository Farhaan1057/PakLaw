
function ForUsersPage() {
  const roles = [
    {
      number: "01",
      name: "Citizen",
      description:
        "A citizen will be able to maintain personal case workspaces, organize relevant documents and share selected case information with a lawyer.",
      responsibilities: [
        "Create and organize personal cases",
        "Associate relevant legal provisions",
        "Upload case-related PDF documents",
        "Grant or revoke read-only lawyer access"
      ]
    },
    {
      number: "02",
      name: "Lawyer",
      description:
        "A lawyer will be able to access cases that citizens have explicitly shared and review their associated information.",
      responsibilities: [
        "Access shared case workspaces",
        "Review associated legal provisions",
        "Read shared case documents",
        "Work within authorized access permissions"
      ]
    },
    {
      number: "03",
      name: "Administrator",
      description:
        "An administrator will maintain the legal information available through the platform and oversee system-level information.",
      responsibilities: [
        "Manage selected legal acts and sections",
        "Maintain source references",
        "Manage section version history",
        "Review platform usage information"
      ]
    }
  ];

  return (
    <section className="inner-page">
      <div className="page-intro">
        <span className="eyebrow">USER ROLES</span>
        <h1>
          Different responsibilities.
          <br />
          <span>One connected system.</span>
        </h1>
        <p>
          PakLaw separates user responsibilities so that
          personal case information and administrative legal
          content can be managed appropriately.
        </p>
      </div>

      <div className="role-list">
        {roles.map((role) => (
          <article className="role-card" key={role.number}>
            <div className="role-heading">
              <span className="feature-number">{role.number}</span>
              <h2>{role.name}</h2>
            </div>

            <p>{role.description}</p>

            <div className="role-divider" />

            <h3>Responsibilities</h3>

            <ul>
              {role.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ForUsersPage;
