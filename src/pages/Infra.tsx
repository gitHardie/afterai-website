import ScrollReveal from '../components/ScrollReveal'
import { Globe, Route, BarChart3, Zap, Shield, Clock } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: '全球大模型 Token 代理',
    desc: '国内直连全球主流大模型 API，无需翻墙、无需海外账号，一个 Token 即可调用所有模型',
    color: 'amber' as const,
  },
  {
    icon: Route,
    title: '智能路由',
    desc: '基于延迟、成本、可用性自动选择最优模型和路径，保障业务连续性，降低调用成本',
    color: 'blue' as const,
  },
  {
    icon: BarChart3,
    title: '消耗管理',
    desc: '实时监控 Token 消耗，预算控制与告警，多维用量分析，让 AI 支出清晰可控',
    color: 'amber' as const,
  },
]

const benefits = [
  { icon: Zap, title: '极速接入', desc: '统一 API 格式，一行代码切换模型' },
  { icon: Shield, title: '安全可靠', desc: '企业级安全，数据加密传输，合规保障' },
  { icon: Clock, title: '7×24 稳定', desc: '多节点冗余，自动故障切换，99.9% 可用性' },
]

const models = [
  'GPT-4o', 'GPT-4o-mini', 'Claude 3.5', 'Claude 3 Opus',
  'Gemini Pro', 'Gemini Ultra',
  '通义千问', '文心一言', '智谱 GLM-4', 'DeepSeek',
  'Llama 3', 'Mixtral',
]

export default function Infra() {
  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] mb-6">
              <Globe className="w-3.5 h-3.5 text-brand-blue" />
              <span className="text-xs text-brand-muted font-medium">AI Infrastructure</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-gradient-blue">AI 通道</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg text-brand-muted leading-relaxed">
              连接全球 AI 模型的基础设施，让每一次调用都快速、稳定、可控
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 120}>
                <div className="card-glass card-glass-hover rounded-2xl p-8 h-full transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                    f.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                  }`}>
                    <f.icon className={`w-6 h-6 ${f.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Benefits */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">为什么选择我们</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 100}>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-4">
                    <b.icon className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{b.title}</h3>
                  <p className="text-brand-muted text-xs">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Models */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">支持的模型</h2>
              <p className="text-brand-muted text-sm">一个接口，调用全球所有主流大模型</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
              {models.map((m) => (
                <span
                  key={m}
                  className="px-4 py-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-sm text-brand-muted/70 font-medium hover:border-brand-blue/20 hover:text-brand-blue/70 transition-all duration-300"
                >
                  {m}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
