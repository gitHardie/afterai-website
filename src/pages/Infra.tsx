import { useState } from 'react'
import { useTheme } from '../lib/theme'
import ScrollReveal from '../components/ScrollReveal'
import { Globe, Route, BarChart3, Zap, Shield, Clock, Code, DollarSign, HelpCircle, ChevronDown, Check, Terminal, Plug } from 'lucide-react'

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
  { icon: Zap, title: '极速接入', desc: '兼容 OpenAI API 格式，改两行代码即可接入，零学习成本' },
  { icon: Shield, title: '安全可靠', desc: '企业级安全，数据加密传输，合规保障' },
  { icon: Clock, title: '7×24 稳定', desc: '多节点冗余，自动故障切换，99.9% 可用性' },
]

const models = [
  'GPT-4o', 'GPT-4o-mini', 'Claude 3.5', 'Claude 3 Opus',
  'Gemini Pro', 'Gemini Ultra',
  '通义千问', '文心一言', '智谱 GLM-4', 'DeepSeek',
  'Llama 3', 'Mixtral',
]

const pricingBenefits = [
  { title: '按需付费', desc: '按实际 Token 使用量计费，用多少付多少，不浪费一分钱' },
  { title: '灵活计费', desc: '支持预充值和后付费两种模式，满足不同企业财务管理需求' },
  { title: '批量优惠', desc: '大客户专属折扣，用量越大单价越低，阶梯定价更划算' },
  { title: '成本透明', desc: '每一笔消费实时可查，多维度用量报表，成本一目了然' },
]

const faqs = [
  {
    q: '接入需要改动现有代码吗？',
    a: '几乎不需要。我们的 API 完全兼容 OpenAI 格式，您只需要修改 base_url 和 api_key 两个参数，现有的 OpenAI SDK 代码即可无缝切换，无需重写任何业务逻辑。',
  },
  {
    q: '数据安全如何保障？',
    a: '所有数据传输均采用 TLS 加密，支持私有化部署方案。我们不会存储、分析或使用您的任何请求内容和响应数据。平台已通过 ISO 27001 安全认证。',
  },
  {
    q: '某个模型宕机了怎么办？',
    a: '智能路由引擎会自动检测模型可用性，一旦检测到故障，会在毫秒级别自动切换到备用模型，确保业务不中断。您也可以自定义 fallback 策略。',
  },
  {
    q: '如何控制和监控成本？',
    a: '我们提供完善的成本管理工具：预算上限设置、实时消耗监控、按项目/部门/模型的多维用量统计、超预算自动告警等，确保 AI 支出始终可控。',
  },
]

function FaqItem({ faq, isDark, index }: { faq: typeof faqs[0]; isDark: boolean; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <ScrollReveal delay={index * 80}>
      <div className={`card-glass card-glass-hover rounded-xl transition-all duration-300 overflow-hidden`}>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-4 p-5 text-left"
        >
          <HelpCircle className="w-5 h-5 text-brand-blue shrink-0" />
          <span className="flex-1 text-heading font-medium text-sm">{faq.q}</span>
          <ChevronDown className={`w-4 h-4 text-brand-muted shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        <div
          className="transition-all duration-300 ease-in-out"
          style={{ maxHeight: open ? '200px' : '0', opacity: open ? 1 : 0, overflow: 'hidden' }}
        >
          <div className={`px-5 pb-5 pt-0 border-t ${isDark ? 'border-white/[0.04]' : 'border-gray-100'}`}>
            <p className="pt-3 text-body text-sm leading-relaxed">{faq.a}</p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Infra() {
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
            <p className="max-w-2xl mx-auto text-lg text-body leading-relaxed">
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
                <div className={`card-glass card-glass-hover rounded-2xl p-8 h-full transition-all duration-300 card-glow-hover ${
                  f.color === 'blue' ? 'card-glow-blue' : ''
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                    f.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                  }`}>
                    <f.icon className={`w-6 h-6 ${f.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'}`} />
                  </div>
                  <h3 className="text-xl font-bold text-heading mb-3">{f.title}</h3>
                  <p className="text-body text-sm leading-relaxed">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Integration Method */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">接入方式</h2>
              <p className="text-body max-w-2xl mx-auto text-sm">
                完全兼容 OpenAI API 格式，改两行代码即可接入，零迁移成本
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className={`card-glass rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="w-5 h-5 text-brand-blue" />
                  <h4 className="text-heading font-semibold text-sm">Before — 当前代码</h4>
                </div>
                <pre className={`text-xs font-mono p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-white/[0.03] text-brand-muted/70' : 'bg-gray-50 text-slate-500'
                }`}>
{`import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: 'your-key',
})`}
                </pre>
              </div>
              <div className={`card-glass rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-4">
                  <Plug className="w-5 h-5 text-brand-amber" />
                  <h4 className="text-heading font-semibold text-sm">After — 接入 AfterAI</h4>
                </div>
                <pre className={`text-xs font-mono p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-white/[0.03] text-brand-muted/70' : 'bg-gray-50 text-slate-500'
                }`}>
{`import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: 'afterai-key',
  baseURL: 'https://api.afterai.tech/v1',
})`}
                </pre>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-center text-body text-sm mt-6">
              只需修改 <code className={`px-2 py-0.5 rounded text-xs ${isDark ? 'bg-white/[0.05] text-brand-blue' : 'bg-gray-100 text-brand-blue'}`}>apiKey</code> 和 <code className={`px-2 py-0.5 rounded text-xs ${isDark ? 'bg-white/[0.05] text-brand-blue' : 'bg-gray-100 text-brand-blue'}`}>baseURL</code>，其余代码完全不变。支持 Python、Node.js、Go、Java 等所有主流 SDK。
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Pricing Benefits */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">价格优势</h2>
              <p className="text-body max-w-lg mx-auto text-sm">
                灵活透明的计费方式，让 AI 投入清晰可控
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {pricingBenefits.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 100}>
                <div className="card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 card-glow-hover">
                  <div className="w-12 h-12 rounded-xl bg-brand-amber/10 flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-6 h-6 text-brand-amber" />
                  </div>
                  <h3 className="text-heading font-semibold mb-2 text-sm">{p.title}</h3>
                  <p className="text-body text-xs leading-relaxed">{p.desc}</p>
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
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">为什么选择我们</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 100}>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-4">
                    <b.icon className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h3 className="text-heading font-semibold mb-2">{b.title}</h3>
                  <p className="text-body text-xs">{b.desc}</p>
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
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">支持的模型</h2>
              <p className="text-body text-sm">一个接口，调用全球所有主流大模型</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
              {models.map((m) => (
                <span
                  key={m}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isDark
                      ? 'bg-white/[0.02] border border-white/[0.05] text-brand-muted/70 hover:border-brand-blue/20 hover:text-brand-blue/70'
                      : 'bg-gray-50 border border-gray-100 text-slate-500 hover:border-brand-blue/30 hover:text-brand-blue'
                  }`}
                >
                  {m}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">常见问题</h2>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FaqItem key={i} faq={faq} isDark={isDark} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
