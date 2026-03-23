import Reveal from './Reveal'
import { skills } from '../data/skills'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-white/10">
      <div className="mx-auto max-w-[1126px] px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">关于我</h2>
            <p className="mt-3 text-white/80 leading-relaxed">
              我喜欢把复杂问题拆成可复用的组件与清晰的数据结构，追求可维护、可扩展的前端工程实践。
              同时，我也重视性能与移动端适配，让体验在各种设备上保持一致。
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <h3 className="text-lg font-semibold text-white/90">技能列表</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

