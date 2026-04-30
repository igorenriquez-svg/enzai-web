import { Zap, Users, Calendar, TrendingUp } from 'lucide-react';

export function SolutionSection() {
  const features = [
    {
      icon: Zap,
      title: "Responde en segundos",
      description: "Tu asistente atiende automáticamente 24/7."
    },
    {
      icon: Users,
      title: "Convierte en cada conversación",
      description: "Filtra y capta leads sin intervención manual."
    },
    {
      icon: Calendar,
      title: "Reservas automáticas",
      description: "Agenda citas directamente desde WhatsApp sincronizado con tu calendario."
    },
    {
      icon: TrendingUp,
      title: "Hace seguimiento por ti",
      description: "Recupera clientes que no compraron."
    }
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
            La solución que tu negocio necesita
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Automatización inteligente que trabaja para ti mientras duermes.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-16">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl mb-3">{feature.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
