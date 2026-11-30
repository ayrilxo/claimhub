import { LayoutDashboard, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router'

const nav = [{ to: '/', label: 'Dashboard', icon: LayoutDashboard }]

export default function AppLayout() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="min-h-dvh lg:pl-60">
      {open && <div className="fixed inset-0 z-30 bg-navy-950/50 lg:hidden" onClick={close} aria-hidden="true" />}

      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-navy-900 transition-transform lg:visible lg:translate-x-0 ${open ? 'visible translate-x-0' : 'invisible -translate-x-full'}`}
      >
        <div className="flex h-14 items-center justify-between px-4">
          <span className="flex items-center gap-2 font-semibold text-white">
            <img src="/favicon.svg" alt="" className="size-7" />
            Claim Hub
          </span>
          <button type="button" onClick={close} aria-label="Close menu" className="rounded-md p-1.5 text-navy-200 hover:bg-navy-800 hover:text-white lg:hidden">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-3">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={close}
              className={({ isActive }) =>
                `flex h-9 items-center gap-3 rounded-md px-3 transition-colors ${isActive ? 'bg-navy-700 text-white' : 'text-navy-200 hover:bg-navy-800 hover:text-white'}`
              }
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-gray-200 bg-white px-4 lg:px-6">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="-ml-1.5 rounded-md p-1.5 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <span className="font-semibold text-navy-900 lg:hidden">Claim Hub</span>
      </header>

      <main className="mx-auto max-w-7xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  )
}
