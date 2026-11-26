import { evento } from '../data/evento'

function Cabecalho() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#060b19]/80 text-white backdrop-blur-md">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-destaque focus:px-4 focus:py-3 focus:font-bold focus:text-slate-950"
      >
        Pular para o conteúdo
      </a>

      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
        <span className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-destaque">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-destaque shadow-[0_0_10px_#facc15]"
          />
          {evento.nome}
        </span>
        <nav aria-label="Menu principal" className="flex flex-wrap gap-1 sm:gap-2">
          <a
            href="#sobre"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:text-destaque"
          >
            Sobre
          </a>
          <a
            href="#programacao"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:text-destaque"
          >
            Programação
          </a>
          <a
            href="#percursos"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:text-destaque"
          >
            Percursos
          </a>
          <a
            href="#duvidas"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:text-destaque"
          >
            Dúvidas
          </a>
          <a
            href="#inscricao"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:text-destaque"
          >
            Inscrição
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
