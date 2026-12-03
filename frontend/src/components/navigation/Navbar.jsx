import { Link } from 'react-router-dom'

// `onToggleMenu` n'est fourni que par les espaces dotés d'une barre latérale.
export function Navbar({ homePath = '/', isMenuOpen = false, onToggleMenu, children }) {
  return (
    <header className="navbar">
      {onToggleMenu && (
        <button
          type="button"
          className="icon-button navbar__toggle"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMenuOpen}
          aria-controls="sidebar"
          onClick={onToggleMenu}
        >
          ☰
        </button>
      )}
      <Link to={homePath} className="navbar__brand">
        <img src="/favicon.svg" alt="" width="30" height="30" />
        ToolShare
      </Link>
      <div className="navbar__actions">{children}</div>
    </header>
  )
}
