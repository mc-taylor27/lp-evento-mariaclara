import { evento } from '../data/evento'

function Rodape() {
  return (
    <footer className="border-t border-white/10 bg-[#060b19] px-4 py-10 text-center text-white">
      <p className="font-bold text-destaque">{evento.nome}</p>
      <p className="mt-1.5 text-sm text-slate-300">{evento.local}</p>
      <p className="mt-4 text-xs text-slate-500">
        Evento fictício criado para fins didáticos
      </p>
    </footer>
  )
}

export default Rodape
