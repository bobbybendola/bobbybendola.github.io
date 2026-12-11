import type { HeroContent } from "@/types/content";
import { Container } from "@/components/ui/Container";

interface HeroProps {
  content: HeroContent;
}

export function Hero({ content }: HeroProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-hero-bg">
      <Container className="flex min-h-[560px] flex-col justify-between py-10 md:min-h-[640px] md:py-14">
        <div className="flex flex-1 items-start justify-center pt-16">
          <img
            src={content.floatingImage.src}
            alt={content.floatingImage.alt}
            style={{ aspectRatio: content.floatingImage.aspectRatio }}
            decoding="async"
            className="w-140 object-contain opacity-90 md:w-280"
          />
        </div>

        <div className="flex flex-col gap-4 pb-6">
          <h1 className="flex flex-col gap-3 text-center text-3xl font-bold leading-tight text-hero-text md:gap-4 md:text-4xl">
            <span>{content.greeting}</span>
            <span>{content.name}</span>
          </h1>
          <p className="max-w-[52ch] text-sm text-hero-text-secondary md:text-base">{content.subheading}</p>
        </div>
      </Container>
    </section>
  );
}
