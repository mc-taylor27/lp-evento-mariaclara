import { programacao } from '../data/evento'

function Programacao() {
  return (
    <section
      id="programacao"
      className="scroll-mt-20 relative overflow-hidden border-t border-white/5 bg-[#0f172a]/70 px-4 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 90% 20%, rgba(30, 58, 138, 0.25), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="h-1 w-12 rounded-full bg-destaque" aria-hidden="true" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Programação
        </h2>

        <div className="relative mt-10 pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-px bg-gradient-to-b from-destaque/80 via-[#1e3a8a] to-white/10 sm:left-3"
          />

          <ul className="space-y-4">
            {programacao.map((item) => (
              <li key={item.horario} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-[27px] h-3 w-3 -translate-y-1/2 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.9)] ring-4 ring-[#0b1224] sm:-left-[33px]"
                />
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#060b19]/80 px-5 py-4 backdrop-blur-sm transition-colors duration-200 hover:border-destaque/40 sm:gap-5">
                  <span className="inline-block min-w-[4.5rem] rounded-md border border-destaque/30 bg-destaque/10 px-3 py-1 text-center text-sm font-bold tracking-wide text-destaque">
                    {item.horario}
                  </span>
                  <span className="text-base font-medium text-slate-100 sm:text-lg">
                    {item.atividade}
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
