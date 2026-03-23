import Reveal from './Reveal'

const contacts = [
  {
    label: '邮箱',
    href: 'mailto:asdfg1234560323@126.com',
    value: 'asdfg1234560323@126.com',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/郭',
    value: 'github.com/郭',
  },
  {
    label: '微信',
    href: 'weixin://contacts/18918543897',
    value: '18918543897',
  },
] as const

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/10">
      <div className="mx-auto max-w-[1126px] px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="text-2xl font-bold sm:text-3xl">联系方式</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {contacts.map((c, idx) => (
            <Reveal key={c.label} delayMs={idx * 80}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-5 transition hover:bg-white/10"
              >
                <div>
                  <div className="text-sm text-white/60">{c.label}</div>
                  <div className="mt-1 text-base font-semibold text-white">{c.value}</div>
                </div>
                <div className="text-sm font-semibold text-white/70 transition group-hover:text-white">
                  →
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

