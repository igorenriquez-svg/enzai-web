export function IntegrationsSection() {
  const integrations = [
    "WhatsApp",
    "Instagram",
    "Google Calendar",
    "CRM",
    "Pagos"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-black">
          Se integra con tu operativa actual
        </h2>
        <p className="text-gray-500 mt-3">
          Funciona con las herramientas que ya usas en tu día a día
        </p>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,black,transparent)]">
        <div className="flex gap-16 whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
          
          {[...integrations, ...integrations, ...integrations, ...integrations].map((item, index) => (
            <div
              key={index}
              className="text-gray-400 text-lg md:text-xl font-medium transition-colors duration-300 hover:text-black"
            >
              {item}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}