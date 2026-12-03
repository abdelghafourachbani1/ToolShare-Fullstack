import { Link } from 'react-router-dom'
import { classNames } from '../../utils/classNames'

const getClassName = (variant, size, className) =>
  classNames('button', `button--${variant}`, size === 'small' && 'button--small', className)

export function Button({
  variant = 'primary',
  size = 'medium',
  type = 'button',
  isLoading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={getClassName(variant, size, className)}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading && <span className="spinner spinner--inline" aria-hidden="true" />}
      {children}
    </button>
  )
}

export function ButtonLink({ variant = 'primary', size = 'medium', className, ...props }) {
  return <Link className={getClassName(variant, size, className)} {...props} />
}
