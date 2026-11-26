function tracoPercurso(nome) {
  if (nome.includes('10 km')) {
    return 'M2 20 L12 18 L22 8 L32 16 L42 6 L54 18 L62 16'
  }
  if (nome.includes('5 km')) {
    return 'M2 16 L62 16'
  }
  if (nome.includes('Caminhada')) {
    return 'M2 17 Q17 11 32 16 T62 14'
  }
  return 'M2 18 Q12 10 22 16 T42 12 T62 15'
}

function CartaoAtracao({ nome, nivel, descricao }) {
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f172a]/95 via-[#0b1224] to-[#060b19] p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-destaque hover:shadow-[0_18px_40px_-12px_rgba(250,204,21,0.3)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -right-14 h-32 w-32 rounded-full bg-[#1e3a8a]/25 blur-2xl transition-colors duration-300 group-hover:bg-destaque/15"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block rounded-full border border-destaque/35 bg-destaque/10 px-3 py-1 text-xs font-bold tracking-wide text-destaque">
            {nivel}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 24"
            fill="none"
            className="h-6 w-16 text-slate-600 transition-colors duration-300 group-hover:text-destaque"
          >
            <path
              d={tracoPercurso(nome)}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="font-display mt-5 text-3xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-destaque">
          {nome}
        </h3>

        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-sm leading-relaxed text-slate-300">{descricao}</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-6 h-0.5 w-10 rounded-full bg-white/15 transition-all duration-300 group-hover:w-full group-hover:bg-destaque group-hover:shadow-[0_0_10px_rgba(250,204,21,0.6)]"
      />
    </article>
  )
}

export default CartaoAtracao
