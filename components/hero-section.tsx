"use client";

import { ArrowRight, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 lg:px-24 py-24 overflow-hidden">
      <div className="max-w-5xl relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary">
            <Radio className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
            Радиопроект
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] mb-8 text-balance">
          Как звучит
          <br />
          <span className="text-black">твоя Россия</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed font-normal">
          Путешествие через всю страну в прямом эфире, где каждый регион
          становится фрагментом большой карты России — от Калининграда до
          Камчатки.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="group text-base px-8 py-6 font-semibold">
            Начать радиопутешествие
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-base px-8 py-6 font-normal"
          >
            О проекте
          </Button>
        </div>
      </div>

      {/* Key Visual - Suitcase */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block z-10">
        <div className="relative w-[400px] xl:w-[500px] h-[450px] xl:h-[550px]">
          <Image
            src="/key-visual.png"
            alt="Чемодан путешественника с символами России"
            fill
            className="object-contain object-right"
            priority
          />
        </div>
      </div>

      {/* Mobile Key Visual */}
      <div className="lg:hidden mt-12 flex justify-center">
        <div className="relative w-[300px] h-[340px]">
          <Image
            src="/key-visual.png"
            alt="Чемодан путешественника с символами России"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
