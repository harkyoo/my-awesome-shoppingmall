import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="MAISON 2026 S/S 컬렉션 메인 비주얼"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-card">
          2026 Spring / Summer
        </p>
        <h1 className="font-serif text-5xl font-light leading-tight text-card md:text-7xl lg:text-8xl text-balance">
          The Art of
          <br />
          Essential Beauty
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-card/80 md:text-base">
          {'본질적인 아름다움을 탐구하는 MAISON의 새로운 컬렉션을 만나보세요.'}
        </p>
        <a
          href="#collection"
          className="mt-10 border border-card px-8 py-3 text-xs uppercase tracking-[0.2em] text-card transition-colors hover:bg-card hover:text-foreground"
        >
          Explore Collection
        </a>
      </div>
    </section>
  );
}
