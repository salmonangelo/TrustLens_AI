export default function PageContainer({ children, className = '', size = 'default' }) {
  const sizes = {
    sm: 'max-w-3xl',
    default: 'max-w-4xl',
    lg: 'max-w-5xl',
    xl: 'max-w-7xl',
  }

  return (
    <div className={`mx-auto px-4 py-8 sm:px-6 ${sizes[size]} ${className}`}>
      {children}
    </div>
  )
}
