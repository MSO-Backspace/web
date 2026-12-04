import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <h1>404</h1>
      <p className="lead">Такой страницы нет — возможно, она ещё в бэклоге.</p>
      <Link className="button" to="/">
        На главную
      </Link>
    </section>
  );
}
