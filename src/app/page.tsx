"use client";

import { useEffect, useRef, useState } from "react";
import tractors from "./data/tractors";


export default function Home() {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Tractor" },
    { label: "Service", caret: true },
    { label: "Contact"},
    // { label: "Bath & Body", caret: true },
    // { label: "Color Essentials", caret: true },
    // { label: "Facial Kit" },
    // { label: "Buy any 2 @599" },
    // { label: "2 Perfumes@1299" },
    // { label: "Combos@20% OFF" },
    // { label: "Edits", caret: true },
  ];

  const slides = [
    {
      id: "slide-1",
      title: "Latest Tractor Line-up",
      subtitle: (
        <>
          High torque, fuel-efficient
          <br />
          engines ready for every field
        </>
      ),
      cta: "View Models",
      bg: "linear-gradient(135deg, rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url('/Tractor_banner_1.png')",
      accent: "#2f5f99",
    },
    {
      id: "slide-2",
      title: (<>Implements &<br />Attachments</>),
      subtitle: (
        <>
          Rotavators, loaders,
          <br />
          tillers—built to pair with
          <br />your tractor
        </>
      ),
      cta: "Browse Implements",
      bg: "linear-gradient(135deg, rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url('/tractor_banner_2.png')",
      accent: "#3c7a3c",
    },
    {
      id: "slide-3",
      title: "Service & Warranty",
      subtitle: (<>On-site service, genuine parts,<br />and extended protection plans</>),
      cta: "Book Service",
      bg: "linear-gradient(135deg, rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url('/tractor_banner_3.png')",
      accent: "#9a7028",
    },
    {
      id: "slide-4",
      title: "Spare Parts & Accessories",
      subtitle: (<>Certified spares and upgrades to<br />keep your tractor running</>),
      cta: "Shop Parts",
      bg: "linear-gradient(135deg, rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url('/ks%20vkdkjek.png')",
      accent: "#a23a3a",
    },
  ];

  const testimonials = [
    {
      title: "Excellent pulling power",
      name: "Rajesh Yadav",
      desc: "Swaraj 744 XT handles my 5-acre plot with ease.",
      rating: 5,
    },
    {
      title: "Low maintenance",
      name: "Sunita Mehra",
      desc: "Fuel efficient and reliable for daily hauling.",
      rating: 4.5,
    },
    {
      title: "Great for orchards",
      name: "Imran Shaikh",
      desc: "724 XM fits perfectly between rows, smooth steering.",
      rating: 4.5,
    },
    {
      title: "Value for money",
      name: "Anil Verma",
      desc: "Best financing support and strong after-sales.",
      rating: 5,
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [productProgress, setProductProgress] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const locations = [
    {
      name: "Talwandi, Zira",
      address:
        "Makhu Rd, adjacent to Indian Oil Filling Station, near Ghanta Ghar Chownk, Talwandi, Zira, Punjab 142047",
      link: "https://maps.app.goo.gl/9RoGcrpsF7uVNkM16?g_st=aw",
    },
    {
      name: "Dharamkot",
      address: "Moga Road, Dharamkot, Punjab 142042",
      link: "https://maps.app.goo.gl/6p4DLqhxnvPem1UZ6?g_st=aw",
    },
  ];
  const productsScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveTestimonial((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1,
      );
    }, 6000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const scrollProducts = (direction: "left" | "right") => {
    const node = productsScrollRef.current;
    if (!node) return;
    const amount = node.clientWidth * 0.8;
    node.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const node = productsScrollRef.current;
    if (!node) return;

    const updateProgress = () => {
      const maxScroll = node.scrollWidth - node.clientWidth;
      if (maxScroll <= 0) {
        setProductProgress(1);
        return;
      }
      const ratio = node.scrollLeft / maxScroll;
      setProductProgress(Math.min(1, Math.max(0, ratio)));
    };

    updateProgress();
    node.addEventListener("scroll", updateProgress);
    window.addEventListener("resize", updateProgress);

    return () => {
      node.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const features = [
    { label: "Authorized Dealer", icon: "wrench" },
    { label: "Genuine Spare Parts", icon: "tractor" },
    { label: "On-Site Service", icon: "hammerWrench" },
    { label: "Farmer-First Support", icon: "farmer" },
    { label: "15+ Years of Trust", icon: "trusted" },
    { label: "Warranty & Support", icon: "warranty" },
  ];

  const categories = [
    {
      label: "New Tractors",
      sub: "Latest Swaraj models",
      tint: "linear-gradient(135deg,#c7e5ff,#8abff0)",
      icon: "/New%20tractor%20icon.png",
    },
    {
      label: "Old Tractors",
      sub: "Certified pre-owned",
      tint: "linear-gradient(135deg,#ffe2c7,#f2a86c)",
      icon: "/old_tractor_.png",
    },
    {
      label: "Spare Parts",
      sub: "Genuine spares",
      tint: "linear-gradient(135deg,#ffd4e2,#f28bb2)",
      icon: "/Spare_part_.png",
    },
    {
      label: "Implements",
      sub: "Rotavators, loaders",
      tint: "linear-gradient(135deg,#d7f2e0,#9ed6b3)",
      icon: "/implements.png",
    },
    {
      label: "Agri Equipments",
      sub: "Tillers, harvesters",
      tint: "linear-gradient(135deg,#f6f0d8,#e5d18c)",
      icon: "/Agri_equip.png",
    },
    {
      label: "Rentals",
      sub: "On-demand availability",
      tint: "linear-gradient(135deg,#e0dcff,#a79df2)",
      icon: "/rental.png",
    },
    {
      label: "Financing",
      sub: "Low EMI options",
      tint: "linear-gradient(135deg,#d2f0ff,#8cd0f2)",
      icon: "/finincing.png",
    },
    {
      label: "Maintenance",
      sub: "Service & AMC",
      tint: "linear-gradient(135deg,#f1e3ff,#c9a6f2)",
      icon: "/Maintaince.png",
    },
    {
      label: "Accessories",
      sub: "Upgrades & kits",
      tint: "linear-gradient(135deg,#ffe9d2,#f6b67b)",
      icon: "/Accessories.png",
    },
    {
      label: "Tyres",
      sub: "Multi-terrain treads",
      tint: "linear-gradient(135deg,#e5f0f6,#b5cde0)",
      icon: "/tyre.png",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#1b1b1b]">
      <header className="w-full shadow-sm">
        <div className="bg-[#008c3a] text-white">
          <div className="mx-auto flex h-12 w-full items-center justify-between px-36 text-sm font-medium">
            <span className="flex items-center gap-2">
              <Chevron direction="left" />
            </span>
            <span className="text-center">
              discounts of up to ₹50,000
            </span>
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
            <div className="flex flex-col leading-tight text-[#b5231f] mr-4">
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
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href || "#"}
                className="flex items-center gap-2 transition hover:text-[#c43d2c]"
              >
                <span>{item.label}</span>
                {item.caret ? <Chevron direction="down" /> : null}
              </a>
            ))}
          </div>
        </div>
      </header>

      <section className="mx-auto w-full px-36 pb-12 pt-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              title: "New Tractor",
              bg: "linear-gradient(135deg, rgba(0,0,0,0.18), rgba(0,0,0,0.18)), url('/new-tracor.png')",
            },
            {
              title: "Old Tractor",
              bg: "linear-gradient(135deg, rgba(0,0,0,0.18), rgba(0,0,0,0.18)), url('/old_tractor.png')",
            },
            {
              title: "Spare Parts",
              bg: "linear-gradient(135deg, rgba(0,0,0,0.18), rgba(0,0,0,0.18)), url('/spare_part.png')",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-2xl bg-[#f3f3f3] shadow-[0_16px_40px_-24px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-26px_rgba(0,0,0,0.5)]"
            >
              <div
                className="h-48 w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: item.bg }}
                role="presentation"
              />
              <div className="flex items-center justify-between px-5 py-4">
                <p className="text-base font-semibold text-[#0f291c]">
                  {item.title}
                </p>
                <button
                  aria-label={`View ${item.title}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0f291c] text-[#0f291c] transition duration-300 hover:bg-[#0f291c] hover:text-white group-hover:border-[#0f291c] group-hover:bg-[#0f291c] group-hover:text-white"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>


      <section className="mx-auto w-full px-36 pb-20 pt-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#f3f3f3] shadow-[0_20px_60px_-35px_rgba(0,0,0,0.5)]">
          <div
            className="flex h-[360px] w-full transform transition-transform duration-600 ease-in-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((slide) => (
             <div
  key={slide.id}
  className="flex w-full flex-shrink-0 items-center bg-cover bg-center px-10"
  style={{ backgroundImage: slide.bg }}
>

                <div className="grid w-full grid-cols-1 gap-4 text-[#0f291c] md:grid-cols-3 md:items-center">
                  <div className="md:col-span-2 pl-[50px]">
                    <p className="text-2xl font-semibold text-white md:text-3xl">
                      {slide.subtitle}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                      {slide.title}
                    </h2>
                  </div>
                  <div className="flex items-center justify-start md:justify-end">
                    <button
                      aria-label={slide.cta}
                      className="rounded-full border-2 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                      style={{ borderColor: slide.accent }}
                    >
                      {slide.cta}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute left-4 top-1/2 z-10 -translate-y-1/2">
            <button
              onClick={() => {
                setActiveSlide((prev) =>
                  prev === 0 ? slides.length - 1 : prev - 1,
                );
              }}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black shadow transition hover:scale-105"
            >
              <Chevron direction="left" />
            </button>
          </div>
          <div className="absolute right-4 top-1/2 z-10 -translate-y-1/2">
            <button
              onClick={() => {
                setActiveSlide((prev) =>
                  prev === slides.length - 1 ? 0 : prev + 1,
                );
              }}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black shadow transition hover:scale-105"
            >
              <Chevron direction="right" />
            </button>
          </div>

          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  idx === activeSlide
                    ? "bg-black"
                    : "bg-black/30 hover:bg-black/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="grid grid-cols-2 gap-8 text-center text-[#0f291c] sm:grid-cols-3 xl:grid-cols-6">
          {features.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-4">
              <FeatureIcon name={item.icon} />
              <p className="text-base font-semibold text-[#0f291c]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 h-px w-full bg-[#e5e5e5]" />
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="flex items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#0f291c]/60">
              FEATURED PRODUCTS
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0f291c]">
              Discover our latest range
            </h2>
            <p className="mt-1 text-sm text-[#1f1f1f]/70">
              Launches and bestsellers curated for your tractor and care needs.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous products"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0f291c] text-[#0f291c] transition hover:bg-[#0f291c] hover:text-white"
              onClick={() => scrollProducts("left")}
            >
              <Chevron direction="left" />
            </button>
            <button
              aria-label="Next products"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0f291c] text-[#0f291c] transition hover:bg-[#0f291c] hover:text-white"
              onClick={() => scrollProducts("right")}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>

        <div
          ref={productsScrollRef}
          className="mt-8 flex gap-6 overflow-x-auto pb-4 hide-scrollbar"
        >
          {tractors.map((product) => (

            <div
              key={product.title}
              className="min-w-[340px] flex-1 rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]"
            >
              <div className="relative h-56 rounded-t-2xl overflow-hidden">
  <img
    src={product.image}
    alt={product.title}
    className="h-full w-full object-cover"
  />
  <div
    className="absolute inset-0"
    style={{ backgroundImage: product.bg, opacity: 0.25 }}
  />
</div>

              <div className="flex flex-col gap-2 px-4 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#0f291c]/70">
                    {product.category}
                  </span>
                  <span className="rounded-full bg-[#0f291c]/10 px-3 py-1 text-xs font-semibold text-[#0f291c]">
                    {product.badge}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#0f291c] leading-snug">
                  {product.title}
                </h3>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-base font-bold text-[#0f291c]">
                    {product.price}
                  </span>
                  <button className="rounded-full border border-[#0f291c] px-4 py-2 text-xs font-semibold text-[#0f291c] transition hover:bg-[#0f291c] hover:text-white">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="relative h-1 w-full rounded-full bg-[#e5e5e5]">
            <div
              className="absolute left-0 top-0 h-1 rounded-full bg-[#0f291c]"
              style={{
                width: `${productProgress * 100}%`,
              }}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-[#0f291c]/60">
              SHOP BY CATEGORY
            </p>
            <h2 className="mt-1 text-3xl font-bold text-[#0f291c]">
              Find what you need faster
            </h2>
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-[#0f291c] transition hover:text-[#c43d2c]">
            View All Inventory
            <Chevron direction="right" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 rounded-3xl border border-[#e5e5e5] bg-white p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="flex flex-col items-center gap-3 rounded-2xl p-4 transition hover:shadow-[0_20px_40px_-30px_rgba(0,0,0,0.35)]"
            >
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full text-center text-base font-bold text-white shadow-[0_12px_32px_-22px_rgba(0,0,0,0.45)]"
                style={{ backgroundImage: cat.tint }}
              >
                {cat.icon ? (
                  <img
                    src={cat.icon}
                    alt={cat.label}
                    className="h-14 w-14 object-contain filter brightness-0 invert"
                  />
                ) : (
                  cat.label.split(" ")[0]
                )}
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-[#0f291c]">
                  {cat.label}
                </p>
                <p className="text-sm text-[#1f1f1f]/70">{cat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0f291c]/60">
            6000+ Glowing Reviews
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#0f291c]">
            From Happy Customers
          </h2>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-3xl bg-white">
          <div
            className="flex w-full transform transition-transform duration-600 ease-in-out"
            style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
          >
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="flex w-full flex-shrink-0 flex-col items-center gap-6 px-6 py-10 text-center sm:px-12"
              >
                <div className="flex items-center justify-center gap-1 text-[#f59e0b] text-xl">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <span key={starIdx}>
                      {starIdx + 1 <= Math.floor(item.rating) ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-[#0f291c]">
                  {item.title}
                </h3>
                <p className="max-w-2xl text-base text-[#1f1f1f]/80">
                  {item.desc}
                </p>
                <p className="text-sm font-semibold text-[#0f291c]">
                  {item.name}
                </p>
              </div>
            ))}
          </div>

          <div className="absolute left-4 top-1/2 z-10 -translate-y-1/2">
            <button
              onClick={() =>
                setActiveTestimonial((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1,
                )
              }
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0f291c] shadow transition hover:scale-105"
            >
              <Chevron direction="left" />
            </button>
          </div>
          <div className="absolute right-4 top-1/2 z-10 -translate-y-1/2">
            <button
              onClick={() =>
                setActiveTestimonial((prev) =>
                  prev === testimonials.length - 1 ? 0 : prev + 1,
                )
              }
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0f291c] shadow transition hover:scale-105"
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full px-36 pb-16 pt-7 bg-[#009253]">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#ffffff]/70">Visit Us</p>
          <h2 className="mt-1 text-3xl font-bold text-[#ffffff]">You Can Also Shop At</h2>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-[#009253] p-10 sm:grid-cols-2">
          {locations.map((loc) => (
            <a
              key={loc.name}
              href={loc.link}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col gap-2 rounded-2xl border border-[#e2e2e2] bg-white p-7 transition hover:border-[#0f291c]/40 hover:shadow-[0_12px_30px_-24px_rgba(0,0,0,0.35)]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-semibold text-[#0f291c]">
                    {loc.name}
                  </p>
                  <p className="text-sm text-[#1f1f1f]/70">{loc.address}</p>
                </div>
                <Chevron direction="right" />
              </div>
            </a>
          ))}
        </div>
      </section>

    </main>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1f242b] text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-10 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <div className="text-xl font-bold">Mahavir Agro</div>
          <p className="text-sm text-white/80">
            Your trusted authorized Swaraj tractor dealer, serving farmers with
            quality tractors, genuine parts, and reliable service since 2009.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
              f
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
              in
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
              yt
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Home</li>
            <li>About Us</li>
            <li>Tractor Models</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Popular Models</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Swaraj 744 FE</li>
            <li>Swaraj 963 FE</li>
            <li>Swaraj 855 FE</li>
            <li>Swaraj 735 XT</li>
            <li>Swaraj 724 XM</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Contact Info</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>+91 98765 43210</li>
            <li>+91 98765 43211</li>
            <li>info@mahaviraagro.com</li>
            <li>
              National Highway, Near Bus Stand,
              <br />
              Anand, Gujarat - 388001
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-10 py-4 text-xs text-white/70 md:flex-row">
          <span>© 2025 Mahavir Agro Corporation. All rights reserved.</span>
          <span>Authorized Swaraj Tractor Dealer</span>
        </div>
      </div>
    </footer>
  );
}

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

function ArrowRight() {
  return (
    <svg
      aria-hidden
      className="h-4 w-4"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 10h10m0 0L11 6m4 4-4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const stroke = "#0f291c";
  switch (name) {
    case "wrench":
      return <img aria-hidden src="/wrench-951.svg" alt="" className="h-12 w-12" />;
    case "tractor":
      return (
        <img
          aria-hidden
          src="/tractor-icon-1192-512.png"
          alt=""
          className="h-12 w-12 object-contain"
        />
      );
    case "hammerWrench":
      return (
        <img
          aria-hidden
          src="/hammer-and-wrench.png"
          alt=""
          className="h-12 w-12 object-contain"
        />
      );
    case "farmer":
      return (
        <img
          aria-hidden
          src="/farmer-icon.svg"
          alt=""
          className="h-12 w-12 object-contain"
        />
      );
    case "trusted":
      return (
        <img
          aria-hidden
          src="/workspace-trusted.svg"
          alt=""
          className="h-12 w-12 object-contain"
        />
      );
    case "warranty":
      return (
        <img
          aria-hidden
          src="/warranty_ribbon.svg"
          alt=""
          className="h-12 w-12 object-contain"
        />
      );
    case "badge":
      return (
        <svg aria-hidden className="h-12 w-12" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 4l4 4 6-.5-.5 6 4 4-4 4 .5 6-6-.5-4 4-4-4-6 .5.5-6-4-4 4-4-.5-6 6 .5 4-4z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="6" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case "leaf":
      return (
        <svg aria-hidden className="h-12 w-12" viewBox="0 0 48 48" fill="none">
          <path
            d="M40 10C23 10 10 21 10 34c0 3 2 6 6 6 12 0 17-15 24-24"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20 30c2 1 5 3 7 6"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "bowl":
      return (
        <svg aria-hidden className="h-12 w-12" viewBox="0 0 48 48" fill="none">
          <path
            d="M10 20h28a10 10 0 01-10 10H20A10 10 0 0110 20z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 10c0 2-1 3-3 4 2 1 3 2 3 4"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M30 10c0 2-1 3-3 4 2 1 3 2 3 4"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18 10c0 2-1 3-3 4 2 1 3 2 3 4"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18 26h12"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "heart":
      return (
        <svg aria-hidden className="h-12 w-12" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 38s-10-6-13-12c-2-4-1-10 3-12 4-2 8 0 10 4 2-4 6-6 10-4 4 2 5 8 3 12-3 6-13 12-13 12z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 8v4"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17 10l1 3"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M31 10l-1 3"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "medal":
      return (
        <svg aria-hidden className="h-12 w-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="20" r="8" stroke={stroke} strokeWidth="2" />
          <path
            d="M20 28l-2 10 6-4 6 4-2-10"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 16l1.2 2.4 2.6.4-1.9 1.8.5 2.6L24 22l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4L24 16z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shield":
    default:
      return (
        <svg aria-hidden className="h-12 w-12" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 6l14 6v10c0 8-6 12-14 16-8-4-14-8-14-16V12l14-6z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 18v8m-4-4h8"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
