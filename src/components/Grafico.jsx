import { useEffect, useRef } from "react";

const dados = [
  { rotulo: "Caminhada 3k", valor: 95 },
  { rotulo: "Corrida 5k", valor: 180 },
  { rotulo: "Corrida 10k", valor: 110 },
];

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function Grafico() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = 600;
    const height = 200;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const maior = Math.max(...dados.map((d) => d.valor));
    const barX = 140;
    const trackWidth = 390;
    const barHeight = 22;

    dados.forEach((item, i) => {
      const largura = (item.valor / maior) * trackWidth;
      const y = 26 + i * 58;

      // Trilha escura do dashboard esportivo
      ctx.save();
      drawRoundedRect(ctx, barX, y, trackWidth, barHeight, 11);
      ctx.fillStyle = "rgba(6, 11, 25, 0.9)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Barra preenchida com degradê de #1e3a8a para #facc15
      ctx.save();
      const gradiente = ctx.createLinearGradient(barX, 0, barX + trackWidth, 0);
      gradiente.addColorStop(0, "#1e3a8a");
      gradiente.addColorStop(0.55, "#3b82f6");
      gradiente.addColorStop(1, "#facc15");

      drawRoundedRect(ctx, barX, y, largura, barHeight, 11);
      ctx.shadowColor = "rgba(250, 204, 21, 0.3)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = gradiente;
      ctx.fill();
      ctx.restore();

      // Rótulo do percurso
      ctx.fillStyle = "#e2e8f0";
      ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textBaseline = "middle";
      ctx.fillText(item.rotulo, 4, y + barHeight / 2);

      // Valor de inscritos
      ctx.fillStyle = "#facc15";
      ctx.font = '700 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(String(item.valor), barX + trackWidth + 16, y + barHeight / 2);
    });
  }, []);

  return (
    <section className="border-t border-white/5 bg-[#060b19] px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="h-1 w-12 rounded-full bg-destaque" aria-hidden="true" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Inscritos por Percurso
        </h2>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <canvas
            ref={canvasRef}
            width={600}
            height={200}
            role="img"
            aria-label="Gráfico de barras mostrando 95 inscritos na Caminhada 3k, 180 na Corrida 5k e 110 na Corrida 10k"
            className="w-full max-w-[600px]"
          />
        </div>
      </div>
    </section>
  );
}

export default Grafico;
