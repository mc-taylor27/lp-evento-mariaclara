import { useState } from 'react'
import { ingressos } from '../data/evento'

function Inscricao() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [ingresso, setIngresso] = useState(ingressos[0])
  const [enviado, setEnviado] = useState(false)

  function enviar(e) {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <section
      id="inscricao"
      className="scroll-mt-20 relative overflow-hidden border-t border-white/5 bg-[#0f172a]/70 px-4 py-24 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 60% at 50% 50%, rgba(30, 58, 138, 0.45), transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-destaque/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-xl">
        <div className="text-center">
          <div className="mx-auto h-1 w-12 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.5)]" aria-hidden="true" />
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Inscrição
          </h2>
        </div>

        {enviado ? (
          <div
            role="status"
            className="mt-10 rounded-2xl border border-destaque/55 bg-[#060b19]/80 p-7 text-slate-200 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-9"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-destaque/40 bg-destaque/15 text-destaque">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              <p className="font-display text-xl font-bold text-destaque">Inscrição confirmada!</p>
            </div>
            <p className="mt-4 leading-relaxed">
              Obrigado, <strong className="text-white">{nome}</strong>. Sua vaga na modalidade{' '}
              <strong className="text-white">{ingresso}</strong> está garantida. Enviamos os detalhes
              para <strong className="text-white">{email}</strong>.
            </p>
          </div>
        ) : (
          <form
            onSubmit={enviar}
            className="relative mt-10 space-y-5 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.045] p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-destaque/60 to-transparent"
            />

            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Nome completo</span>
              <div className="relative mt-1.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-500"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  type="text"
                  name="nome"
                  autoComplete="name"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="block min-h-11 w-full rounded-xl border border-white/15 bg-[#060b19]/85 pr-3.5 pl-10 text-white placeholder:text-slate-500 transition-colors focus:border-destaque focus:ring-1 focus:ring-destaque focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-200">E-mail</span>
              <div className="relative mt-1.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-500"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 6L2 7" />
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block min-h-11 w-full rounded-xl border border-white/15 bg-[#060b19]/85 pr-3.5 pl-10 text-white placeholder:text-slate-500 transition-colors focus:border-destaque focus:ring-1 focus:ring-destaque focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Modalidade / Ingresso</span>
              <div className="relative mt-1.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-500"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  </svg>
                </span>
                <select
                  value={ingresso}
                  onChange={(e) => setIngresso(e.target.value)}
                  className="block min-h-11 w-full appearance-none rounded-xl border border-white/15 bg-[#060b19] pr-10 pl-10 text-white transition-colors focus:border-destaque focus:ring-1 focus:ring-destaque focus:outline-none"
                >
                  {ingressos.map((opcao) => (
                    <option key={opcao} value={opcao} className="bg-[#060b19] text-white">
                      {opcao}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-destaque"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4 w-4">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </div>
            </label>

            <button
              type="submit"
              className="group mt-3 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-destaque px-6 py-3.5 font-bold text-slate-950 shadow-[0_0_28px_rgba(250,204,21,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-[0_0_38px_rgba(250,204,21,0.55)]"
            >
              <span>Confirmar inscrição</span>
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
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Inscricao
