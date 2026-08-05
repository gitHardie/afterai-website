import { Link } from '../lib/router'
import ScrollReveal from '../components/ScrollReveal'
import { Zap, Cpu, Network, ArrowRight, Shield, Building2, Users } from 'lucide-react'

const partners = ['Microsoft', 'AWS', '百度智能云', '腾讯云', 'GotoAI']

const businessCards = [
  {
    icon: Cpu,
    title: '产品矩阵',
    desc: '整合主流 AI 产品，为企业提供一站式智能办公、Agent 构建与工作流解决方案',
    to: '/products',
    color: 'amber' as const,
  },
  {
    icon: Zap,
    title: '落地服务',
    desc: '从业务诊断到 Agent 开发部署，提供全链路 AI 落地服务，让技术真正产生业务价值',
    to: '/services',
    color: 'blue' as const,
  },
  {
    icon: Network,
    title: 'AI通道',
    desc: '全球大模型 Token 代理服务，智能路由、实时监控，让 AI 调用更稳定更高效',
    to: '/infra',
    color: 'amber' as const,
  },
]

const stats = [
  { icon: Shield, value: '20+', label: '年甲方 IT 经验' },
  { icon: Building2, value: '100+', label: '企业数字化转型' },
  { icon: Users, value: '4大', label: '行业深度覆盖' },
]

export default function Home() {
  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
        {/* Glow */}
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-amber/[0.04] blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-amber animate-pulse" />
              <span className="text-xs text-brand-muted font-medium">从 AI 能力到业务价值的桥梁</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              <span className="text-white">AI.</span>{' '}
              <span className="text-gradient-amber">然后呢？</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-brand-muted leading-relaxed mb-10">
              当 AI 浪潮席卷而来，企业真正需要的不是更多模型，<br className="hidden md:block" />
              而是让 AI 在业务中<strong className="text-white/80">真正落地</strong>。
              <br className="hidden md:block" />
              AfterAI — 帮你走完最后一公里。
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-200 hover:shadow-lg hover:shadow-brand-amber/20 hover:-translate-y-0.5"
              >
                了解方案
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold border border-white/[0.08] text-white/80 hover:text-white hover:border-white/[0.15] hover:bg-white/[0.03] transition-all duration-200"
              >
                联系我们
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <p className="text-center text-xs text-brand-muted/60 uppercase tracking-widest mb-10 font-medium">合作伙伴与技术生态</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
              {partners.map((p) => (
                <div
                  key={p}
                  className="px-5 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] text-brand-muted/50 text-sm font-medium tracking-wide hover:text-brand-muted hover:border-white/[0.08] transition-all duration-300 cursor-default"
                >
                  {p}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Business Cards */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">三大核心业务</h2>
              <p className="text-brand-muted max-w-lg mx-auto">从产品选型到方案落地，从通道建设到持续运营，全链路赋能企业 AI 转型</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {businessCards.map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 120}>
                <Link
                  to={card.to}
                  className="group block card-glass card-glass-hover rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                    card.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                  }`}>
                    <card.icon className={`w-6 h-6 ${
                      card.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'
                    }`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-amber transition-colors">{card.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-6">{card.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue group-hover:translate-x-1 transition-transform duration-200">
                    了解更多 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Stats */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">值得信赖的伙伴</h2>
              <p className="text-brand-muted max-w-lg mx-auto">深厚的行业经验，扎实的技术积累</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="text-center card-glass rounded-2xl p-8">
                  <s.icon className="w-8 h-8 text-brand-blue mx-auto mb-4" />
                  <div className="text-4xl font-extrabold text-white mb-2">{s.value}</div>
                  <div className="text-sm text-brand-muted">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 hero-glow pointer-events-none opacity-60" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              准备好开启<span className="text-gradient-amber">下一程</span>了吗？
            </h2>
            <p className="text-brand-muted mb-10 max-w-lg mx-auto">
              无论您处于 AI 转型的哪个阶段，AfterAI 都能为您提供专业的方案与支持
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-200 hover:shadow-lg hover:shadow-brand-amber/20 hover:-translate-y-0.5"
            >
              联系我们 <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
