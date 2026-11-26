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
      className="scroll-mt-20 border-t border-white/5 bg-[#0f172a]/70 px-4 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="h-1 w-12 rounded-full bg-destaque" aria-hidden="true" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Perguntas frequentes
        </h2>

        <div className="mt-10 space-y-4">
          {perguntas.map((item) => {
            const estaAberta = abertaId === item.id

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors duration-200 ${
                  estaAberta
                    ? 'border-destaque/40 bg-[#060b19]/90'
                    : 'border-white/10 bg-[#060b19]/60 hover:border-white/20'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={estaAberta}
                    aria-controls={item.id}
                    onClick={() => alternar(item.id)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-base font-bold text-white transition-colors hover:text-destaque sm:text-lg"
                  >
                    <span>{item.pergunta}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-destaque/30 bg-destaque/10 text-lg font-extrabold text-destaque"
                    >
                      {estaAberta ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                <div
                  id={item.id}
                  hidden={!estaAberta}
                  className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-slate-300 sm:text-base"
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
