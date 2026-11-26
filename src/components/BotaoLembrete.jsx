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
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-transparent px-6 py-3 font-semibold text-white transition-all duration-200 hover:border-white/50 hover:bg-white/5"
      >
        Me lembre do evento
      </button>
      {mensagem && (
        <p role="status" className="basis-full text-sm text-destaque">
          {mensagem}
        </p>
      )}
    </>
  );
}

export default BotaoLembrete;
