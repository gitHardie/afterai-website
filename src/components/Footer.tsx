import { Link } from '../lib/router'
import BrandMark from './BrandMark'

const footerLinks = {
  product: [
    { label: '产品矩阵', to: '/products' },
    { label: 'AI通道', to: '/infra' },
    { label: '百宝箱', href: 'https://tools.afterai.tech' },
  ],
  company: [
    { label: '关于我们', to: '/about' },
    { label: '客户案例', to: '/cases' },
    { label: '落地服务', to: '/services' },
  ],
  community: [
    { label: '续章社区', href: '#' },
    { label: '技术博客', href: '#' },
    { label: '联系我们', to: '/about' },
  ],
}

type FooterItem = { label: string; to?: string; href?: string }

function FooterLink({ item, children }: { item: FooterItem; children: React.ReactNode }) {
  if (item.to) {
    return <Link to={item.to} className="text-brand-muted text-sm hover:text-white transition-colors">{children}</Link>
  }
  return <a href={item.href} className="text-brand-muted text-sm hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top */}
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          {/* Brand */}
          <div className="lg:w-1/3">
            <div className="flex items-center gap-2.5 mb-4">
              <BrandMark className="h-7 w-auto" />
              <span className="text-lg font-bold tracking-tight">
                <span className="text-white">After</span>
                <span className="text-brand-amber">AI</span>
              </span>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
              AI. 然后呢？<br />
              After AI, the real work begins.
            </p>
          </div>

          {/* Links */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-white text-sm font-semibold mb-4">产品</h4>
              <ul className="space-y-2.5">
                {footerLinks.product.map((item) => (
                  <li key={item.label}><FooterLink item={item}>{item.label}</FooterLink></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-4">公司</h4>
              <ul className="space-y-2.5">
                {footerLinks.company.map((item) => (
                  <li key={item.label}><FooterLink item={item}>{item.label}</FooterLink></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-4">社区</h4>
              <ul className="space-y-2.5">
                {footerLinks.community.map((item) => (
                  <li key={item.label}><FooterLink item={item}>{item.label}</FooterLink></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <p>&copy; 2026 AfterAI &middot; 下一程科技</p>
          <p>contact@afterai.tech</p>
        </div>
      </div>
    </footer>
  )
}
