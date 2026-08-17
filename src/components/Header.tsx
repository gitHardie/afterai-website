import { useState, useEffect } from 'react'
import { Link, useLocation } from '../lib/router'
import { useTheme } from '../lib/theme'
import BrandMark from './BrandMark'
import { Sun, Moon } from 'lucide-react'

const navLinks = [
  { to: '/products', label: '产品矩阵' },
  { to: '/services', label: '落地服务' },
  { to: '/infra', label: 'AI通道' },
  { to: '/about', label: '关于我们' },
  { to: '/cases', label: '客户案例' },
]

export default function Header() {
  const location = useLocation()
  const { theme, resolvedTheme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const ThemeIcon = resolvedTheme === 'dark' ? Sun : Moon

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-bg/80 dark:bg-brand-bg/80 backdrop-blur-xl shadow-lg shadow-black/10 border-b border-white/[0.04] dark:border-white/[0.04]'
          : 'bg-transparent'
      }`}
      style={scrolled && resolvedTheme === 'light' ? {
        backgroundColor: 'rgba(255,255,255,0.85)',
        borderColor: 'rgba(0,0,0,0.06)',
        boxShadow: '0 1px 8px rgba(0,0,0,0.04)'
      } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <BrandMark className="h-7 w-auto transition-transform duration-300 group-hover:scale-105" />
          <span className="text-lg font-bold tracking-tight">
            <span className="text-heading">After</span>
            <span className="text-brand-amber">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === link.to
                  ? 'text-brand-amber bg-brand-amber/10'
                  : 'text-brand-muted hover:text-heading hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a href="https://fde.afterai.tech" target="_blank" rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg text-sm font-medium text-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-200">
            FDE学院 ↗
          </a>
        </nav>

        {/* Desktop CTA area */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-brand-muted hover:text-heading transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
            aria-label="Toggle theme"
            title={resolvedTheme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
          >
            <ThemeIcon className="w-4.5 h-4.5" />
          </button>

          <Link
            to="/about"
            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-200 hover:shadow-lg hover:shadow-brand-amber/20"
          >
            联系我们
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-brand-muted hover:text-heading transition-colors"
            aria-label="Toggle theme"
          >
            <ThemeIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg text-brand-muted hover:text-heading transition-colors"
            aria-label="Menu"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-brand-bg/95 dark:bg-brand-bg/95 backdrop-blur-xl border-t border-white/[0.04]">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1" style={resolvedTheme === 'light' ? {
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderColor: 'rgba(0,0,0,0.06)'
          } : {}}>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-brand-amber bg-brand-amber/10'
                    : 'text-brand-muted hover:text-heading hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="https://fde.afterai.tech" target="_blank" rel="noopener noreferrer"
              className="px-4 py-3 rounded-lg text-sm font-medium text-brand-cyan text-center hover:bg-brand-cyan/10 transition-colors">
              FDE学院 ↗
            </a>
            <Link
              to="/about"
              className="mt-2 px-4 py-3 rounded-lg text-sm font-semibold bg-brand-amber text-white text-center hover:bg-brand-amberLight transition-colors"
            >
              联系我们
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
