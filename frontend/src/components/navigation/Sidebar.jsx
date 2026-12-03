import { NavLink } from 'react-router-dom'
import { classNames } from '../../utils/classNames'

// links : [{ to, label, end }]
export function Sidebar({ title, links, isOpen, onNavigate }) {
  return (
    <nav id="sidebar" className={classNames('sidebar', isOpen && 'sidebar--open')} aria-label={title}>
      <p className="sidebar__title">{title}</p>
      {links.map(({ to, label, end }) => (
        <NavLink key={to} to={to} end={end} className="sidebar__link" onClick={onNavigate}>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
