import { evento, numeros } from '../data/evento'

const iconesNumeros = [
  // Percursos
  <svg key="percursos" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
    <circle cx="6" cy="19" r="3" />
    <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
    <circle cx="18" cy="5" r="3" />
  </svg>,
  // Participantes
  <svg key="participantes" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
  // Hidratação
  <svg key="hidratacao" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>,
]

function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-[#060b19] px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <div className="h-1 w-12 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.5)]" aria-hidden="true" />
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sobre o evento
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg lg:col-span-7">
            {evento.sobre}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {numeros.map((item, idx) => (
            <div
              key={item.descricao}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-destaque/45 hover:shadow-[0_14px_34px_-12px_rgba(250,204,21,0.22)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-destaque/5 blur-2xl transition-opacity duration-300 group-hover:bg-destaque/15"
              />

              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-destaque/25 bg-destaque/10 text-destaque">
                  {iconesNumeros[idx]}
                </span>
                <span className="font-display text-xs font-semibold tracking-widest text-slate-500">
                  0{idx + 1}
                </span>
              </div>

              <p className="font-display mt-6 text-5xl font-bold tracking-tight text-destaque sm:text-6xl">
                {item.valor}
              </p>
              <p className="mt-2 text-base font-medium text-slate-300">{item.descricao}</p>

              <div
                aria-hidden="true"
                className="mt-5 h-px w-full bg-gradient-to-r from-destaque/40 via-white/10 to-transparent"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sobre
