import ScrollReveal from '../components/ScrollReveal'
import { Bot, Sparkles, Layers, Workflow, ArrowRight } from 'lucide-react'

const products = [
  {
    name: 'Work Buddy',
    tag: '智能办公助手',
    desc: '基于大语言模型的智能办公助手，覆盖文档处理、会议纪要、日程管理等场景，让团队协作更高效',
    icon: Bot,
    color: 'amber',
  },
  {
    name: 'Ark Work',
    tag: '企业级 AI 工作台',
    desc: '基于火山引擎打造的企业级 AI 工作台，支持私有化部署，满足数据安全与合规要求',
    icon: Layers,
    color: 'blue',
  },
  {
    name: 'Coze 扣子',
    tag: 'AI Agent 构建平台',
    desc: '零代码构建个性化 AI Agent，快速搭建客服机器人、数据分析助手、内容创作工具等应用',
    icon: Sparkles,
    color: 'amber',
  },
  {
    name: 'Accio Work',
    tag: '智能工作流',
    desc: '连接各类业务系统与 AI 能力，实现端到端的智能工作流自动化，释放团队生产力',
    icon: Workflow,
    color: 'blue',
  },
]

const partners = ['Microsoft', 'AWS', '百度智能云', '腾讯云', 'GotoAI']

export default function Products() {
  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-brand-amber" />
              <span className="text-xs text-brand-muted font-medium">Product Matrix</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-white">AI </span>
              <span className="text-gradient-amber">产品矩阵</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg text-brand-muted leading-relaxed">
              精选主流 AI 产品与服务，根据企业实际业务场景，定制最优的 AI 解决方案
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {products.map((product, i) => (
              <ScrollReveal key={product.name} delay={i * 100}>
                <div className="group card-glass card-glass-hover rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="flex items-start gap-5">
                    <div className={`shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
                      product.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                    }`}>
                      <product.icon className={`w-7 h-7 ${
                        product.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-white">{product.name}</h3>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                          product.color === 'amber'
                            ? 'bg-brand-amber/10 text-brand-amber'
                            : 'bg-brand-blue/10 text-brand-blue'
                        }`}>
                          {product.tag}
                        </span>
                      </div>
                      <p className="text-brand-muted text-sm leading-relaxed">{product.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Partners */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">技术生态与合作</h2>
              <p className="text-brand-muted max-w-lg mx-auto text-sm">
                携手全球领先的技术伙伴，为客户提供最优质的 AI 产品与服务
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {partners.map((p) => (
                <div
                  key={p}
                  className="px-6 py-3 rounded-lg bg-white/[0.02] border border-white/[0.04] text-brand-muted/50 text-sm font-medium hover:text-brand-muted hover:border-white/[0.08] transition-all duration-300"
                >
                  {p}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Approach */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">我们的方法</h2>
            <p className="text-brand-muted leading-relaxed mb-8">
              不做简单的产品搬运工。我们深入理解客户业务痛点，结合对各 AI 产品能力边界的认知，
              为每个场景匹配最合适的产品组合，并提供从选型、部署到优化的全程服务。
            </p>
            <a
              href="#/"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue hover:text-brand-blue/80 transition-colors"
            >
              查看落地服务 <ArrowRight className="w-4 h-4" />
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
