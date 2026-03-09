import Link from "next/link";

export function Footer() {
  const footerLinks = {
    Shop: [
      { label: "Women", href: "#" },
      { label: "Men", href: "#" },
      { label: "Accessories", href: "#" },
      { label: "New Arrivals", href: "#" },
      { label: "Sale", href: "#" },
    ],
    Company: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Sustainability", href: "#" },
    ],
    Support: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns", href: "#" },
    ],
  };

  return (
    <footer id="contact" className="border-t border-border bg-background px-6 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-semibold tracking-widest text-foreground">
              MAISON
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {'본질적인 아름다움을 추구하는 프리미엄 패션 브랜드. 서울에서 세계로.'}
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {'© 2026 MAISON. All rights reserved.'}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
