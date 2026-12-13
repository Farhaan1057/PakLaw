
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link to="/" className="footer-brand">
          PakLaw<span>.</span>
        </Link>

        <p>
          A structured approach to Pakistani legal research
          and case management.
        </p>

        <span className="footer-copy">
          © {new Date().getFullYear()} PakLaw
        </span>
      </div>
    </footer>
  );
}

export default Footer;
