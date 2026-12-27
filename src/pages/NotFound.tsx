import { Link } from 'react-router';
export default function NotFound() {
  return (
    <section className="not-found page-width">
      <span className="court__back not-found__card" aria-hidden="true">
        <span>404</span>
      </span>
      <div>
        <h1>That card isn't in the deck</h1>
        <p>The page may have moved, or the link has a typo.</p>
        <p className="hero__actions">
          <Link className="button button--primary" to="/projects">
            See every project
          </Link>
          <Link className="button" to="/">
            Go home
          </Link>
        </p>
      </div>
    </section>
  );
}
