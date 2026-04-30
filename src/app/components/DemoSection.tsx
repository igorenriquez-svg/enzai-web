import { ArrowRight, Play, Calendar } from "lucide-react";
import demoVideo from "../../assets/demo.mp4";
import fotoPoster from "../../assets/fotoposter.png";

export function DemoSection() {
  return (
    <section className="py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
            Ve cómo funciona en acción
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conversaciones naturales que convierten visitantes en clientes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* TEXTO */}
          <div className="order-2 md:order-1">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl mb-4">Respuestas inteligentes</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Nuestra IA entiende el contexto, responde de forma natural y guía a tus clientes hacia la conversión.
                </p>
              </div>

              <div>
                <h3 className="text-3xl mb-4">Siempre disponible</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  24 horas al día, 7 días a la semana. Nunca pierdas un cliente por no estar disponible.
                </p>
              </div>

              {/* CTA DEMO */}
              <div className="pt-4">
                <a
                  href="/demo"
                  className="group inline-flex bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Probar demo en vivo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* CTA CAL.COM */}
              <div>
                <button
                  data-cal-link="igor-enriquez-zamora-gtwkaq/30min"
                  data-cal-namespace="30min"
                  data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  Agendar una demo personalizada
                </button>
              </div>
            </div>
          </div>

          {/* VIDEO */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute w-[320px] h-[520px] bg-blue-500/20 blur-3xl rounded-full" />

              <a
                href="/demo"
                aria-label="Probar demo en vivo"
                className="group relative block w-[285px] md:w-[335px] aspect-[9/19.5] rounded-[3.2rem] bg-black p-[10px] shadow-[0_45px_120px_rgba(37,99,235,0.35)] ring-1 ring-black/10 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_55px_140px_rgba(37,99,235,0.45)]"
              >
                <div className="relative w-full h-full overflow-hidden rounded-[2.55rem] bg-black">
                  <video
                    src={demoVideo}
                    poster={fotoPoster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-white/10 rounded-[2.55rem] pointer-events-none" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-5 py-3 shadow-xl">
                      <Play className="w-5 h-5 text-blue-600 fill-blue-600" />
                      <span className="text-sm text-gray-900">
                        Probar demo
                      </span>
                    </div>
                  </div>
                </div>
              </a>

              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}