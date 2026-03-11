"use client";

function Chevron({ direction }: { direction: "left" | "right" | "down" }) {
  const rotation =
    direction === "left" ? "rotate-180" : direction === "right" ? "" : "rotate-90";

  return (
    <svg
      aria-hidden
      className={`h-4 w-4 text-current ${rotation}`}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 4l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden
      className="h-5 w-5 text-[#1b3c2c]"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.5 15.5L20 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="11"
        cy="11"
        r="6"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function AboutPage() {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Tractor" },
    { label: "Service", caret: true },
    { label: "Contact" },
  ];

  return (
    <main className="min-h-screen bg-white text-[#1b1b1b]">
      <header className="w-full shadow-sm">
        <div className="bg-[#008c3a] text-white">
          <div className="mx-auto flex h-12 w-full items-center justify-between px-36 text-sm font-medium">
            <span className="flex items-center gap-2">
              <Chevron direction="left" />
            </span>
            <span className="text-center">discounts of up to ₹50,000</span>
            <span className="flex items-center gap-2">
              <Chevron direction="right" />
            </span>
          </div>
        </div>

        <div className="bg-[#c43d2c] text-white">
          <div className="mx-auto flex h-12 w-full items-center justify-between px-36 text-sm font-semibold">
            <Chevron direction="left" />
            <span>Special Offer</span>
            <Chevron direction="right" />
          </div>
        </div>

        <div className="mx-auto w-full px-36 py-5">
          <div className="flex items-center gap-4">
            <div className="mr-4 flex flex-col leading-tight text-[#b5231f]">
              <span className="text-[30px] font-semibold tracking-wide">
                Mahavir
              </span>
              <span className="text-[11px] font-semibold text-[#1b3c2c] tracking-[0.3em]">
                Agro Corporation
              </span>
            </div>

            <div className="flex flex-1 items-center justify-start">
              <div className="flex w-full max-w-[900px] items-center gap-3 rounded-full bg-[#f3f3f3] px-4 py-2 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)]">
                <button className="flex min-w-[210px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#1b1b1b] shadow whitespace-nowrap">
                  All Categories
                  <Chevron direction="down" />
                </button>
                <div className="h-6 w-px bg-[#d0d0d0]" />
                <input
                  aria-label="Search"
                  placeholder="What are you looking for?"
                  className="w-full bg-transparent text-sm text-[#555] outline-none"
                />
                <SearchIcon />
              </div>
            </div>
          </div>

          <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-8 text-sm font-medium text-[#1f1f1f]">
            {navItems.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 transition hover:text-[#c43d2c]"
                >
                  <span>{item.label}</span>
                  {item.caret ? <Chevron direction="down" /> : null}
                </a>
              ) : (
                <span
                  key={item.label}
                  className="flex items-center gap-2 text-[#1f1f1f]/70"
                >
                  <span>{item.label}</span>
                  {item.caret ? <Chevron direction="down" /> : null}
                </span>
              ),
            )}
          </div>
        </div>
      </header>

      <section className="mx-auto w-full px-36 pb-16 pt-10">
        <div className="grid w-full items-center gap-10 rounded-3xl bg-[#f9f9f9] p-10 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.35)] md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/Aligarh-tractor-agency4.jpg"
              alt="Mahavir Agro Corporation showroom"
              className="h-full w-full max-h-[420px] object-cover"
            />
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-[#0f291c]">
              About Mahavir Agro Corporation
            </h1>
            <p className="text-base leading-relaxed text-[#1f1f1f]/80">
              Mahavir Agro Corporation is an authorized Swaraj Tractor dealership, dedicated to supporting farmers with reliable machinery, genuine spare parts, and dependable after-sales service.
            </p>
            <p className="text-base leading-relaxed text-[#1f1f1f]/80">
              Since our inception, we have focused on delivering practical, field-ready solutions that help farmers improve productivity and operate with confidence. Whether it’s purchasing a new tractor, choosing a certified pre-owned model, or maintaining equipment through our service network, we ensure quality at every step.
            </p>
            <p className="text-base leading-relaxed text-[#1f1f1f]/80">
              Our operations are built on trust, transparency, and long-term relationships with the farming community.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="grid w-full items-center gap-10 rounded-3xl bg-[#009253] p-10 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.25)] md:grid-cols-2">
          <div className="order-2 space-y-4 text-white md:order-1">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
              Who We Are
            </p>
            <h2 className="text-3xl font-bold text-white">
              Farmer-focused, field-tested guidance
            </h2>
            <p className="text-base leading-relaxed text-white/90">
              We are a farmer-focused organization that understands real agricultural challenges. As a Swaraj partner, we combine robust tractor engineering with local expertise to provide solutions that work in real field conditions.
            </p>
            <p className="text-base leading-relaxed text-white/90">
              From first-time buyers to experienced farmers upgrading their fleet, we guide customers with honest advice and practical recommendations—never overselling, always prioritizing value.
            </p>
          </div>
          <div className="order-1 overflow-hidden rounded-2xl md:order-2">
            <img
              src="/Electric-Tractors-in-India-scaled.jpg"
              alt="Electric tractor in field"
              className="h-full w-full max-h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="grid w-full items-center gap-10 rounded-3xl bg-white p-10 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.25)] md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/dreamstime_l_410899664-700x467.jpg"
              alt="Mahavir Agro team supporting farmers"
              className="h-full w-full max-h-[420px] object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#0f291c]/70">
              Our Promise
            </p>
            <h2 className="text-3xl font-bold text-[#0f291c]">Our Promise</h2>
            <p className="text-base leading-relaxed text-[#1f1f1f]/80">
              At Mahavir Agro Corporation, every customer engagement is guided by three core principles:
            </p>
            <ul className="space-y-2 text-base text-[#1f1f1f]/85">
              <li>• <span className="font-semibold text-[#0f291c]">Honest Guidance</span> – Clear recommendations based on actual usage needs</li>
              <li>• <span className="font-semibold text-[#0f291c]">Transparent Pricing</span> – No hidden costs, fair valuations</li>
              <li>• <span className="font-semibold text-[#0f291c]">Reliable Support</span> – Service that continues long after delivery</li>
            </ul>
            <p className="text-base leading-relaxed text-[#1f1f1f]/80">
              Our goal is to keep your equipment running efficiently—season after season.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="w-full overflow-hidden rounded-3xl shadow-[0_24px_60px_-40px_rgba(0,0,0,0.25)]">
          <img
            src="/ChatGPT Image Jan 2, 2026, 02_09_57 PM.png"
            alt="Mahavir Agro collage"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="grid w-full items-center gap-10 rounded-3xl bg-[#009253] p-10 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.25)] md:grid-cols-2">
          <div className="order-2 space-y-4 text-white md:order-1">
            <h2 className="text-3xl font-bold text-white">Service & After-Sales Support</h2>
            <p className="text-base leading-relaxed text-white/90">
              Our responsibility doesn’t end with a sale. We provide:
            </p>
            <ul className="space-y-2 text-base text-white/90">
              <li>• On-site service support</li>
              <li>• Scheduled maintenance and AMC plans</li>
              <li>• Warranty assistance and technical inspections</li>
              <li>• Skilled technicians using approved tools and genuine parts</li>
            </ul>
            <p className="text-base leading-relaxed text-white/90">
              This ensures minimal downtime and maximum productivity for your operations.
            </p>
          </div>
          <div className="order-1 overflow-hidden rounded-2xl md:order-2">
            <img
              src="/vkdfvklvd.jpg"
              alt="Service team supporting tractors"
              className="h-full w-full max-h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="w-full space-y-4 rounded-3xl bg-white p-10 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.25)]">
          <h2 className="text-3xl font-bold text-[#0f291c]">Why Choose Us</h2>
          <ul className="space-y-2 text-base leading-relaxed text-[#1f1f1f]/85">
            <li>• Authorized Swaraj Tractor dealership</li>
            <li>• Deep understanding of local farming conditions</li>
            <li>• Trained service professionals</li>
            <li>• Complete tractor lifecycle support</li>
            <li>• Strong reputation built on long-term trust</li>
          </ul>
          <p className="text-base leading-relaxed text-[#1f1f1f]/80">
            We don’t just sell machines—we support livelihoods.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="flex w-full flex-col items-center gap-3 rounded-3xl bg-[#c43d2b] px-8 py-12 text-center text-white shadow-[0_24px_60px_-40px_rgba(0,0,0,0.25)]">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
            Committed to the Farming Community
          </p>
          <h2 className="text-3xl font-bold">Committed to the Farming Community</h2>
          <p className="max-w-3xl text-base leading-relaxed text-white/90">
            Mahavir Agro Corporation stands as a dependable partner for farmers—today and for years to come. Our commitment is simple: reliable machines, genuine support, and service you can trust.
          </p>
        </div>
      </section>

    </main>
  );
}
