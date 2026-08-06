import { HashRouter, Routes, Route } from './lib/router'
import { ThemeProvider, useTheme } from './lib/theme'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Services from './pages/Services'
import Infra from './pages/Infra'
import About from './pages/About'
import Cases from './pages/Cases'

function AppContent() {
  const { theme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-brand-bg text-white/90' : 'bg-white text-slate-800'}`}>
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/infra" element={<Infra />} />
          <Route path="/about" element={<About />} />
          <Route path="/cases" element={<Cases />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </ThemeProvider>
  )
}
