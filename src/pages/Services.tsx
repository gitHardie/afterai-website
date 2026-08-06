import { useState } from 'react'
import { Link } from '../lib/router'
import { useTheme } from '../lib/theme'
import ScrollReveal from '../components/ScrollReveal'
import { Search, PenTool, Code2, Rocket, RefreshCw, ArrowRight, ShoppingBag, Gamepad2, MessageCircle, Factory, ChevronDown, Shield, Clock, Headphones, Lock, BarChart3, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    num: '01', icon: Search, title: '业务诊断',
    desc: '深入了解业务场景与痛点，评估 AI 落地的可行性与优先级',
    details: [
      '一对一深度访谈，了解业务目标与现状',
      '现有系统与技术栈评估',
      'AI 落地可行性分析与 ROI 预估',
      '输出：《业务诊断报告》与《AI 落地路线图》',
    ],
  },
  {
    num: '02', icon: PenTool, title: '方案设计',
    desc: '制定技术方案与产品选型，明确实施路径与预期 ROI',
    details: [
      '场景优先级排序与价值评估',
      '模型选型与产品组合设计',
      '技术架构设计与安全方案',
      '输出：《技术方案书》与《实施计划》',
    ],
  },
  {
    num: '03', icon: Code2, title: 'Agent 开发',
    desc: '定制开发 AI Agent 与工作流，集成现有业务系统',
    details: [
      'Agent 核心逻辑开发与知识库构建',
      'Prompt 工程与效果调优',
      '与现有系统（ERP/CRM/OA）集成对接',
      '输出：可运行的 Agent 与集成环境',
    ],
  },
  {
    num: '04', icon: Rocket, title: '部署上线',
    desc: '完成测试验证与灰度发布，确保稳定可靠上线运行',
    details: [
      '全链路功能测试与压力测试',
      '灰度发布与 AB 测试策略',
      '用户培训与操作手册交付',
      '输出：上线运行环境与培训材料',
    ],
  },
  {
    num: '05', icon: RefreshCw, title: '持续优化',
    desc: '监控运行数据，持续迭代优化，最大化业务价值',
    details: [
      '7×24 运行监控与告警',
      '效果指标跟踪与分析报告',
      'Prompt/模型/流程持续迭代',
      '输出：月度优化报告与季度复盘',
    ],
  },
]

const industries = [
  { icon: ShoppingBag, name: '电商', desc: '智能客服、商品推荐、内容生成、供应链管理' },
  { icon: Gamepad2, name: '游戏', desc: 'NPC 对话、剧情生成、玩家行为分析、内容审核' },
  { icon: MessageCircle, name: '社交', desc: '推荐算法、内容理解、智能匹配、安全合规' },
  { icon: Factory, name: '制造业', desc: '质检 AI、预测维护、工艺优化、知识管理' },
]

const commitments = [
  { icon: Headphones, title: '7×24 技术支持', desc: '全天候响应，紧急问题 30 分钟内响应，保障业务不中断' },
  { icon: Shield, title: 'SLA 服务保障', desc: '99.9% 服务可用性承诺，未达标按协议赔偿，让您无后顾之忧' },
  { icon: Lock, title: '数据安全保障', desc: '端到端数据加密，支持私有化部署，通过 ISO 27001 安全认证' },
  { icon: BarChart3, title: '效果可量化', desc: '每个项目设定明确 KPI，月度报告跟踪，确保投入产出可衡量' },
]

const casePreviews = [
  { tag: '电商', title: '智能客服系统', result: '自动解答率 85%，人工效率提升 3 倍', color: 'amber' as const },
  { tag: '游戏', title: 'AI 内容生成平台', result: '内容产出效率提升 10 倍，覆盖 5 种语言', color: 'blue' as const },
  { tag: '社交', title: '推荐算法优化', result: '用户停留时长提升 40%，DAU +25%', color: 'amber' as const },
]

function AccordionItem({ step, isDark, index }: { step: typeof steps[0]; isDark: boolean; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <ScrollReveal delay={index * 80}>
      <div className={`card-glass card-glass-hover rounded-2xl transition-all duration-300 overflow-hidden card-glow-hover`}>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-5 p-6 text-left"
        >
          <div className={`shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center ${
            isDark ? 'bg-white/[0.03]' : 'bg-gray-50'
          }`}>
            <step.icon className="w-5 h-5 text-brand-blue mb-0.5" />
            <span className="text-[10px] font-bold text-brand-amber">{step.num}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-heading font-semibold mb-1">{step.title}</h3>
            <p className="text-body text-sm">{step.desc}</p>
          </div>
          <ChevronDown className={`w-5 h-5 text-brand-muted shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        <div
          className="transition-all duration-300 ease-in-out"
          style={{ maxHeight: open ? '300px' : '0', opacity: open ? 1 : 0, overflow: 'hidden' }}
        >
          <div className={`px-6 pb-6 pt-0 border-t ${isDark ? 'border-white/[0.04]' : 'border-gray-100'}`}>
            <div className="pt-4 space-y-2.5">
              {step.details.map((d) => (
                <div key={d} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span className="text-body text-sm">{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Services() {
  const { theme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6 ${
              isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-gray-200 bg-gray-50'
            }`}>
              <Rocket className="w-3.5 h-3.5 text-brand-blue" />
              <span className="text-xs text-brand-muted font-medium">Landing Services</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-heading">AI </span>
              <span className="text-gradient-blue">落地服务</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg text-body leading-relaxed">
              从诊断到上线，全链路陪伴企业 AI 落地，让技术真正转化为业务价值
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Process - Accordion */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">服务流程</h2>
              <p className="text-body text-sm">五步走，让 AI 落地有章可循</p>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <AccordionItem key={step.num} step={step} isDark={isDark} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Industries */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">服务领域</h2>
              <p className="text-body text-sm">深耕四大行业，积累丰富落地经验</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.name} delay={i * 100}>
                <div className="card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 card-glow-blue">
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

      {/* Service Commitments */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">服务承诺</h2>
              <p className="text-body text-sm">不只是交付项目，更是对长期效果的承诺</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {commitments.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 100}>
                <div className="card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 card-glow-hover">
                  <div className="w-12 h-12 rounded-xl bg-brand-amber/10 flex items-center justify-center mx-auto mb-4">
                    <c.icon className="w-6 h-6 text-brand-amber" />
                  </div>
                  <h3 className="text-heading font-semibold mb-2 text-sm">{c.title}</h3>
                  <p className="text-body text-xs leading-relaxed">{c.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Case Previews */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">成功案例预览</h2>
              <p className="text-body text-sm">真实的项目，可量化的成果</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {casePreviews.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 100}>
                <Link to="/cases" className="block">
                  <div className={`card-glass card-glass-hover rounded-2xl p-6 transition-all duration-300 card-glow-hover h-full ${
                    c.color === 'blue' ? 'card-glow-blue' : ''
                  }`}>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium mb-3 inline-block ${
                      c.color === 'amber'
                        ? 'bg-brand-amber/10 text-brand-amber'
                        : 'bg-brand-blue/10 text-brand-blue'
                    }`}>
                      {c.tag}
                    </span>
                    <h3 className="text-heading font-bold mb-2">{c.title}</h3>
                    <p className="text-body text-xs">{c.result}</p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-brand-blue">
                      查看详情 <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0 hero-glow pointer-events-none opacity-40" />
        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-heading mb-4">预约免费咨询</h2>
            <p className="text-body mb-8 text-sm">
              告诉我们您的业务场景，我们将为您量身定制 AI 落地方案
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-200 hover:shadow-lg hover:shadow-brand-amber/20"
            >
              联系我们 <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
