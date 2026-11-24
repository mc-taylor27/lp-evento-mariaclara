import { useEffect, useRef } from "react";

const dados = [
  { rotulo: "Caminhada 3k", valor: 95 },
  { rotulo: "Corrida 5k", valor: 180 },
  { rotulo: "Corrida 10k", valor: 110 },
];

function Grafico() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    const maior = Math.max(...dados.map((d) => d.valor));

    ctx.clearRect(0, 0, 380, 170);
    ctx.font = "14px sans-serif";

    dados.forEach((item, i) => {
      const largura = (item.valor / maior) * 220;
      const y = 20 + i * 50;

      ctx.fillStyle = "#1e3a8a";
      ctx.fillRect(110, y, largura, 25);

      ctx.fillStyle = "#1f2937";
      ctx.fillText(item.rotulo, 10, y + 17);

      ctx.fillText(item.valor, 110 + largura + 8, y + 17);
    });
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-3xl font-bold text-primaria">Inscritos por Percurso</h2>
      <canvas
        ref={canvasRef}
        width={380}
        height={170}
        role="img"
        aria-label="Gráfico de barras mostrando 95 inscritos na Caminhada 3k, 180 na Corrida 5k e 110 na Corrida 10k"
        className="mt-6 max-w-full"
      />
    </section>
  );
}

export default Grafico;
