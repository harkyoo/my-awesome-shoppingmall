import Image from "next/image";

export function BrandStorySection() {
  return (
    <section id="brand" className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Text */}
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">
            Our Story
          </p>
          <h2 className="font-serif text-4xl font-light leading-snug text-foreground md:text-5xl text-balance">
            {'시간이 지나도 변하지 않는 스타일을 만듭니다'}
          </h2>
          <div className="mt-8 space-y-5 text-sm leading-relaxed text-muted-foreground md:text-base">
            <p>
              {'MAISON은 2015년 서울에서 시작되었습니다. 우리는 빠르게 변하는 패션의 흐름 속에서도 본질적인 아름다움이 가진 힘을 믿습니다.'}
            </p>
            <p>
              {'최고급 소재와 장인의 정성이 만나 탄생하는 MAISON의 의류는, 단순한 옷이 아닌 당신의 이야기를 완성하는 하나의 작품입니다.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-8">
            <div>
              <p className="font-serif text-3xl font-semibold text-foreground md:text-4xl">10+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {'Years of Craft'}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-foreground md:text-4xl">50+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {'Global Stores'}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-foreground md:text-4xl">1M+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {'Customers'}
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/brand-story.jpg"
            alt="MAISON 브랜드 스토리 - 고급 패브릭 디테일"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
