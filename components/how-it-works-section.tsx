import { MapPin, Headphones, Sticker, Briefcase } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    { icon: MapPin,      title: "Выбери город",    description: "Кликни на карточку города, чтобы начать эпизод" },
    { icon: Headphones,  title: "Слушай историю",  description: "Погрузись в звуковой портрет города и его жителей" },
    { icon: Sticker,     title: "Получи стикер",   description: "Каждый прослушанный эпизод — новый стикер в коллекцию" },
    { icon: Briefcase,   title: "Собери чемодан",  description: "Заполни чемодан путешественника стикерами всех городов" },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-widest uppercase text-white/60 mb-4 block">
            Как это работает
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white text-balance">
            Твоё радиопутешествие
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative group">
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-full w-full h-[1px] hidden lg:block" style={{ background: "rgba(255,255,255,0.15)" }} />
              )}
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors"
                  style={{ background: "rgba(255,255,255,0.10)" }}
                >
                  <step.icon className="w-7 h-7 text-white/80 group-hover:text-yellow-400 transition-colors" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{step.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed font-normal">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
