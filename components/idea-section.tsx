export function IdeaSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24" style={{ background: "rgba(0,10,50,0.45)", backdropFilter: "blur(2px)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase text-white/60 mb-4 block">
              Идея проекта
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6 text-white text-balance">
              Команда Серебряного дождя
            </h2>
            <p className="text-lg text-white/70 leading-relaxed font-normal mb-6">
              Команда Серебряного дождя будет знакомить слушателей с локальной
              историей и повседневной жизнью многочисленных регионов нашей
              большой страны.
            </p>
            <p className="text-lg text-white/70 leading-relaxed font-normal">
              Россия огромная и многоголосая, каждый её уголок хранит свои
              истории, свои вкусы, своих героев. Чтобы по-настоящему
              почувствовать страну, нужно слушать её, разговаривать с ней,
              открывать её через людей и культуру.
            </p>
          </div>

          <div className="rounded-2xl p-8 border" style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)" }}>
            <div className="space-y-6">
              {[
                { n: "01", title: "Регионы", desc: "Каждый регион откроется через свою культуру, людей, искусство, спорт, кухню и природу" },
                { n: "02", title: "Прямой эфир", desc: "На радио и в digital-среде мы соберём голоса, музыку и истории страны" },
                { n: "03", title: "Единое полотно", desc: "Истории формируют единое полотно страны — от Калининграда до Камчатки" },
              ].map((item) => (
                <div key={item.n} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(255,204,0,0.15)" }}>
                    <span className="text-yellow-400 font-semibold">{item.n}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-white">{item.title}</h3>
                    <p className="text-white/60 font-normal text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
