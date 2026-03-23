import Reveal from './Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-white/10">
      <div className="mx-auto max-w-[1126px] px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
            项目展示
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <article className="h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10 hover:border-white/20">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col"
                >
                  <img
                    src={project.screenshot}
                    loading="lazy"
                    alt={`${project.name} 截图`}
                    className="h-44 w-full object-cover"
                  />

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/75"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <span className="mt-5 text-sm font-semibold text-white/90">
                      查看详情
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

