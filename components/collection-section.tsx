import Image from "next/image";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Women",
    subtitle: "여성 컬렉션",
    image: "/images/category-women.jpg",
    alt: "MAISON 여성 컬렉션",
  },
  {
    title: "Men",
    subtitle: "남성 컬렉션",
    image: "/images/category-men.jpg",
    alt: "MAISON 남성 컬렉션",
  },
  {
    title: "Accessories",
    subtitle: "액세서리",
    image: "/images/category-accessories.jpg",
    alt: "MAISON 액세서리 컬렉션",
  },
];

export function CollectionSection() {
  return (
    <section id="collection" className="bg-secondary px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">
            Collection
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl text-balance">
            {'당신의 스타일을 완성하세요'}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href="#"
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/20 transition-colors group-hover:bg-foreground/35" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 lg:p-8">
                <div>
                  <h3 className="font-serif text-2xl font-light text-card md:text-3xl">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs tracking-wider text-card/70">
                    {cat.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-card opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
