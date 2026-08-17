import { Link } from '../lib/router'
import { useTheme } from '../lib/theme'
import ScrollReveal from '../components/ScrollReveal'
import { Zap, Cpu, Network, ArrowRight, Shield, Building2, Users, Globe, CheckCircle2, Sparkles, TrendingUp, Search, PenTool, Code2, Rocket, RefreshCw, ShoppingBag, Gamepad2, MessageCircle, Factory } from 'lucide-react'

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

const advantages = [
  {
    icon: Shield,
    title: '20年甲方IT经验',
    desc: '深谙企业决策逻辑与业务痛点，不做技术自嗨，只解决真实问题',
    color: 'amber' as const,
  },
  {
    icon: TrendingUp,
    title: '全链路服务',
    desc: '从诊断到部署到持续优化，不是交付一个工具，而是陪伴一段旅程',
    color: 'blue' as const,
  },
  {
    icon: Globe,
    title: '全球模型接入',
    desc: '不绑定单一厂商，根据场景智能匹配最优模型，永远选择最合适的',
    color: 'amber' as const,
  },
  {
    icon: Sparkles,
    title: '成本可控',
    desc: '智能路由 + 预算管理 + 用量监控，让每一分 AI 投入都清晰可追溯',
    color: 'blue' as const,
  },
]

const serviceSteps = [
  { num: '01', icon: Search, title: '业务诊断', desc: '深入了解业务场景' },
  { num: '02', icon: PenTool, title: '方案设计', desc: '定制技术方案选型' },
  { num: '03', icon: Code2, title: 'Agent开发', desc: '定制开发与集成' },
  { num: '04', icon: Rocket, title: '部署上线', desc: '测试验证与上线' },
  { num: '05', icon: RefreshCw, title: '持续优化', desc: '监控迭代与优化' },
]

const industries = [
  { icon: ShoppingBag, name: '电商', desc: '智能客服、商品推荐、内容生成、供应链优化', color: 'amber' as const },
  { icon: Gamepad2, name: '游戏', desc: 'NPC对话、剧情生成、玩家分析、内容审核', color: 'blue' as const },
  { icon: MessageCircle, name: '社交', desc: '推荐算法、内容理解、智能匹配、安全合规', color: 'amber' as const },
  { icon: Factory, name: '制造业', desc: 'AI质检、预测维护、工艺优化、知识管理', color: 'blue' as const },
]

const stats = [
  { icon: Shield, value: '20+', label: '年甲方 IT 经验' },
  { icon: Building2, value: '100+', label: '企业数字化转型' },
  { icon: Users, value: '4大', label: '行业深度覆盖' },
]

export default function Home() {
  const { theme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-amber/[0.04] dark:bg-brand-amber/[0.04] blur-[120px] pointer-events-none" style={!isDark ? { background: 'radial-gradient(circle, rgba(255,122,41,0.05) 0%, transparent 70%)' } : {}} />

        {/* Floating brand marks */}
        <div className="absolute top-32 left-[15%] w-2 h-2 rounded-full bg-brand-amber/30 animate-pulse pointer-events-none" />
        <div className="absolute top-48 right-[20%] w-1.5 h-1.5 rounded-full bg-brand-blue/30 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-[25%] w-1 h-1 rounded-full bg-brand-amber/20 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-8 ${
              isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-gray-200 bg-gray-50'
            }`}>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-amber animate-pulse" />
              <span className="text-xs text-brand-muted font-medium">从 AI 能力到业务价值的桥梁</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              <span className="text-heading">AI.</span>{' '}
              <span className="text-gradient-amber">然后呢？</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-body leading-relaxed mb-10">
              当 AI 浪潮席卷而来，企业真正需要的不是更多模型，<br className="hidden md:block" />
              而是让 AI 在业务中<strong className="text-heading">真正落地</strong>。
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
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isDark
                    ? 'border border-white/[0.08] text-white/80 hover:text-white hover:border-white/[0.15] hover:bg-white/[0.03]'
                    : 'border border-gray-200 text-slate-600 hover:text-slate-900 hover:border-gray-300 hover:bg-gray-50'
                }`}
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
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 cursor-default ${
                    isDark
                      ? 'bg-white/[0.02] border border-white/[0.04] text-brand-muted/50 hover:text-brand-muted hover:border-white/[0.08]'
                      : 'bg-gray-50 border border-gray-100 text-slate-400 hover:text-slate-600 hover:border-gray-200'
                  }`}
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
              <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">三大核心业务</h2>
              <p className="text-body max-w-lg mx-auto">从产品选型到方案落地，从通道建设到持续运营，全链路赋能企业 AI 转型</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {businessCards.map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 120}>
                <Link
                  to={card.to}
                  className={`group block card-glass card-glass-hover rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 card-glow-hover ${
                    card.color === 'blue' ? 'card-glow-blue' : ''
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                    card.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                  }`}>
                    <card.icon className={`w-6 h-6 ${
                      card.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'
                    }`} />
                  </div>
                  <h3 className="text-xl font-bold text-heading mb-3 group-hover:text-brand-amber transition-colors">{card.title}</h3>
                  <p className="text-body text-sm leading-relaxed mb-6">{card.desc}</p>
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

      {/* Why Choose Us */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">为什么选择 <span className="text-gradient-amber">AfterAI</span></h2>
              <p className="text-body max-w-lg mx-auto">不只是技术供应商，更是懂业务的长期伙伴</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, i) => (
              <ScrollReveal key={adv.title} delay={i * 100}>
                <div className={`card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 card-glow-hover ${
                  adv.color === 'blue' ? 'card-glow-blue' : ''
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                    adv.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                  }`}>
                    <adv.icon className={`w-6 h-6 ${
                      adv.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'
                    }`} />
                  </div>
                  <h3 className="text-white font-bold mb-2 text-heading">{adv.title}</h3>
                  <p className="text-body text-xs leading-relaxed">{adv.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Service Process Preview */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">服务流程</h2>
              <p className="text-body max-w-lg mx-auto">五步走，让 AI 落地有章可循</p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className={`hidden md:block absolute top-12 left-[calc(10%)] right-[calc(10%)] h-px ${
              isDark ? 'bg-gradient-to-r from-transparent via-white/[0.06] to-transparent' : 'bg-gradient-to-r from-transparent via-gray-200 to-transparent'
            }`} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {serviceSteps.map((step, i) => (
                <ScrollReveal key={step.num} delay={i * 100}>
                  <Link to="/services" className="block relative text-center group">
                    <div className={`relative z-10 w-24 h-24 mx-auto mb-5 rounded-2xl card-glass flex flex-col items-center justify-center transition-all duration-300 group-hover:border-brand-amber/20 ${
                      isDark ? '' : 'group-hover:shadow-md'
                    }`}>
                      <step.icon className="w-6 h-6 text-brand-blue mb-1" />
                      <span className="text-xs font-bold text-brand-amber">{step.num}</span>
                    </div>
                    <h3 className="text-heading font-semibold mb-2">{step.title}</h3>
                    <p className="text-body text-xs leading-relaxed">{step.desc}</p>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Industry Coverage */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">行业覆盖</h2>
              <p className="text-body max-w-lg mx-auto">深耕四大行业，积累丰富落地经验</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.name} delay={i * 100}>
                <div className={`card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 card-glow-hover ${
                  ind.color === 'blue' ? 'card-glow-blue' : ''
                }`}>
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-4">
                    <ind.icon className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h3 className="text-heading font-bold text-lg mb-2">{ind.name}</h3>
                  <p className="text-body text-xs leading-relaxed">{ind.desc}</p>
                </div>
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
              <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">值得信赖的伙伴</h2>
              <p className="text-body max-w-lg mx-auto">深厚的行业经验，扎实的技术积累</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="text-center card-glass rounded-2xl p-8">
                  <s.icon className="w-8 h-8 text-brand-blue mx-auto mb-4" />
                  <div className="text-4xl font-extrabold text-heading mb-2">{s.value}</div>
                  <div className="text-sm text-brand-muted">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* FDE Academy Banner */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand-cyan/20 bg-gradient-to-br from-brand-cyan/5 via-transparent to-brand-amber/5 p-10 md:p-14">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 text-brand-cyan text-xs font-medium mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                    NEW
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">
                    FDE学院 — IT人AI转型第一站
                  </h2>
                  <p className="text-brand-muted leading-relaxed mb-4 max-w-xl">
                    Forward Deployment Engineer（前沿部署工程师）是 enterprise AI 落地的核心角色。
                    这里提供 FDE 技术转型路线、CIO→CAIO 进阶路径、薪酬数据、学习地图和行业案例。
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs text-brand-muted">
                    {['FDE是什么', 'IT转型路径', '薪酬报告', '经典案例', '学习路线', '技术栈'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.06]">{tag}</span>
                    ))}
                  </div>
                </div>
                <a
                  href="https://fde.afterai.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-cyan text-white font-semibold hover:opacity-90 transition-all hover:shadow-lg hover:shadow-brand-cyan/20"
                >
                  进入FDE学院
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 hero-glow pointer-events-none opacity-60" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">
              准备好开启<span className="text-gradient-amber">下一程</span>了吗？
            </h2>
            <p className="text-body mb-10 max-w-lg mx-auto">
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
