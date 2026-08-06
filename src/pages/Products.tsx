import { Link } from '../lib/router'
import { useTheme } from '../lib/theme'
import ScrollReveal from '../components/ScrollReveal'
import { Bot, Sparkles, Layers, Workflow, ArrowRight, Check, Code, Plug, Settings, ShieldCheck } from 'lucide-react'

const products = [
  {
    name: 'Work Buddy',
    tag: '智能办公助手',
    desc: '基于大语言模型的智能办公助手，覆盖文档处理、会议纪要、日程管理等场景，让团队协作更高效',
    icon: Bot,
    color: 'amber',
    features: ['多格式文档智能处理与摘要', '会议纪要自动生成与待办提取', '日程智能管理与提醒', '知识库问答与检索增强'],
    scenarios: '适合需要提升日常办公效率的中大型企业团队，尤其是信息密集型的知识工作者',
  },
  {
    name: 'Ark Work',
    tag: '企业级 AI 工作台',
    desc: '基于火山引擎打造的企业级 AI 工作台，支持私有化部署，满足数据安全与合规要求',
    icon: Layers,
    color: 'blue',
    features: ['支持私有化部署与数据隔离', '多模型统一调度与管理', '企业级权限与审计体系', 'API 集成与业务系统对接'],
    scenarios: '适合对数据安全和合规有严格要求的金融、医疗、政企等行业',
  },
  {
    name: 'Coze 扣子',
    tag: 'AI Agent 构建平台',
    desc: '零代码构建个性化 AI Agent，快速搭建客服机器人、数据分析助手、内容创作工具等应用',
    icon: Sparkles,
    color: 'amber',
    features: ['零代码可视化 Agent 编排', '丰富的插件与工具生态', '多渠道一键发布部署', '内置数据分析与效果监控'],
    scenarios: '适合需要快速验证 AI 场景、构建客服/营销/数据类 Agent 的业务团队',
  },
  {
    name: 'Accio Work',
    tag: '智能工作流',
    desc: '连接各类业务系统与 AI 能力，实现端到端的智能工作流自动化，释放团队生产力',
    icon: Workflow,
    color: 'blue',
    features: ['可视化工作流设计与编排', '200+ 业务系统连接器', '条件分支与异常处理', '运行监控与自动告警'],
    scenarios: '适合有大量重复流程需要自动化的运营、财务、HR 等部门',
  },
]

const partners = ['Microsoft', 'AWS', '百度智能云', '腾讯云', 'GotoAI']

export default function Products() {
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
              <Sparkles className="w-3.5 h-3.5 text-brand-amber" />
              <span className="text-xs text-brand-muted font-medium">Product Matrix</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-heading">AI </span>
              <span className="text-gradient-amber">产品矩阵</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="max-w-2xl mx-auto text-lg text-body leading-relaxed">
              精选主流 AI 产品与服务，根据企业实际业务场景，定制最优的人工智能解决方案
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
                <div className={`group card-glass card-glass-hover rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 h-full card-glow-hover ${
                  product.color === 'blue' ? 'card-glow-blue' : ''
                }`}>
                  <div className="flex items-start gap-5 mb-5">
                    <div className={`shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
                      product.color === 'amber' ? 'bg-brand-amber/10' : 'bg-brand-blue/10'
                    }`}>
                      <product.icon className={`w-7 h-7 ${
                        product.color === 'amber' ? 'text-brand-amber' : 'text-brand-blue'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-heading">{product.name}</h3>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                          product.color === 'amber'
                            ? 'bg-brand-amber/10 text-brand-amber'
                            : 'bg-brand-blue/10 text-brand-blue'
                        }`}>
                          {product.tag}
                        </span>
                      </div>
                      <p className="text-body text-sm leading-relaxed">{product.desc}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className={`pt-4 border-t ${isDark ? 'border-white/[0.04]' : 'border-gray-100'}`}>
                    <p className="text-xs font-semibold text-heading mb-3">核心功能</p>
                    <div className="grid grid-cols-1 gap-2">
                      {product.features.map((f) => (
                        <div key={f} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          <span className="text-xs text-body">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Scenarios */}
                  <div className={`mt-4 p-3 rounded-lg ${isDark ? 'bg-white/[0.02]' : 'bg-gray-50'}`}>
                    <p className="text-xs text-brand-muted">
                      <span className="font-medium text-heading">适用场景：</span>{product.scenarios}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Custom Development */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">定制开发服务</h2>
              <p className="text-body max-w-2xl mx-auto text-sm">
                标准产品无法满足您的独特需求？我们提供深度定制开发，根据您的业务流程和场景，打造专属 AI Agent
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Code, title: '需求深度分析', desc: '深入了解业务流程，识别 AI 最佳切入点，制定定制化方案' },
              { icon: Settings, title: 'Agent 定制开发', desc: '基于主流框架开发专属 Agent，完美匹配您的业务逻辑与数据' },
              { icon: Plug, title: '系统集成对接', desc: '无缝对接现有 ERP、CRM、OA 等系统，打通数据流与工作流' },
              { icon: ShieldCheck, title: '持续运维保障', desc: '上线后提供持续监控、优化与迭代服务，确保长期稳定运行' },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className={`card-glass card-glass-hover rounded-2xl p-6 text-center transition-all duration-300 card-glow-hover`}>
                  <div className="w-12 h-12 rounded-xl bg-brand-amber/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-brand-amber" />
                  </div>
                  <h3 className="text-heading font-semibold mb-2 text-sm">{item.title}</h3>
                  <p className="text-body text-xs leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Technical Architecture */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">技术架构</h2>
              <p className="text-body max-w-2xl mx-auto text-sm">
                构建在云原生架构之上，确保安全、弹性与高性能
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className={`card-glass rounded-2xl p-8 md:p-10 max-w-4xl mx-auto`}>
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-blue" />
                    <h4 className="text-heading font-semibold text-sm">接入层</h4>
                  </div>
                  <p className="text-body text-xs leading-relaxed">
                    统一 API 网关，支持 RESTful / WebSocket / gRPC 协议，兼容 OpenAI API 格式，一行代码即可接入。多端 SDK 覆盖 Web、iOS、Android 和小程序。
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-amber" />
                    <h4 className="text-heading font-semibold text-sm">智能调度层</h4>
                  </div>
                  <p className="text-body text-xs leading-relaxed">
                    基于任务类型、延迟要求、成本预算的智能路由引擎，自动选择最优模型和路径。支持模型 fallback、负载均衡、流量灰度，保障业务连续性。
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-blue" />
                    <h4 className="text-heading font-semibold text-sm">模型服务层</h4>
                  </div>
                  <p className="text-body text-xs leading-relaxed">
                    接入全球 20+ 主流大模型，包括 GPT、Claude、Gemini、通义、文心、智谱等。统一接口抽象模型差异，支持随时切换和并行对比。
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Partners */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">技术生态与合作</h2>
              <p className="text-body max-w-lg mx-auto text-sm">
                携手全球领先的技术伙伴，为客户提供最优质的 AI 产品与服务
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {partners.map((p) => (
                <div
                  key={p}
                  className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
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

      {/* Approach */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-heading mb-6">我们的方法</h2>
            <p className="text-body leading-relaxed mb-8">
              不做简单的产品搬运工。我们深入理解客户业务痛点，结合对各 AI 产品能力边界的认知，
              为每个场景匹配最合适的产品组合，并提供从选型、部署到优化的全程服务。
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue hover:text-brand-blue/80 transition-colors"
            >
              查看落地服务 <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
