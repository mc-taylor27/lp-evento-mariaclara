import { programacao } from '../data/evento'

function iconeEtapa(horario) {
  if (horario === '16h') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
      </svg>
    )
  }
  if (horario === '18h30') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    )
  }
  if (horario === '21h') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  )
}

function Programacao() {
  return (
    <section
      id="programacao"
      className="scroll-mt-20 relative overflow-hidden border-t border-white/5 bg-[#0f172a]/70 px-4 py-24 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 88% 20%, rgba(30, 58, 138, 0.28), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="h-1 w-12 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.5)]" aria-hidden="true" />
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Programação
        </h2>

        <div className="relative mt-12 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-0.5 bg-gradient-to-b from-destaque via-[#3b82f6]/60 to-transparent shadow-[0_0_12px_rgba(250,204,21,0.35)] sm:left-3.5"
          />

          <ul className="space-y-4">
            {programacao.map((item) => (
              <li key={item.horario} className="group relative flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-[27px] h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#060b19] bg-destaque shadow-[0_0_14px_rgba(250,204,21,0.95)] ring-4 ring-[#0f172a] transition-transform duration-200 group-hover:scale-125 sm:-left-[39px]"
                />
                <span
                  aria-hidden="true"
                  className="hidden h-px w-6 shrink-0 bg-gradient-to-r from-destaque/50 to-white/10 sm:block"
                />

                <div className="flex flex-1 flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-gradient-to-r from-[#060b19]/90 to-[#0b1328]/80 px-5 py-4 backdrop-blur-sm transition-all duration-200 group-hover:border-destaque/45 group-hover:bg-[#060b19]">
                  <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                    <span className="font-display inline-block min-w-[4.75rem] rounded-lg border border-destaque/35 bg-destaque/10 px-3 py-1.5 text-center text-sm font-bold tracking-wide text-destaque shadow-[0_0_15px_rgba(250,204,21,0.12)]">
                      {item.horario}
                    </span>
                    <span className="text-base font-medium text-slate-100 sm:text-lg">
                      {item.atividade}
                    </span>
                  </div>

                  <span className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors duration-200 group-hover:border-destaque/30 group-hover:text-destaque sm:inline-flex">
                    {iconeEtapa(item.horario)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Programacao
