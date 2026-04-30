import { Sparkles, MessageSquare, Repeat, CheckCircle } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: Sparkles,
      number: "01",
      title: "Analizamos tu operativa",
      description: "Entendemos cómo gestionas mensajes, clientes y reservas para detectar dónde estás perdiendo oportunidades."
    },
    {
      icon: MessageSquare,
      number: "02",
      title: "Diseñamos tu sistema",
      description: "Creamos un flujo de conversación adaptado a tu negocio que guía al cliente desde la primera pregunta hasta la reserva."
    },
    {
      icon: Repeat,
      number: "03",
      title: "Lo implementamos por ti",
      description: "Integramos el asistente con WhatsApp y tus herramientas para que todo funcione sin fricción desde el primer día."
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Crece sin límites",
      description: "Atiende a cientos de clientes simultáneamente sin esfuerzo adicional."
    }
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
            Cómo funciona
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">En pocas semanas, tu sistema empieza a trabajar por ti</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mb-6 relative">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100">
                  <step.icon className="w-10 h-10 text-blue-600" />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm">
                  {step.number}
                </div>
              </div>
              <h3 className="text-2xl mb-3">{step.title}</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
