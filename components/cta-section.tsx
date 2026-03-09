export function CtaSection() {
  return (
    <section className="bg-primary px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl font-light text-primary-foreground md:text-5xl text-balance">
          {'MAISON의 세계로 초대합니다'}
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-primary-foreground/70 md:text-base">
          {'뉴스레터를 구독하고 신상품 소식, 독점 이벤트, 스타일 영감을 가장 먼저 만나보세요.'}
        </p>
        <form className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="이메일 주소를 입력하세요"
            className="flex-1 border border-primary-foreground/30 bg-transparent px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:border-primary-foreground focus:outline-none"
            aria-label="이메일 주소"
          />
          <button
            type="submit"
            className="border border-primary-foreground bg-primary-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] text-primary transition-colors hover:bg-transparent hover:text-primary-foreground"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
