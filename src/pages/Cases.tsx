import ScrollReveal from '../components/ScrollReveal'
import { ArrowRight, ShoppingBag, Gamepad2, MessageCircle, Factory } from 'lucide-react'

const cases = [
  {
    icon: ShoppingBag,
    tag: '电商',
    title: '智能客服系统',
    desc: '为某头部电商平台打造 AI 智能客服系统，结合大模型与知识库，实现 85% 的问题自动解答，人工客服效率提升 3 倍',
    metrics: ['自动解答率 85%', '响应时间 <2s', '满意度 96%'],
    color: 'amber' as const,
  },
  {
    icon: Gamepad2,
    tag: '游戏',
    title: 'AI 内容生成平台',
    desc: '为游戏公司提供 AI 驱动的内容生成方案，包括 NPC 对话、任务描述、道具文本等，内容产出效率提升 10 倍',
    metrics: ['产出效率 10x', '覆盖 5 种语言', '日均生成 10K+'],
    color: 'blue' as const,
  },
  {
    icon: MessageCircle,
    tag: '社交',
    title: '推荐算法优化',
    desc: '基于大模型深度理解用户行为与内容语义，重构推荐系统核心算法，用户停留时长提升 40%',
    metrics: ['停留时长 +40%', 'DAU +25%', '转化率 +35%'],
    color: 'amber' as const,
  },
  {
    icon: Factory,
    tag: '制造业',
    title: 'AI 质检系统',
    desc: '为制造企业部署 AI 视觉质检系统，结合大模型进行缺陷分析与工艺优化建议，质检准确率达 99.5%',
    metrics: ['准确率 99.5%', '检测速度 5x', '漏检率 <0.1%'],
    color: 'blue' as const,
  },
]

export default function Cases() {
  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-white">客户</span>
              <span className="text-gradient-amber">案例</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="max-w-2xl mx-auto text-lg text-brand-muted leading-relaxed">
              真实的项目，可量化的成果。看看我们如何帮助不同行业的企业实现 AI 落地
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {cases.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 120}>
                <div className="group card-glass card-glass-hover rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                  <div className="flex items-start gap-4 mb-5">
                    <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      c.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                    }`}>
                      <c.icon className={`w-6 h-6 ${c.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'}`} />
                    </div>
                    <div>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium mb-2 inline-block ${
                        c.color === 'amber'
                          ? 'bg-brand-amber/10 text-brand-amber'
                          : 'bg-brand-blue/10 text-brand-blue'
                      }`}>
                        {c.tag}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-brand-amber transition-colors">{c.title}</h3>
                    </div>
                  </div>

                  <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-1">{c.desc}</p>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {c.metrics.map((m) => (
                      <span
                        key={m}
                        className="text-xs px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-brand-muted/70 font-medium"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue group-hover:translate-x-1 transition-transform duration-200">
                    查看详情 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* More Coming */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="card-glass rounded-2xl p-10">
              <p className="text-brand-muted text-sm">
                更多案例持续更新中，敬请期待...
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
