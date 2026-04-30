import { ArrowRight, Calendar } from "lucide-react";
import logoEnzai from "../../assets/logo-enzai.png";
import fotoDemo from "../../assets/fotodemo.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden flex items-center justify-center px-6 py-20">
      <div className="absolute top-24 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-left">
          <div className="mb-4 flex justify-center lg:justify-start">
            <img
              src={logoEnzai}
              alt="ENZAI"
              className="h-[90px] md:h-[110px] lg:h-[130px] w-auto object-contain"
            />
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8 leading-[0.95]">
            Convierte tu WhatsApp
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              en una máquina de cerrar clientes
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Responde al instante, capta leads y agenda citas automáticamente sin que tu equipo pierda tiempo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            {/* CTA DEMO */}
            <a
              href="/demo"
              className="group bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              Ver demo en vivo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* CTA CAL.COM (MODAL) */}
            <button
              data-cal-link="igor-enriquez-zamora-gtwkaq/30min"
              data-cal-namespace="30min"
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              className="bg-white text-gray-900 px-8 py-4 rounded-full border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Agendar llamada
            </button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute w-[320px] h-[520px] bg-blue-500/20 blur-3xl rounded-full" />

          <a
            href="/demo"
            aria-label="Probar demo en vivo"
            className="relative block w-[285px] md:w-[335px] aspect-[9/19.5] rounded-[3.2rem] bg-black p-[10px] shadow-[0_45px_120px_rgba(37,99,235,0.35)] ring-1 ring-black/10 transition-transform duration-300 hover:scale-[1.02]"
          >
            <div className="relative w-full h-full overflow-hidden rounded-[2.55rem] bg-black">
              <img
                src={fotoDemo}
                alt="Demo conversación WhatsApp"
                className="w-full h-full object-cover"
              />

              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-[2.55rem] pointer-events-none" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}