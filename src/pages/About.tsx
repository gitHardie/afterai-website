import ScrollReveal from '../components/ScrollReveal'
import { Mail, MessageSquare, Users, Target, Heart } from 'lucide-react'

const values = [
  { icon: Target, title: '务实', desc: '不追概念，只看落地效果' },
  { icon: Users, title: '同理心', desc: '站在甲方视角思考问题' },
  { icon: Heart, title: '长期主义', desc: '做难而正确的事' },
]

export default function About() {
  return (
    <div className="grid-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-white">关于 </span>
              <span className="text-gradient-amber">AfterAI</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="max-w-2xl mx-auto text-lg text-brand-muted leading-relaxed">
              AI. 然后呢？ — After AI, the real work begins.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="card-glass rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">我们的故事</h2>
              <div className="space-y-4 text-brand-muted text-sm leading-relaxed">
                <p>
                  AfterAI 的核心团队成员拥有超过 <strong className="text-white">20 年甲方 IT 经验</strong>，
                  曾在国内大型企业担任技术负责人，亲历了从传统 IT 到数字化转型的全过程。
                </p>
                <p>
                  我们深知企业在面对新技术时的困惑与痛点——不是缺技术，而是缺一个懂业务、懂落地、
                  能把技术和业务连接起来的伙伴。
                </p>
                <p>
                  当 AI 浪潮到来，我们看到了同样的挑战在重演。于是我们创建了 AfterAI，
                  <strong className="text-white">帮助企业走完从 AI 能力到业务价值的最后一公里</strong>。
                </p>
                <p>
                  至今已成功帮助<strong className="text-white">百余家企业</strong>实现数字化转型和 AI 落地，
                  覆盖电商、游戏、社交、制造等多个行业。
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">我们的信念</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="text-center card-glass rounded-2xl p-8">
                  <v.icon className="w-8 h-8 text-brand-amber mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">{v.title}</h3>
                  <p className="text-brand-muted text-xs">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-7xl mx-auto" />

      {/* Contact */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">联系我们</h2>
              <p className="text-brand-muted text-sm">期待与您一起探索 AI 的下一程</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Email */}
            <ScrollReveal delay={0}>
              <div className="card-glass rounded-2xl p-8 text-center h-full">
                <div className="w-14 h-14 rounded-xl bg-brand-amber/10 flex items-center justify-center mx-auto mb-5">
                  <Mail className="w-7 h-7 text-brand-amber" />
                </div>
                <h3 className="text-white font-bold mb-2">邮件咨询</h3>
                <p className="text-brand-muted text-sm mb-4">工作日 24 小时内回复</p>
                <a
                  href="mailto:contact@afterai.tech"
                  className="inline-flex items-center gap-2 text-brand-blue text-sm font-medium hover:text-brand-blue/80 transition-colors"
                >
                  contact@afterai.tech
                </a>
              </div>
            </ScrollReveal>

            {/* WeChat */}
            <ScrollReveal delay={100}>
              <div className="card-glass rounded-2xl p-8 text-center h-full">
                <div className="w-14 h-14 rounded-xl bg-brand-blue/10 flex items-center justify-center mx-auto mb-5">
                  <MessageSquare className="w-7 h-7 text-brand-blue" />
                </div>
                <h3 className="text-white font-bold mb-2">微信咨询</h3>
                <p className="text-brand-muted text-sm mb-4">扫码添加微信，即时沟通</p>
                <div className="w-36 h-36 mx-auto rounded-xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center">
                  <div className="text-center">
                    <MessageSquare className="w-8 h-8 text-brand-muted/30 mx-auto mb-2" />
                    <span className="text-xs text-brand-muted/40">扫码添加微信</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
