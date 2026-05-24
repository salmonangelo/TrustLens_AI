import { Link } from 'react-router-dom'

const variants = {
  primary: 'cyber-btn',
  secondary: 'cyber-btn-secondary',
}

export function CyberButton({
  children,
  variant = 'primary',
  className = '',
  to,
  ...props
}) {
  const classes = `${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
