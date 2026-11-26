import { useState } from 'react'
import { perguntas } from '../data/evento.js'

function PerguntasFrequentes() {
  const [abertaId, setAbertaId] = useState(null)

  function alternar(id) {
    setAbertaId((atual) => (atual === id ? null : id))
  }

  return (
    <section
      id="duvidas"
      className="scroll-mt-20 border-t border-white/5 bg-[#0f172a]/70 px-4 py-24 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="h-1 w-12 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.5)]" aria-hidden="true" />
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Perguntas frequentes
          </h2>

          <div
            aria-hidden="true"
            className="mt-8 hidden h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-[#060b19]/70 text-destaque shadow-inner lg:inline-flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-8 w-8">
              <circle cx="12" cy="12" r="9" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <circle cx="12" cy="17" r=".5" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {perguntas.map((item) => {
            const estaAberta = abertaId === item.id

            return (
              <div
                key={item.id}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-200 ${
                  estaAberta
                    ? 'border-destaque/50 bg-[#060b19]/95 shadow-[0_10px_30px_-15px_rgba(250,204,21,0.28)]'
                    : 'border-white/10 bg-[#060b19]/65 hover:border-white/25'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 transition-colors duration-200 ${
                    estaAberta ? 'bg-destaque' : 'bg-transparent'
                  }`}
                />
                <h3>
                  <button
                    type="button"
                    aria-expanded={estaAberta}
                    aria-controls={item.id}
                    onClick={() => alternar(item.id)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-white transition-colors hover:text-destaque sm:text-lg"
                  >
                    <span>{item.pergunta}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        estaAberta
                          ? 'rotate-45 border-destaque bg-destaque text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                          : 'border-destaque/35 bg-destaque/10 text-destaque'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={item.id}
                  hidden={!estaAberta}
                  className="border-t border-white/10 px-6 py-5 text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  <p>{item.resposta}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PerguntasFrequentes
