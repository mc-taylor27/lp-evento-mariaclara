import { evento } from '../data/evento'
import BotaoLembrete from './BotaoLembrete'

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#060b19] px-4 pt-32 pb-20 text-white sm:pt-36 sm:pb-28">
      {/* Degradê radial principal e atmosfera de luzes urbanas noturnas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(30, 58, 138, 0.72), rgba(15, 23, 42, 0.35) 55%, transparent 82%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#1e3a8a]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/6 bottom-0 h-56 w-56 rounded-full bg-destaque/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 35%, rgba(250, 204, 21, 0.28) 0, transparent 2px), radial-gradient(circle at 78% 28%, rgba(250, 204, 21, 0.22) 0, transparent 2.5px), radial-gradient(circle at 86% 68%, rgba(96, 165, 250, 0.28) 0, transparent 2px), radial-gradient(circle at 64% 78%, rgba(250, 204, 21, 0.2) 0, transparent 1.5px), radial-gradient(circle at 32% 72%, rgba(96, 165, 250, 0.22) 0, transparent 2px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-destaque/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          {evento.nome}
        </h1>
        <p className="mt-4 text-xl font-semibold text-destaque sm:text-2xl">
          {evento.slogan}
        </p>

        <div className="mt-6 space-y-2 text-base text-slate-300">
          <p className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4 shrink-0 text-destaque"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>{evento.data}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4 shrink-0 text-destaque"
            >
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.5" />
            </svg>
            <span>{evento.local}</span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#inscricao"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-destaque px-6 py-3 font-bold text-slate-950 shadow-[0_0_25px_rgba(250,204,21,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-[0_0_35px_rgba(250,204,21,0.55)]"
          >
            Garantir minha inscrição
          </a>
          <BotaoLembrete />
        </div>
      </div>
    </section>
  )
}

export default Hero
