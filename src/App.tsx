import { HashRouter, Routes, Route } from './lib/router'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Services from './pages/Services'
import Infra from './pages/Infra'
import About from './pages/About'
import Cases from './pages/Cases'

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-brand-bg text-white/90 flex flex-col">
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
    </HashRouter>
  )
}
