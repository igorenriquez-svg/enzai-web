import {
  MessageCircleX,
  UserX,
  MessagesSquare,
} from "lucide-react";

export function ProblemsSection() {
  const problems = [
    {
      icon: MessageCircleX,
      title: "Respondes tarde",
      description:
        "Tus clientes escriben… y se enfrían antes de que contestes.",
    },
    {
      icon: UserX,
      title: "Leads que desaparecen",
      description:
        "Conversaciones que podrían ser ventas se pierden sin seguimiento.",
    },
    {
      icon: MessagesSquare,
      title: "WhatsApp desbordado",
      description:
        "Tu equipo repite lo mismo todo el día sin poder escalar.",
    },
  ];

  return (
    <section className="py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
            ¿Te suena familiar?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            La mayoría de negocios pierden clientes por no poder
            atender a tiempo.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {problems.map((problem, index) => (
            <div key={index} className="text-center">
              <h3 className="text-2xl mb-4">{problem.title}</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}