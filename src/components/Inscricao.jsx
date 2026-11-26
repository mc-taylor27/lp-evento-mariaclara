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
      className="scroll-mt-20 relative overflow-hidden border-t border-white/5 bg-[#0f172a]/70 px-4 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 60% at 50% 50%, rgba(30, 58, 138, 0.35), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-xl">
        <div className="text-center">
          <div className="mx-auto h-1 w-12 rounded-full bg-destaque" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Inscrição
          </h2>
        </div>

        {enviado ? (
          <div
            role="status"
            className="mt-10 rounded-2xl border border-destaque/50 bg-white/[0.05] p-6 text-slate-200 shadow-2xl backdrop-blur-md sm:p-8"
          >
            <p className="text-xl font-bold text-destaque">Inscrição confirmada!</p>
            <p className="mt-3 leading-relaxed">
              Obrigado, <strong className="text-white">{nome}</strong>. Sua vaga na modalidade{' '}
              <strong className="text-white">{ingresso}</strong> está garantida. Enviamos os detalhes
              para <strong className="text-white">{email}</strong>.
            </p>
          </div>
        ) : (
          <form
            onSubmit={enviar}
            className="mt-10 space-y-5 rounded-2xl border border-white/15 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-md sm:p-8"
          >
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Nome completo</span>
              <input
                type="text"
                name="nome"
                autoComplete="name"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-white/15 bg-[#060b19]/85 px-3.5 text-white placeholder:text-slate-500 transition-colors focus:border-destaque focus:ring-1 focus:ring-destaque focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-200">E-mail</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-white/15 bg-[#060b19]/85 px-3.5 text-white placeholder:text-slate-500 transition-colors focus:border-destaque focus:ring-1 focus:ring-destaque focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Modalidade / Ingresso</span>
              <select
                value={ingresso}
                onChange={(e) => setIngresso(e.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-white/15 bg-[#060b19] px-3.5 text-white transition-colors focus:border-destaque focus:ring-1 focus:ring-destaque focus:outline-none"
              >
                {ingressos.map((opcao) => (
                  <option key={opcao} value={opcao} className="bg-[#060b19] text-white">
                    {opcao}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="mt-2 min-h-11 w-full cursor-pointer rounded-lg bg-destaque px-6 py-3.5 font-bold text-slate-950 shadow-[0_0_24px_rgba(250,204,21,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-[0_0_32px_rgba(250,204,21,0.5)]"
            >
              Confirmar inscrição
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Inscricao
