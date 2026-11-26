import { evento } from '../data/evento'
import BotaoLembrete from './BotaoLembrete'

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#060b19] px-4 pt-32 pb-20 text-white sm:px-6 sm:pt-36 sm:pb-28">
      {/* Grade arquitetônica e degradê radial noturno */}
      <div
        aria-hidden="true"
        className="bg-night-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 85% 65% at 25% -5%, rgba(30, 58, 138, 0.78), rgba(15, 23, 42, 0.38) 52%, transparent 82%), radial-gradient(circle at 82% 35%, rgba(30, 58, 138, 0.45), transparent 50%)',
        }}
      />

      {/* Luzes urbanas noturnas (bokeh suave) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#1e3a8a]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 bottom-6 h-64 w-64 rounded-full bg-destaque/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 32%, rgba(250, 204, 21, 0.35) 0, transparent 2px), radial-gradient(circle at 74% 22%, rgba(250, 204, 21, 0.3) 0, transparent 2.5px), radial-gradient(circle at 88% 64%, rgba(96, 165, 250, 0.35) 0, transparent 2px), radial-gradient(circle at 58% 82%, rgba(250, 204, 21, 0.25) 0, transparent 2px), radial-gradient(circle at 38% 18%, rgba(147, 197, 253, 0.28) 0, transparent 1.5px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-destaque/50 to-transparent"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Coluna principal de texto e ações */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-slate-200 uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-destaque shadow-[0_0_8px_#facc15]" />
            <span>Osvaldo Cruz · Edição Noturna</span>
          </div>

          <h1 className="font-display mt-6 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem]">
            {evento.nome}
          </h1>

          <p className="mt-5 max-w-xl text-xl font-semibold text-destaque sm:text-2xl">
            {evento.slogan}
          </p>

          <div className="mt-7 grid gap-3 sm:max-w-lg sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#0f172a]/70 p-3.5 backdrop-blur-sm">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-destaque/25 bg-destaque/10 text-destaque">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </span>
              <span className="text-sm leading-snug text-slate-200">{evento.data}</span>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#0f172a]/70 p-3.5 backdrop-blur-sm">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-destaque/25 bg-destaque/10 text-destaque">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2.5" />
                </svg>
              </span>
              <span className="text-sm leading-snug text-slate-200">{evento.local}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#inscricao"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-destaque px-7 py-3.5 font-bold text-slate-950 shadow-[0_0_28px_rgba(250,204,21,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-[0_0_40px_rgba(250,204,21,0.6)]"
            >
              <span>Garantir minha inscrição</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <BotaoLembrete />
          </div>
        </div>

        {/* Coluna visual: radar e circuito luminoso noturno */}
        <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
          <div className="relative mx-auto aspect-square max-w-[400px] rounded-3xl border border-white/10 bg-gradient-to-b from-[#0f172a]/85 to-[#060b19]/95 p-6 shadow-2xl backdrop-blur-xl">
            <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-destaque/20 via-transparent to-[#1e3a8a]/30 opacity-60 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]" />

            {/* Top telemetry strip */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
              <span className="flex items-center gap-2 text-slate-200">
                <span className="h-2 w-2 rounded-full bg-destaque shadow-[0_0_8px_#facc15]" />
                Circuito Urbano
              </span>
              <span className="font-display text-destaque">19h30</span>
            </div>

            {/* Night route SVG illustration */}
            <svg viewBox="0 0 320 260" fill="none" className="mt-2 w-full">
              <defs>
                <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e3a8a" />
                  <stop offset="50%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#facc15" />
                </linearGradient>
                <radialGradient id="cityCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#060b19" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="160" cy="128" r="108" fill="url(#cityCore)" />
              <circle cx="160" cy="128" r="95" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
              <circle cx="160" cy="128" r="65" stroke="rgba(255,255,255,0.06)" />

              {/* Subtle city street blocks */}
              <path
                d="M40 128h240M160 28v200M85 60l150 136M235 60L85 196"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />

              {/* Illuminated night route loop */}
              <path
                d="M84 152 C70 105, 112 60, 168 68 C224 76, 254 114, 236 158 C218 202, 164 204, 132 184 C104 166, 94 186, 84 152 Z"
                stroke="url(#routeGlow)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 10px rgba(250, 204, 21, 0.45))' }}
              />
              <path
                d="M84 152 C70 105, 112 60, 168 68 C224 76, 254 114, 236 158 C218 202, 164 204, 132 184 C104 166, 94 186, 84 152 Z"
                stroke="#facc15"
                strokeWidth="1.5"
                strokeDasharray="6 8"
                strokeOpacity="0.85"
              />

              {/* Route checkpoints */}
              <circle cx="168" cy="68" r="5" fill="#facc15" />
              <circle cx="168" cy="68" r="10" fill="#facc15" fillOpacity="0.2" />
              <circle cx="236" cy="158" r="4" fill="#60a5fa" />
              <circle cx="84" cy="152" r="6" fill="#facc15" />
              <circle cx="84" cy="152" r="13" stroke="#facc15" strokeOpacity="0.45" />
            </svg>

            {/* Bottom telemetry chips */}
            <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
              <div className="rounded-lg bg-white/[0.03] px-2 py-2">
                <p className="font-display text-sm font-bold text-destaque">10 km</p>
                <p className="text-[10px] text-slate-400">Avançado</p>
              </div>
              <div className="rounded-lg bg-white/[0.03] px-2 py-2">
                <p className="font-display text-sm font-bold text-white">5 km</p>
                <p className="text-[10px] text-slate-400">Iniciante</p>
              </div>
              <div className="rounded-lg bg-white/[0.03] px-2 py-2">
                <p className="font-display text-sm font-bold text-slate-200">3 km</p>
                <p className="text-[10px] text-slate-400">Caminhada</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
