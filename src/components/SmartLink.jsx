import { Link } from 'react-router-dom'

// Internal paths use the router; tel:, mailto: and external links use <a>.
export default function SmartLink({ href, children, ...rest }) {
  if (!href) return <span {...rest}>{children}</span>
  if (href.startsWith('/')) {
    return <Link to={href} {...rest}>{children}</Link>
  }
  const external = href.startsWith('http')
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}
