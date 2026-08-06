import { useTheme } from '../lib/theme'
import ScrollReveal from '../components/ScrollReveal'
import { ShoppingBag, Gamepad2, MessageCircle, Factory, TrendingUp, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react'

const cases = [
  {
    icon: ShoppingBag,
    tag: '电商',
    title: '智能客服系统',
    color: 'amber' as const,
    background: '某头部电商平台，日均咨询量超过 5 万次，原有客服团队 50 人仍难以应对大促期间 3 倍的咨询峰值',
    challenge: '客服响应慢导致客户满意度下降，人工成本持续攀升，且夜间和节假日服务能力严重不足',
    solution: '基于大模型 + 知识库构建智能客服系统，覆盖 85% 常见问题，复杂问题自动分级转人工，并打通工单系统实现闭环',
    metrics: [
      { label: '自动解答率', value: '85%' },
      { label: '响应时间', value: '<2s' },
      { label: '客户满意度', value: '96%' },
      { label: '人力成本节省', value: '60%' },
    ],
  },
  {
    icon: Gamepad2,
    tag: '游戏',
    title: 'AI 内容生成平台',
    color: 'blue' as const,
    background: '某中型游戏公司，同时运营 3 款手游，内容更新频率高，文案团队长期超负荷运转',
    challenge: 'NPC 对话、任务描述、道具文本等内容需求量巨大，人工创作效率低，且多语言本地化成本高昂',
    solution: '搭建 AI 内容生成平台，结合游戏世界观知识库进行风格化生成，支持一键多语言翻译，人工只做最终审核',
    metrics: [
      { label: '产出效率', value: '10x' },
      { label: '覆盖语言', value: '5种' },
      { label: '日均生成量', value: '10K+' },
      { label: '内容审核通过率', value: '92%' },
    ],
  },
  {
    icon: MessageCircle,
    tag: '社交',
    title: '推荐算法优化',
    color: 'amber' as const,
    background: '某社交 App 拥有千万级日活用户，传统协同过滤推荐算法效果逐渐触顶',
    challenge: '用户停留时长增长停滞，内容分发效率低，优质创作者曝光不足，新用户留存率低于行业均值',
    solution: '引入大模型深度理解用户行为与内容语义，重构推荐系统核心算法，结合实时特征与长期画像实现精准推荐',
    metrics: [
      { label: '停留时长', value: '+40%' },
      { label: 'DAU增长', value: '+25%' },
      { label: '转化率提升', value: '+35%' },
      { label: '创作者曝光', value: '+60%' },
    ],
  },
  {
    icon: Factory,
    tag: '制造业',
    title: 'AI 质检系统',
    color: 'blue' as const,
    background: '某大型制造企业，产品涉及精密零部件，传统人工质检效率低且漏检率高',
    challenge: '人工质检速度慢（每分钟仅检 3 件），漏检率约 2%，质检数据无法追溯，难以满足客户对品质的严格要求',
    solution: '部署 AI 视觉质检系统，结合大模型进行缺陷分析与工艺优化建议，打通 MES 系统实现质量数据全链路追溯',
    metrics: [
      { label: '检测准确率', value: '99.5%' },
      { label: '检测速度提升', value: '5x' },
      { label: '漏检率', value: '<0.1%' },
      { label: '年节省成本', value: '200万+' },
    ],
  },
]

export default function Cases() {
  const { theme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-heading">客户</span>
              <span className="text-gradient-amber">案例</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="max-w-2xl mx-auto text-lg text-body leading-relaxed">
              真实的项目，可量化的成果。看看我们如何帮助不同行业的企业实现 AI 落地
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Cases */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {cases.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 100}>
              <div className={`card-glass card-glass-hover rounded-2xl p-8 md:p-10 transition-all duration-300 card-glow-hover ${
                c.color === 'blue' ? 'card-glow-blue' : ''
              }`}>
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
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
                    <h3 className="text-xl font-bold text-heading">{c.title}</h3>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Background + Challenge */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-white/30' : 'bg-slate-400'}`} />
                        <span className="text-xs font-semibold text-heading uppercase tracking-wider">客户背景</span>
                      </div>
                      <p className="text-body text-sm leading-relaxed">{c.background}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-brand-amber" />
                        <span className="text-xs font-semibold text-heading uppercase tracking-wider">面临挑战</span>
                      </div>
                      <p className="text-body text-sm leading-relaxed">{c.challenge}</p>
                    </div>
                  </div>

                  {/* Solution */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-3.5 h-3.5 text-brand-blue" />
                      <span className="text-xs font-semibold text-heading uppercase tracking-wider">我们的方案</span>
                    </div>
                    <p className="text-body text-sm leading-relaxed">{c.solution}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className={`pt-5 border-t ${isDark ? 'border-white/[0.04]' : 'border-gray-100'}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-brand-blue" />
                    <span className="text-xs font-semibold text-heading uppercase tracking-wider">带来的价值</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {c.metrics.map((m) => (
                      <div key={m.label} className={`p-3 rounded-lg text-center ${isDark ? 'bg-white/[0.02]' : 'bg-gray-50'}`}>
                        <div className="text-lg font-bold text-brand-amber mb-0.5">{m.value}</div>
                        <div className="text-[11px] text-body">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* More Coming */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="card-glass rounded-2xl p-10">
              <p className="text-body text-sm">
                更多案例持续更新中，敬请期待...
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
