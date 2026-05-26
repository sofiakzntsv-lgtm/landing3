export function AboutSection() {
  const features = [
    {
      number: "01",
      title: "Культура",
      description: "Каждый регион откроется через свою культуру, через людей, искусство, спорт, кухню, природу и другие важные сферы жизни.",
    },
    {
      number: "02",
      title: "Голоса",
      description: "В прямом эфире на радио и в digital-среде мы соберём голоса, музыку, вкусы и истории, которые формируют единое полотно страны.",
    },
    {
      number: "03",
      title: "Единство",
      description: "Показать, как разные истории складываются в одну большую страну и формируют единство от Калининграда до Камчатки.",
    },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24" style={{ background: "rgba(0,20,70,0.55)", backdropFilter: "blur(2px)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase text-white/60 mb-4 block">
              Миссия проекта
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6 text-white text-balance">
              Услышать Россию через многообразие регионов
            </h2>
            <p className="text-lg text-white/70 leading-relaxed font-normal">
              Дать возможность услышать Россию через многообразие регионов
              и голоса поколений, показать, как разные истории складываются
              в одну большую страну и формируют единство.
            </p>
          </div>

          <div className="space-y-8">
            {features.map((feature) => (
              <div key={feature.number} className="flex gap-6 group cursor-default">
                <span className="text-4xl font-semibold text-white/20 group-hover:text-yellow-400 transition-colors">
                  {feature.number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-white/65 leading-relaxed font-normal">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
