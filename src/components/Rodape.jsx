import { evento } from '../data/evento'

function Rodape() {
  return (
    <footer className="relative border-t border-white/10 bg-[#060b19] px-4 py-12 text-center text-white sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-destaque/45 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <p className="font-display inline-flex items-center gap-2 text-lg font-bold text-destaque">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-destaque shadow-[0_0_8px_#facc15]"
          />
          {evento.nome}
        </p>
        <p className="mt-2 text-sm text-slate-300">{evento.local}</p>
        <p className="mt-5 text-xs text-slate-500">
          Evento fictício criado para fins didáticos
        </p>
      </div>
    </footer>
  )
}

export default Rodape
