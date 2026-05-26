import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ClosingSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-6xl font-semibold tracking-tight mb-8 text-balance">
          Одна страна,
          <br />
          миллион голосов
        </h2>
        <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto mb-12 leading-relaxed font-normal">
          Россия огромная и многоголосая, каждый её уголок хранит свои истории,
          свои вкусы, своих героев. Чтобы по-настоящему почувствовать страну,
          нужно слушать её, разговаривать с ней, открывать её через людей и
          культуру.
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="group text-base px-8 py-6 font-semibold"
        >
          Начать путешествие
          <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
}
