import { classNames } from '../../utils/classNames'

export function Card({ title, actions, className, children }) {
  return (
    <section className={classNames('card', className)}>
      {(title || actions) && (
        <header className="card__header">
          {title && <h2 className="card__title">{title}</h2>}
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}
