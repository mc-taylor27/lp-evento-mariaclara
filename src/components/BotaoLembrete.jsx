import { useState } from "react";

function BotaoLembrete() {
  const [mensagem, setMensagem] = useState("");

  async function ativarLembrete() {
    if (!("Notification" in window)) {
      setMensagem("Este navegador não aceita notificações.");
      return;
    }

    const permissao = await Notification.requestPermission();

    if (permissao !== "granted") {
      setMensagem("Você não permitiu as notificações.");
      return;
    }

    const registro = await navigator.serviceWorker.ready;

    registro.showNotification("Nome do seu evento", {
      body: "Não se esqueça! O evento está chegando.",
      icon: "/icone-192.png",
    });

    setMensagem("Lembrete ativado!");
  }

  return (
    <>
      <button
        type="button"
        onClick={ativarLembrete}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 bg-transparent px-6 py-3.5 font-semibold text-white transition-all duration-200 hover:border-white/55 hover:bg-white/[0.06]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-4 w-4 text-destaque"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span>Me lembre do evento</span>
      </button>
      {mensagem && (
        <p role="status" className="basis-full text-sm font-medium text-destaque">
          {mensagem}
        </p>
      )}
    </>
  );
}

export default BotaoLembrete;
