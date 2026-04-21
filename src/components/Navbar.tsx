import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'about' },
  { to: '/projects', label: 'projects' },
  { to: '/research', label: 'research' },
  { to: '/contact', label: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close menu on route change
  useEffect(() => { setOpen(false) }, [location])

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-page/90 backdrop-blur-sm border-b border-border">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-wide text-navy hover:text-accent transition-colors duration-200"
        >
          <img src="/favicon.svg" alt="" className="w-6 h-6 rounded" />
          emerald zhang
        </NavLink>

        {/* Desktop links */}
        <ul className="hidden sm:flex items-center gap-7">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-sm lowercase tracking-wide transition-colors duration-200 pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-accent border-accent'
                      : 'text-muted border-transparent hover:text-navy hover:border-navy'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden text-navy p-1"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="sm:hidden bg-page/95 backdrop-blur-sm border-t border-border px-6 py-6 flex flex-col gap-5">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-lg lowercase tracking-wide transition-colors duration-200 pb-1 border-b-2 w-fit ${
                  isActive
                    ? 'text-accent border-accent'
                    : 'text-muted border-transparent'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
