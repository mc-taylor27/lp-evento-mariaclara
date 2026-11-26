import { evento } from '../data/evento'

function Cabecalho() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#060b19]/75 text-white backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-destaque/50 to-transparent"
      />
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-destaque focus:px-4 focus:py-3 focus:font-bold focus:text-slate-950"
      >
        Pular para o conteúdo
      </a>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="group inline-flex items-center gap-3 text-base font-bold tracking-tight text-white transition-colors hover:text-destaque sm:text-lg"
        >
          <span className="relative flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destaque opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-destaque shadow-[0_0_12px_#facc15]" />
          </span>
          <span className="font-display tracking-tight">
            <span className="text-white">{evento.nome.replace(' OC', '')}</span>{' '}
            <span className="text-destaque">OC</span>
          </span>
        </a>

        <nav aria-label="Menu principal" className="flex flex-wrap items-center gap-1 sm:gap-2">
          <a
            href="#sobre"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-300 transition-colors hover:text-destaque"
          >
            Sobre
          </a>
          <a
            href="#programacao"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-300 transition-colors hover:text-destaque"
          >
            Programação
          </a>
          <a
            href="#percursos"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-300 transition-colors hover:text-destaque"
          >
            Percursos
          </a>
          <a
            href="#duvidas"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-300 transition-colors hover:text-destaque"
          >
            Dúvidas
          </a>
          <a
            href="#inscricao"
            className="ml-1 inline-flex min-h-11 items-center rounded-full border border-destaque/40 bg-destaque/10 px-4 text-sm font-semibold text-destaque transition-all duration-200 hover:border-destaque hover:bg-destaque hover:text-slate-950 hover:shadow-[0_0_20px_rgba(250,204,21,0.35)]"
          >
            Inscrição
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
