const Button = ({ onClick, children, variant = 'primary', type = 'button', className = '' }) => {
  const baseStyle = {
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    fontWeight: '500',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontSize: '0.875rem',
  }
  const variants = {
    primary: { backgroundColor: '#49a581', color: 'white' },
    secondary: { backgroundColor: '#e5e7eb', color: '#1f2937' },
    danger: { backgroundColor: '#dc2626', color: 'white' },
  }
  const style = { ...baseStyle, ...variants[variant] }
  return <button type={type} onClick={onClick} style={style} className={className}>{children}</button>
}
export default Button