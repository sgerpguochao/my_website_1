import { navItems } from '../../data/navigation'
import { profile } from '../../data/profile'
import ThemeToggle from '../Hero/ThemeToggle'

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur-md dark:border-slate-800/70 dark:bg-slate-950/70">
      <nav
        aria-label="主导航"
        className="flex h-[var(--nav-height)] items-center justify-between gap-2 px-3 sm:px-6"
      >
        <span className="text-sm font-semibold whitespace-nowrap text-slate-900 sm:text-base dark:text-slate-100">
          {profile.name}
        </span>
        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="flex items-center gap-3 sm:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium whitespace-nowrap text-slate-700 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 sm:text-base dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
