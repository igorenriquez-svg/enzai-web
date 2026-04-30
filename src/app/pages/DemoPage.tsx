import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Ship,
  Activity,
  Dumbbell,
  Calendar,
  MessageCircle,
} from "lucide-react";
import logoEnzai from "../../assets/logo-enzai.png";

type DemoKey = "fisio" | "barcos" | "aventura";

const themeConfig = {
  colors: {
    primary: "#6366F1",
    accent: "#6366F1",
    sendButton: "#6366F1",
    sendButtonHover: "#4F46E5",
    text: "#111827",
    textSecondary: "#6B7280",
    background: "#FFFFFF",
    backgroundChat: "#F9FAFB",
    userMessageBg: "rgba(99,102,241,0.10)",
    userMessageText: "#4F46E5",
    agentMessageBg: "#F3F4F6",
    agentMessageText: "#111827",
    border: "#E5E7EB",
    hover: "rgba(99,102,241,0.08)",
    timestamp: "#9CA3AF",
    icon: "#6B7280",
    inputBackground: "#FFFFFF",
    inputPlaceholder: "#9CA3AF",
  },
  spacing: {
    borderRadius: "16px",
    messageBorderRadius: "12px",
  },
};

const demos = {
  fisio: {
    title: "Fisioterapia",
    subtitle: "Agenda citas, responde dudas y filtra pacientes automáticamente.",
    icon: Dumbbell,
    id: "608VmBI9at5RXA3ac-6xC",
  },
  barcos: {
    title: "Embarcaciones",
    subtitle: "Gestiona disponibilidad, precios, reservas y preguntas frecuentes.",
    icon: Ship,
    id: "77fbd634-5027-4510-83d8-3b7aa18b8c29",
  },
  aventura: {
    title: "Aventura",
    subtitle: "Recomienda actividades, explica requisitos y lleva al usuario a reservar.",
    icon: Activity,
    id: "d44dbd9e-c54f-470d-a075-7cab3f7db916",
  },
};

export function DemoPage() {
  const params = new URLSearchParams(window.location.search);
  const initialBot = params.get("bot") as DemoKey | null;

  const [selected, setSelected] = useState<DemoKey>(
    initialBot && demos[initialBot] ? initialBot : "barcos"
  );

  const chatBoxRef = useRef<HTMLDivElement | null>(null);
  const SelectedIcon = demos[selected].icon;

  const loadBot = (botId: string) => {
    document
      .querySelectorAll('script[data-builderbot-chat]')
      .forEach((el) => el.remove());

    document
      .querySelectorAll(
        '[id*="builderbot"], [class*="builderbot"], iframe[src*="builderbot"]'
      )
      .forEach((el) => el.remove());

    const script = document.createElement("script");
    script.src = "https://cdn.builderbot.cloud/sdk.umd.js";
    script.async = true;

    script.setAttribute("data-builderbot-chat", "");
    script.setAttribute("data-id", botId);
    script.setAttribute("data-company", "ENZAI");
    script.setAttribute("data-avatar-initials", "EA");
    script.setAttribute("data-theme-config", JSON.stringify(themeConfig));

    script.onload = () => {
      setTimeout(() => {
        const tryOpen = (attempts = 0) => {
          if (attempts > 12) return;

          const candidates = document.querySelectorAll(
            'button, [role="button"], [aria-label*="chat"], [aria-label*="Chat"], [aria-label*="mensaje"], [class*="chat"], [class*="widget"], [class*="builderbot"]'
          );

          for (const candidate of candidates) {
            const element = candidate as HTMLElement;
            const text = element.innerText?.toLowerCase() || "";
            const aria = element.getAttribute("aria-label")?.toLowerCase() || "";
            const className = element.className?.toString().toLowerCase() || "";

            if (
              text.includes("chat") ||
              text.includes("mensaje") ||
              aria.includes("chat") ||
              aria.includes("mensaje") ||
              className.includes("chat") ||
              className.includes("builderbot")
            ) {
              element.click();
              return;
            }
          }

          setTimeout(() => tryOpen(attempts + 1), 500);
        };

        tryOpen();
      }, 1200);
    };

    document.body.appendChild(script);
  };

  const handleSelectDemo = (key: DemoKey) => {
    window.location.href = `/demo?bot=${key}`;
  };

  useEffect(() => {
    loadBot(demos[selected].id);

    setTimeout(() => {
      chatBoxRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 300);
  }, [selected]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50/40 to-white px-6 py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-16">
          <a href="/" aria-label="Volver al inicio">
            <img
              src={logoEnzai}
              alt="ENZAI"
              className="h-[70px] md:h-[90px] w-auto object-contain"
            />
          </a>

          <button
            data-cal-link="igor-enriquez-zamora-gtwkaq/30min"
            data-cal-namespace="30min"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            className="hidden sm:inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Calendar className="w-5 h-5" />
            Agendar llamada
          </button>
        </header>

        <section className="text-center max-w-4xl mx-auto mb-14">
          <div className="inline-flex items-center rounded-full border border-blue-100 bg-white px-4 py-2 text-sm text-blue-600 shadow-sm mb-6">
            Demos interactivas por sector
          </div>

          <h1 className="text-5xl md:text-7xl tracking-tight mb-6 leading-[0.95]">
            Prueba una demo real
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              antes de agendar una llamada
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Elige un sector y prueba cómo respondería un asistente IA diseñado
            para convertir conversaciones en clientes.
          </p>
        </section>

        <section className="grid lg:grid-cols-[420px_1fr] gap-8 items-start">
          <div className="space-y-4">
            {(Object.keys(demos) as DemoKey[]).map((key) => {
              const demo = demos[key];
              const Icon = demo.icon;
              const isActive = selected === key;

              return (
                <button
                  key={key}
                  onClick={() => handleSelectDemo(key)}
                  className={`w-full text-left rounded-3xl border p-6 transition-all duration-300 ${
                    isActive
                      ? "bg-white border-blue-200 shadow-xl shadow-blue-100/70"
                      : "bg-white/70 border-gray-100 hover:bg-white hover:shadow-lg"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-xl mb-2">{demo.title}</h3>
                      <p className="text-gray-600 leading-relaxed">
                        {demo.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="rounded-3xl bg-gray-900 text-white p-6 mt-6">
              <p className="text-lg mb-2">¿Quieres uno para tu negocio?</p>
              <p className="text-gray-300 mb-5">
                Te enseñamos cómo se aplicaría a tu caso concreto.
              </p>

              <button
                data-cal-link="igor-enriquez-zamora-gtwkaq/30min"
                data-cal-namespace="30min"
                data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-full hover:bg-gray-100 transition-colors"
              >
                Agendar llamada
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={chatBoxRef} className="relative scroll-mt-8">
            <div className="absolute -top-10 right-10 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full" />

            <div className="relative bg-white border border-gray-100 rounded-[2rem] shadow-2xl shadow-blue-100/60 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
                    <SelectedIcon className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Demo seleccionada</p>
                    <h2 className="text-xl">{demos[selected].title}</h2>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Online
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="min-h-[560px] rounded-[1.5rem] bg-gray-50 border border-gray-100 flex items-center justify-center text-center p-8 relative overflow-hidden">
                  <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-blue-500/10 blur-3xl rounded-full" />

                  <div className="relative max-w-md mx-auto">
                    <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-200">
                      <MessageCircle className="w-8 h-8" />
                    </div>

                    <p className="text-2xl mb-3">
                      Chat activo: {demos[selected].title}
                    </p>

                    <p className="text-gray-500 max-w-sm mx-auto mb-6">
                      El asistente aparece como burbuja abajo a la derecha. Haz
                      clic ahí para probar la conversación real.
                    </p>

                    <div className="inline-flex items-center gap-2 rounded-full bg-white border border-blue-100 px-5 py-3 text-blue-600 shadow-sm">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                      </span>
                      Busca la burbuja del chat abajo a la derecha
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block fixed bottom-24 right-8 z-40 pointer-events-none">
              <div className="bg-white border border-blue-100 shadow-xl rounded-2xl px-5 py-4 text-sm text-gray-700 max-w-[240px]">
                <p className="font-medium text-gray-900 mb-1">
                  Prueba el bot aquí 👇
                </p>
                <p className="text-gray-500">
                  Abre la burbuja azul para hablar con la demo.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}