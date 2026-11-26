import { percursos } from '../data/evento'
import CartaoAtracao from './CartaoAtracao'

function Atracoes() {
  return (
    <section
      id="percursos"
      className="scroll-mt-20 border-t border-white/5 bg-[#060b19] px-4 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="h-1 w-12 rounded-full bg-destaque" aria-hidden="true" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Percursos
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {percursos.map((percurso) => (
            <CartaoAtracao
              key={percurso.nome}
              nome={percurso.nome}
              nivel={percurso.nivel}
              descricao={percurso.descricao}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Atracoes
