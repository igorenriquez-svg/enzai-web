import { ArrowRight, Calendar } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-32 px-6 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl text-white tracking-tight mb-8">
          Si recibes mensajes cada día, ya hay procesos que deberías automatizar
        </h2>

        <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed">
          Te enseñamos exactamente cómo se vería en tu negocio.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* CTA DEMO */}
          <a
            href="/demo"
            className="group bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            Ver demo gratuita
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* CTA CAL.COM */}
          <button
            data-cal-link="igor-enriquez-zamora-gtwkaq/30min"
            data-cal-namespace="30min"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            className="bg-transparent text-white px-8 py-4 rounded-full border-2 border-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Agendar llamada
          </button>
        </div>
      </div>
    </section>
  );
}