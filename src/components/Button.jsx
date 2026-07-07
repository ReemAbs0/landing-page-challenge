import './Button.css'

function Button({ children, variant = 'solid', as = 'button', className = '', ...rest }) {
  const Tag = as
  return (
    <Tag className={`btn btn--${variant} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}

export default Button
