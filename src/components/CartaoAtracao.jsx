function CartaoAtracao({ nome, nivel, descricao }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f172a]/90 to-[#060b19] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-destaque hover:shadow-[0_12px_30px_-10px_rgba(250,204,21,0.3)]">
      <span className="inline-block self-start rounded-full border border-destaque/30 bg-destaque/10 px-3 py-1 text-xs font-bold tracking-wide text-destaque">
        {nivel}
      </span>
      <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:text-destaque">
        {nome}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">{descricao}</p>
    </article>
  )
}

export default CartaoAtracao
