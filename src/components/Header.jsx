import { Link, useLocation } from 'react-router-dom';

function Header({ favoritesCount }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isFavorites =
    location.pathname === '/catalogo' && location.search.includes('favoritos=1');
  const isCatalog = location.pathname === '/catalogo' && !isFavorites;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" />
            </svg>
          </span>
          <span>FitCatalog</span>
        </Link>

        <nav className="nav-links" aria-label="Navegação principal">
          <Link to="/" className={`nav-link ${isHome ? 'active' : ''}`}>
            Início
          </Link>
          <Link to="/catalogo" className={`nav-link ${isCatalog ? 'active' : ''}`}>
            Catálogo
          </Link>
          <Link
            to="/catalogo?favoritos=1"
            className={`nav-link ${isFavorites ? 'active' : ''}`}
          >
            Favoritos
            <span className="badge-count">{favoritesCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;