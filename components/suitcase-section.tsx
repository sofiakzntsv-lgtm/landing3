"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

const collectedStickers = [
  // ✅ Есть изображение
  { id: "moscow",        name: "Москва",      image: "/stickers/moscow.png",      collected: true  },
  { id: "spb",           name: "СПб",         image: "/stickers/spb.png",         collected: true  },
  { id: "vladivostok",   name: "Владивосток", image: "/stickers/vladivostok.png", collected: true  },
  { id: "pyatigorsk",    name: "Пятигорск",   image: "/stickers/pyatigorsk.png",  collected: true  },
  // ⬜ Пустые — будут заполнены позже
  { id: "kazan",         name: "Казань",       image: "",  collected: false },
  { id: "novosibirsk",   name: "Новосибирск",  image: "",  collected: false },
  { id: "kaliningrad",   name: "Калининград",  image: "",  collected: false },
  { id: "sochi",         name: "Сочи",         image: "",  collected: false },
  { id: "yekaterinburg", name: "Екатеринбург", image: "",  collected: false },
  { id: "nizhny",        name: "Нижний Новг.", image: "",  collected: false },
  { id: "krasnoyarsk",   name: "Красноярск",   image: "",  collected: false },
  { id: "murmansk",      name: "Мурманск",     image: "",  collected: false },
];

export function SuitcaseSection() {
  const collectedCount = collectedStickers.filter((s) => s.collected).length;

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4 block">
            Твоя коллекция
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4 text-balance">
            Чемодан путешественника
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Собери все 12 стикеров и открой финальный эпизод — историю о том,
            что объединяет все города России.
          </p>
        </div>

        <div className="relative">
          <div className="bg-card rounded-3xl border-2 border-border p-8 md:p-12 shadow-xl">
            {/* Handle */}
            <div className="flex justify-center mb-8">
              <div className="w-32 h-4 rounded-full bg-secondary border-2 border-border" />
            </div>

            {/* Stickers grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {collectedStickers.map((sticker) => (
                <div
                  key={sticker.id}
                  className="aspect-square relative"
                >
                  {sticker.image ? (
                    /* — реальный стикер — */
                    <div className="w-full h-full rounded-xl overflow-hidden ring-2 ring-accent/60 shadow-lg shadow-accent/10">
                      <Image
                        src={sticker.image}
                        alt={sticker.name}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </div>
                  ) : (
                    /* — пустое место с обводкой — */
                    <div className="w-full h-full rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-1 bg-white/[0.03]">
                      <div className="w-6 h-6 rounded-full border border-white/15" />
                      <span className="text-[9px] text-white/25 font-medium text-center px-1 leading-tight">
                        {sticker.name}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="mt-8 pt-8 border-t border-border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Прогресс коллекции</span>
                <span className="text-sm text-muted-foreground">
                  {collectedCount} / 12
                </span>
              </div>
              <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{ width: `${(collectedCount / 12) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/15 rounded-full blur-xl" />
          <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent/15 rounded-full blur-xl" />
        </div>
      </div>
    </section>
  );
}
