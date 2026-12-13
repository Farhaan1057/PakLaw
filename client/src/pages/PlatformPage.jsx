
function PlatformPage() {
  const capabilities = [
    {
      number: "01",
      title: "Legislation management",
      description:
        "Selected Pakistan Penal Code provisions will be maintained through an administrator-controlled system, with source references and version history."
    },
    {
      number: "02",
      title: "Legal section search",
      description:
        "The planned search system will support section numbers, keywords and categories, with results ranked by relevance."
    },
    {
      number: "03",
      title: "Case workspaces",
      description:
        "Users will be able to organize individual cases and associate relevant legal provisions with their records."
    },
    {
      number: "04",
      title: "Document management",
      description:
        "Private PDF documents will be associated with case workspaces and protected through access controls."
    },
    {
      number: "05",
      title: "Section version history",
      description:
        "Case references will retain links to specific section versions, helping preserve the legal context associated with a case."
    },
    {
      number: "06",
      title: "Case sharing",
      description:
        "Citizens will be able to grant lawyers read-only access to selected case information and revoke that access when required."
    }
  ];

  return (
    <section className="inner-page">
      <div className="page-intro">
        <span className="eyebrow">PLATFORM OVERVIEW</span>
        <h1>
          One organized environment
          <br />
          <span>for legal work.</span>
        </h1>
        <p>
          PakLaw is planned as an integrated legal research
          and case management application, with clear access
          boundaries for each user role.
        </p>
      </div>

      <div className="capability-list">
        {capabilities.map((item) => (
          <article className="capability-item" key={item.number}>
            <span className="feature-number">{item.number}</span>

            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>

            <span className="capability-arrow" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </div>

      <div className="platform-note">
        <span className="eyebrow">DESIGN PRINCIPLE</span>
        <h2>Accuracy, traceability and access control.</h2>
        <p>
          Legal information should retain its source context.
          Case records should remain private, and shared access
          should be controlled by the person who owns the case.
        </p>
      </div>
    </section>
  );
}

export default PlatformPage;
