import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'about' },
  { to: '/projects', label: 'projects' },
  { to: '/research', label: 'research' },
  { to: '/contact', label: 'contact' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-page/90 backdrop-blur-sm border-b border-border">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-sm font-semibold tracking-wide text-navy hover:text-accent transition-colors duration-200">
          <img src="/favicon.svg" alt="" className="w-6 h-6 rounded" />
          emerald zhang
        </NavLink>
        <ul className="flex items-center gap-7">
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
      </nav>
    </header>
  )
}
