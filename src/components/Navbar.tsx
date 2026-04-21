import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'about' },
  { to: '/projects', label: 'projects' },
  { to: '/research', label: 'research' },
  { to: '/contact', label: 'contact' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAFA]/90 backdrop-blur-sm border-b border-[#E5E7EB]">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <NavLink to="/" className="text-sm font-semibold tracking-wide text-[#111] hover:text-accent transition-colors duration-200">
          emerald zhang
        </NavLink>
        <ul className="flex items-center gap-7">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-sm lowercase tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-accent font-medium' : 'text-[#666] hover:text-[#111]'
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
