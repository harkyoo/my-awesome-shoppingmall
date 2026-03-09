import Image from "next/image";
import { Leaf, Gem, Heart, Sparkles } from "lucide-react";

const values = [
  {
    icon: Gem,
    title: "Craftsmanship",
    description: "숙련된 장인의 손에서 탄생하는 한 땀 한 땀의 정성이 MAISON의 품질을 만듭니다.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "지속 가능한 소재 사용과 친환경 생산 공정을 통해 패션의 미래를 책임집니다.",
  },
  {
    icon: Heart,
    title: "Timeless Design",
    description: "트렌드를 넘어 시간이 지나도 아름다운, 본질적인 디자인을 추구합니다.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "전통 기법과 현대 기술을 융합하여 새로운 패션의 가능성을 열어갑니다.",
  },
];

export function ValuesSection() {
  return (
    <section id="values" className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/values.jpg"
            alt="MAISON 아틀리에 장인 정신"
            fill
            className="object-cover"
          />
        </div>

        {/* Values */}
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">
            Our Values
          </p>
          <h2 className="font-serif text-4xl font-light leading-snug text-foreground md:text-5xl text-balance">
            {'우리가 믿는 가치'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            {'MAISON은 네 가지 핵심 가치를 중심으로 모든 컬렉션을 만들어갑니다.'}
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title}>
                <v.icon className="mb-3 h-5 w-5 text-accent" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
