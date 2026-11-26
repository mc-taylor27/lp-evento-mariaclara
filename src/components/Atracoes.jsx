import { percursos } from '../data/evento'
import CartaoAtracao from './CartaoAtracao'

function Atracoes() {
  return (
    <section
      id="percursos"
      className="scroll-mt-20 relative border-t border-white/5 bg-[#060b19] px-4 py-24 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 45% at 15% 80%, rgba(30, 58, 138, 0.22), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="h-1 w-12 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.5)]" aria-hidden="true" />
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Percursos
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
