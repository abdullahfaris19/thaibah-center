import { Link } from "react-router";

function NotFound() {
  return (
    <section className="page-section">
      <div className="container">

        <span className="page-label">
          Error 404
        </span>

        <h1>Page Not Found</h1>

        <p>
          The page you are looking for does not exist.
        </p>

        <Link className="page-button" to="/">
          Back to Home
        </Link>

      </div>
    </section>
  );
}

export default NotFound;