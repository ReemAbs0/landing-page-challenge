const defaultProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function UserIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

export function SearchIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

export function HeartIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M20.8 8.6c0 4.6-8.8 10-8.8 10s-8.8-5.4-8.8-10a4.8 4.8 0 0 1 8.8-2.7A4.8 4.8 0 0 1 20.8 8.6Z" />
    </svg>
  )
}

export function CartIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="9" cy="21" r="1.2" />
      <circle cx="18" cy="21" r="1.2" />
      <path d="M2.5 3h2l2.6 12.6a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.6L21 7H6" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ChevronRightIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

export function ShareIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M9 12H3" />
      <path d="m9 12-4-4" />
      <path d="m9 12-4 4" />
      <path d="M9 5h8a4 4 0 0 1 4 4v1" />
    </svg>
  )
}

export function CompareIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M7 3v14" />
      <path d="m3 13 4 4 4-4" />
      <path d="M17 21V7" />
      <path d="m21 11-4-4-4 4" />
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </svg>
  )
}
