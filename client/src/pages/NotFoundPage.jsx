
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This page doesn't exist.</h1>
      <p>
        The address may be incorrect or the page may have moved.
      </p>
      <Link to="/" className="primary-button">
        Return home <span>→</span>
      </Link>
    </section>
  );
}

export default NotFoundPage;
