import { Link, Outlet } from "react-router-dom";
import { ErrorBoundary } from "./ErrorBoundary";

const links = [
  { to: "/", label: "Отряд" },
  { to: "/candidates", label: "Кандидатам" },
  { to: "/contacts", label: "Контакты" },
];

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <header className="header">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true" />
          <span>BackSpace</span>
        </Link>
        <nav aria-label="Основная навигация">
          <ul className="nav">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="button button-small" to="/join">
          Вступить
        </Link>
      </header>
      <main id="main">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <footer className="footer">
        <p>BackSpace — профильный IT-отряд штаба МСО МГУ.</p>
        <p className="muted">Помни о космосе внутри себя.</p>
      </footer>
    </>
  );
}
