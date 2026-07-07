import { useState } from 'react'
import Logo from './Logo'
import {
  UserIcon,
  SearchIcon,
  HeartIcon,
  CartIcon,
  MenuIcon,
  CloseIcon,
} from './Icons'
import './Header.css'

const NAV_LINKS = ['Home', 'Shop', 'About', 'Contact']

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header__inner container">
        <a href="#" className="header__brand">
          <Logo />
          <span>Furniro</span>
        </a>

        <nav className={`header__nav ${menuOpen ? 'is-open' : ''}`}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__icons">
          <button type="button" aria-label="Account">
            <UserIcon />
          </button>
          <button type="button" aria-label="Search">
            <SearchIcon />
          </button>
          <button type="button" aria-label="Wishlist">
            <HeartIcon />
          </button>
          <button type="button" aria-label="Cart">
            <CartIcon />
          </button>
        </div>

        <button
          type="button"
          className="header__toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}

export default Header
