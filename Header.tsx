import { useEffect, useState } from 'react'

const navItems = [
  { href: '#home', label: '首页' },
  { href: '#about', label: '关于我' },
  { href: '#projects', label: '项目展示' },
  { href: '#contact', label: '联系方式' },
] as const

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-[1126px] items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#home"
          className="text-lg font-semibold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
            个人作品集
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="主导航">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-white/90 transition-colors hover:bg-white/10 md:hidden"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">菜单</span>
          <div className="flex h-5 w-5 flex-col justify-between">
            <span className="block h-0.5 w-full bg-white/90" />
            <span className="block h-0.5 w-full bg-white/90" />
            <span className="block h-0.5 w-full bg-white/90" />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="mx-auto max-w-[1126px] px-4 pb-4 sm:px-6">
            <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
              <nav className="flex flex-col gap-2" aria-label="移动端主导航">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

