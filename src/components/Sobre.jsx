import { evento, numeros } from '../data/evento'

function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-[#060b19] px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="h-1 w-12 rounded-full bg-destaque" aria-hidden="true" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Sobre o evento
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {evento.sobre}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {numeros.map((item) => (
            <div
              key={item.descricao}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur-sm transition-colors duration-200 hover:border-destaque/40 hover:bg-white/[0.05]"
            >
              <p className="text-4xl font-extrabold tracking-tight text-destaque sm:text-5xl">
                {item.valor}
              </p>
              <p className="mt-2 font-medium text-slate-300">{item.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sobre
