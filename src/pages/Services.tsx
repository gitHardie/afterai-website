import { Link } from '../lib/router'
import ScrollReveal from '../components/ScrollReveal'
import { Search, PenTool, Code2, Rocket, RefreshCw, ArrowRight, ShoppingBag, Gamepad2, MessageCircle, Factory } from 'lucide-react'

const steps = [
  { num: '01', icon: Search, title: '业务诊断', desc: '深入了解业务场景与痛点，评估 AI 落地的可行性与优先级' },
  { num: '02', icon: PenTool, title: '方案设计', desc: '制定技术方案与产品选型，明确实施路径与预期 ROI' },
  { num: '03', icon: Code2, title: 'Agent 开发', desc: '定制开发 AI Agent 与工作流，集成现有业务系统' },
  { num: '04', icon: Rocket, title: '部署上线', desc: '完成测试验证与灰度发布，确保稳定可靠上线运行' },
  { num: '05', icon: RefreshCw, title: '持续优化', desc: '监控运行数据，持续迭代优化，最大化业务价值' },
]

const industries = [
  { icon: ShoppingBag, name: '电商', desc: '智能客服、商品推荐、内容生成、供应链管理' },
  { icon: Gamepad2, name: '游戏', desc: 'NPC 对话、剧情生成、玩家行为分析、内容审核' },
  { icon: MessageCircle, name: '社交', desc: '推荐算法、内容理解、智能匹配、安全合规' },
  { icon: Factory, name: '制造业', desc: '质检 AI、预测维护、工艺优化、知识管理' },
]

export default function Services() {
  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] mb-6">
              <Rocket className="w-3.5 h-3.5 text-brand-blue" />
              <span className="text-xs text-brand-muted font-medium">Landing Services</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-white">AI </span>
              <span className="text-gradient-blue">落地服务</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg text-brand-muted leading-relaxed">
              从诊断到上线，全链路陪伴企业 AI 落地，让技术真正转化为业务价值
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">服务流程</h2>
              <p className="text-brand-muted text-sm">五步走，让 AI 落地有章可循</p>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Connection line (desktop) */}
            <div className="hidden md:block absolute top-12 left-[calc(10%)] right-[calc(10%)] h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <ScrollReveal key={step.num} delay={i * 100}>
                  <div className="relative text-center group">
                    <div className="relative z-10 w-24 h-24 mx-auto mb-5 rounded-2xl card-glass group-hover:border-brand-amber/20 flex flex-col items-center justify-center transition-all duration-300">
                      <step.icon className="w-6 h-6 text-brand-blue mb-1" />
                      <span className="text-xs font-bold text-brand-amber">{step.num}</span>
                    </div>
                    <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                    <p className="text-brand-muted text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Industries */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">服务领域</h2>
              <p className="text-brand-muted text-sm">深耕四大行业，积累丰富落地经验</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.name} delay={i * 100}>
                <div className="card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-4">
                    <ind.icon className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{ind.name}</h3>
                  <p className="text-brand-muted text-xs leading-relaxed">{ind.desc}</p>
                </div>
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
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">预约免费咨询</h2>
            <p className="text-brand-muted mb-8 text-sm">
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
