import Reveal from './Reveal'
import avatarImg from '../assets/avatar.png'

export default function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden bg-[#0a0a0a]">
      {/* 深色背景层 + 霓虹光斑 */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-[-4rem] h-96 w-96 rounded-full bg-lime-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-[-6rem] h-[32rem] w-[32rem] rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -top-10 right-[-10rem] h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

      {/* 线框/SVG 科技图形 */}
      <div className="pointer-events-none absolute right-[-80px] top-[-50px] opacity-70">
        <svg width="420" height="260" viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M60 160L250 50L360 95L170 205L60 160Z"
            stroke="rgba(53,255,90,0.55)"
            strokeWidth="2"
          />
          <path
            d="M250 50L265 160L170 205"
            stroke="rgba(53,255,90,0.35)"
            strokeWidth="2"
          />
          <path
            d="M60 160L170 205L360 95"
            stroke="rgba(53,255,90,0.25)"
            strokeWidth="2"
          />
          <circle cx="250" cy="50" r="4" fill="rgba(53,255,90,0.9)" />
          <circle cx="170" cy="205" r="4" fill="rgba(53,255,90,0.75)" />
          <circle cx="360" cy="95" r="4" fill="rgba(53,255,90,0.65)" />
          <path
            d="M125 140H200"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          <path
            d="M150 165H240"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1126px] px-4 py-14 sm:px-6 sm:py-20">
        <div className="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* 左侧：海报大字 */}
          <div className="text-center md:text-left">
            <Reveal delayMs={80}>
              <h1 className="font-black leading-[0.9] tracking-tight">
                <span className="block text-[clamp(3rem,6vw,5.9rem)] text-white neon-poster-text">
                  BE WILD!
                </span>
                <span className="block mt-2 text-[clamp(3rem,6vw,6.4rem)] text-lime-300 neon-poster-text">
                  CREATIVE!
                </span>
                <span className="block mt-2 text-[clamp(2.6rem,5.4vw,5.4rem)]">
                  {/* AND：黑色填充 + 绿色描边（边框）*/}
                  <span
                    className="inline-block bg-[#0a0a0a] px-2 text-transparent neon-poster-text [ -webkit-text-stroke:2px_#39ff57 ]"
                  >
                    AND
                  </span>
                  {/* COOL!：保持霓虹绿色效果不变 */}
                  <span className="ml-2 text-lime-300 neon-poster-text">COOL!</span>
                </span>
              </h1>
            </Reveal>
          </div>

          {/* 右侧：头像（保留“首页包含头像”的要求，但不影响海报主视觉） */}
          <div className="flex justify-center md:justify-end">
            <Reveal delayMs={140}>
              <div className="relative md:translate-x-[-28px]">
                <div className="absolute inset-0 -z-10 rounded-full bg-lime-400/20 blur-2xl" />
                <div className="relative h-40 w-40 overflow-hidden rounded-full bg-gradient-to-r from-lime-300 via-emerald-300 to-cyan-200 p-1 sm:h-48 sm:w-48">
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#0a0a0a]/70">
                    <img
                      src={avatarImg}
                      loading="lazy"
                      alt="头像"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  )
}

