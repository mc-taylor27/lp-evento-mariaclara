import { useEffect, useRef } from "react";

const dados = [
  { rotulo: "Caminhada 3k", valor: 95 },
  { rotulo: "Corrida 5k", valor: 180 },
  { rotulo: "Corrida 10k", valor: 110 },
];

const totalInscritos = dados.reduce((soma, item) => soma + item.valor, 0);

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
    const width = 680;
    const height = 216;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const maior = Math.max(...dados.map((d) => d.valor));
    const barX = 148;
    const trackWidth = 456;
    const barHeight = 24;

    // Linhas de grade verticais estilo telemetria esportiva
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1].forEach((fator) => {
      const gx = barX + trackWidth * fator;
      ctx.beginPath();
      ctx.moveTo(gx, 12);
      ctx.lineTo(gx, height - 16);
      ctx.stroke();
    });
    ctx.restore();

    dados.forEach((item, i) => {
      const largura = (item.valor / maior) * trackWidth;
      const y = 26 + i * 62;

      // Trilha escura
      ctx.save();
      drawRoundedRect(ctx, barX, y, trackWidth, barHeight, 12);
      ctx.fillStyle = "rgba(6, 11, 25, 0.92)";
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

      drawRoundedRect(ctx, barX, y, largura, barHeight, 12);
      ctx.shadowColor = "rgba(250, 204, 21, 0.35)";
      ctx.shadowBlur = 14;
      ctx.fillStyle = gradiente;
      ctx.fill();
      ctx.restore();

      // Ponto luminoso na extremidade da barra
      ctx.save();
      ctx.beginPath();
      ctx.arc(barX + largura - 10, y + barHeight / 2, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#fef08a";
      ctx.shadowColor = "#facc15";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();

      // Rótulo do percurso
      ctx.fillStyle = "#e2e8f0";
      ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textBaseline = "middle";
      ctx.fillText(item.rotulo, 4, y + barHeight / 2);

      // Valor de inscritos
      ctx.fillStyle = "#facc15";
      ctx.font = '700 16px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(String(item.valor), barX + trackWidth + 18, y + barHeight / 2);
    });
  }, []);

  return (
    <section className="border-t border-white/5 bg-[#060b19] px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="h-1 w-12 rounded-full bg-destaque shadow-[0_0_12px_rgba(250,204,21,0.5)]" aria-hidden="true" />
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Inscritos por Percurso
        </h2>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f172a]/85 to-[#080e1f]/95 shadow-2xl backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-widest text-slate-400 uppercase">
              <span className="h-2 w-2 rounded-full bg-destaque shadow-[0_0_10px_#facc15]" aria-hidden="true" />
              <span>Painel do Evento</span>
            </div>
            <div className="font-display text-sm font-bold text-slate-200">
              Total: <span className="text-destaque">{totalInscritos}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <canvas
              ref={canvasRef}
              width={680}
              height={216}
              role="img"
              aria-label="Gráfico de barras mostrando 95 inscritos na Caminhada 3k, 180 na Corrida 5k e 110 na Corrida 10k"
              className="w-full max-w-[680px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Grafico;
