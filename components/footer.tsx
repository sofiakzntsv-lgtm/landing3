import { Radio } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-12" style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
                <Radio className="w-4 h-4 text-blue-600" />
              </div>
              <span className="font-semibold text-white">Как звучит твоя Россия</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed font-normal">
              Медиапроект о людях, городах и звуках. Виртуальное радиопутешествие по России.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Навигация</h4>
            <nav className="flex flex-col gap-2">
              {["#episodes|Эпизоды", "#collection|Коллекция", "#about|О проекте"].map((item) => {
                const [href, label] = item.split("|");
                return (
                  <a key={href} href={href} className="text-sm text-white/55 hover:text-white transition-colors">
                    {label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Платформы</h4>
            <nav className="flex flex-col gap-2">
              {["Apple Podcasts", "Spotify", "Яндекс Музыка"].map((p) => (
                <a key={p} href="#" className="text-sm text-white/55 hover:text-white transition-colors">{p}</a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Социальные сети</h4>
            <nav className="flex flex-col gap-2">
              {["Telegram", "ВКонтакте", "YouTube"].map((s) => (
                <a key={s} href="#" className="text-sm text-white/55 hover:text-white transition-colors">{s}</a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <p className="text-sm text-white/45 font-normal">
            © 2024 Как звучит твоя Россия. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-white/45 hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-sm text-white/45 hover:text-white transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
