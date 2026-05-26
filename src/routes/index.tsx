import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-gifts.jpg";
import giftImg1 from "@/assets/coll-welcome.jpg";
import giftImg2 from "@/assets/coll-leadership.jpg";
import giftImg3 from "@/assets/coll-festive.jpg";
import giftImg4 from "@/assets/coll-wellness.jpg";
import trainingImg1 from "@/assets/cat-training.jpg";
import trainingImg2 from "@/assets/cat-executive.jpg";
import trainingImg3 from "@/assets/cat-office.jpg";
import quoteImg from "@/assets/about-product.jpg";
import {
  ArrowRight,
  BadgeCheck,
  Truck,
  Gift,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Punya Ventures — Corporate Gifting & Training Solutions" },
      {
        name: "description",
        content:
          "Premium gifting and transformational training that enhance engagement and elevate workplace relationships.",
      },
      { property: "og:title", content: "Punya Ventures — Corporate Gifting & Training" },
      {
        property: "og:description",
        content: "Thoughtful gifts and learning experiences for India's most admired brands.",
      },
    ],
  }),
  component: HomePage,
});

const giftingImages = [giftImg1, giftImg2, giftImg3, giftImg4];
const trainingImages = [trainingImg1, trainingImg2, trainingImg3];

const trustedCompanies = [
  "TATA",
  "INFOSYS",
  "RELIANCE",
  "WIPRO",
  "MAHINDRA",
  "HDFC",
];

const features = [
  { icon: BadgeCheck, title: "Premium Quality", desc: "Hand-finished, refined every time." },
  { icon: Truck, title: "Timely Delivery", desc: "Pan-India dispatch you can count on." },
  { icon: Gift, title: "Customised Solutions", desc: "Bespoke kits tailored to your culture." },
  { icon: Headphones, title: "Dedicated Support", desc: "A personal manager, end to end." },
];

const testimonials = [
  {
    name: "Priya Mehta",
    role: "CPO, Fintech",
    quote:
      "Every box feels intentional, premium and unmistakably us. Punya transformed how we recognise people.",
  },
  {
    name: "Arjun Kapoor",
    role: "Head of HR, Tech Co.",
    quote:
      "From onboarding kits to Diwali hampers, the consistency and craftsmanship have been outstanding.",
  },
  {
    name: "Riya Sharma",
    role: "L&D Director",
    quote:
      "Their training kits paired with our workshops set a new bar for corporate gifting in India.",
  },
  {
    name: "Karan Shah",
    role: "VP People, SaaS",
    quote:
      "Refined, premium and effortlessly executed. Our leadership gifts have never felt this considered.",
  },
  {
    name: "Neha Iyer",
    role: "HR Director, Pharma",
    quote:
      "A genuine partner — they understood our culture and shipped something truly memorable.",
  },
];

function HomePage() {
  return (
    <div>
      <HeroSection />
      <TrustedSection />
      <WhyChooseUs />
      <FeatureStrip />
      <Testimonials />
      <QuoteSection />
    </div>
  );
}

/* ───────────────── HERO ───────────────── */
function HeroSection() {
  return (
    <section className="relative">
      <div className="relative h-[480px] md:h-[560px] lg:h-[620px] overflow-hidden">
        <img
          src={heroImg}
          alt="Corporate gifting and training experiences"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/55 via-navy/20 to-transparent" />
        <div className="leaf-shadow absolute inset-0 opacity-50" />

        <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-start lg:items-center pt-10 lg:pt-0">
          <div className="bg-navy/85 backdrop-blur-md text-cream rounded-xl p-7 sm:p-9 max-w-xl shadow-luxury border border-cream/10 animate-fade-up">
            <div className="text-[10px] tracking-[0.32em] text-gold uppercase">
              Punya Ventures
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.1] tracking-tight">
              CORPORATE GIFTING AND<br />TRAINING SOLUTIONS
            </h1>
            <div className="gold-divider mt-4" />
            <p className="mt-5 text-cream/80 text-[14px] leading-[1.7] font-light max-w-md">
              Premium gifting and transformational training that enhance engagement and
              elevate workplace relationships.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/gifting"
                className="group inline-flex items-center gap-2 px-6 h-11 rounded-md bg-gradient-gold text-navy text-[12px] font-semibold tracking-[0.18em] uppercase hover:opacity-95 transition-all"
              >
                Explore Gifting <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/training"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-md border border-cream/40 text-cream text-[12px] font-medium tracking-[0.18em] uppercase hover:bg-cream hover:text-navy transition-colors"
              >
                Explore Offers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── TRUSTED ───────────────── */
function TrustedSection() {
  return (
    <section className="bg-background py-14 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-[11px] uppercase tracking-[0.32em] text-primary font-medium">
          Trusted by Companies
        </div>
        <div className="gold-divider mx-auto mt-3" />
        <div className="mt-8 grid grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-5 items-center justify-items-center opacity-70">
          {trustedCompanies.map((c) => (
            <div
              key={c}
              className="font-display tracking-[0.22em] text-[15px] text-muted-foreground hover:text-primary transition-colors"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────── WHY CHOOSE US ───────────────── */
function useAutoIndex(length: number, intervalMs: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (length <= 1) return;
    const t = setInterval(() => setI((v) => (v + 1) % length), intervalMs);
    return () => clearInterval(t);
  }, [length, intervalMs]);
  return [i, setI] as const;
}

function CrossfadeStack({ images, alt }: { images: string[]; alt: string }) {
  const [i] = useAutoIndex(images.length, 3000);
  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl shadow-soft border border-border bg-secondary">
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`${alt} ${idx + 1}`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent pointer-events-none" />
    </div>
  );
}

function WhyChooseUs() {
  // Use the same gifting set across 4 columns offset by index for staggered auto rotation
  const giftCols = [0, 1, 2, 3].map((offset) =>
    giftingImages.map((_, idx) => giftingImages[(idx + offset) % giftingImages.length])
  );

  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl lg:text-4xl text-primary tracking-tight">
          Why Choose Us
        </h2>
        <div className="gold-divider mx-auto mt-4" />

        <div className="mt-14 grid lg:grid-cols-[1.6fr_auto_1fr] gap-10 lg:gap-14 items-start">
          {/* Gifting */}
          <div>
            <p className="text-[13px] text-muted-foreground text-left mb-5 font-light">
              We provide premium gifting sections which contain&nbsp;
              <span className="text-primary font-medium">curated corporate hampers</span>.
            </p>
            <div className="grid grid-cols-4 gap-3">
              {giftCols.map((col, idx) => (
                <CrossfadeStack
                  key={idx}
                  images={col}
                  alt="Premium gifting"
                />
              ))}
            </div>
            <Link
              to="/gifting"
              className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold hover:text-primary transition-colors"
            >
              Explore Gifting <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* divider */}
          <div className="hidden lg:block w-px bg-border self-stretch" />

          {/* Training */}
          <div>
            <p className="text-[13px] text-muted-foreground text-left mb-5 font-light">
              And&nbsp;<span className="text-primary font-medium">interesting training sections</span>
              &nbsp;designed to elevate teams.
            </p>
            <CrossfadeStack images={trainingImages} alt="Corporate training" />
            <Link
              to="/training"
              className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold hover:text-primary transition-colors"
            >
              Explore Training <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── FEATURE STRIP ───────────────── */
function FeatureStrip() {
  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-navy rounded-2xl border border-gold/20 shadow-luxury px-6 py-7 lg:px-10 lg:py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-2">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`flex flex-col items-center text-center text-cream px-3 ${
                i < features.length - 1 ? "lg:border-r lg:border-cream/10" : ""
              }`}
            >
              <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-3">
                <f.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-medium text-gold">
                {f.title}
              </div>
              <div className="mt-1.5 text-[11.5px] text-cream/65 leading-relaxed font-light max-w-[180px]">
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────── TESTIMONIALS ───────────────── */
function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 5;
  const totalPages = Math.max(1, Math.ceil(testimonials.length / perPage));
  const start = page * perPage;
  const visible = testimonials.slice(start, start + perPage);

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex px-5 h-9 items-center rounded-md bg-primary text-cream text-[11px] uppercase tracking-[0.28em] shadow-soft">
          Testimonials
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 items-center">
          {visible.map((t, idx) => {
            const featured = idx === 2;
            return (
              <div
                key={t.name + idx}
                className={`luxury-card p-5 text-left transition-all ${
                  featured ? "lg:scale-110 lg:py-7 bg-cream" : "bg-secondary/60"
                }`}
              >
                <Quote className="w-5 h-5 text-gold" />
                <p className="mt-3 text-[12.5px] text-muted-foreground leading-[1.7] font-light line-clamp-4">
                  "{t.quote}"
                </p>
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="text-[12px] font-medium text-primary">{t.name}</div>
                  <div className="text-[10.5px] text-muted-foreground">{t.role}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-cream hover:border-primary transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-cream hover:border-primary transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── QUOTE SECTION ───────────────── */
function QuoteSection() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-luxury" />
      <div className="leaf-shadow absolute inset-0 opacity-60" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center lg:justify-start">
          <div className="relative">
            <div className="absolute -inset-8 bg-gold/20 rounded-[2rem] blur-2xl" />
            <img
              src={quoteImg}
              alt="Premium corporate gift box"
              className="relative rounded-2xl shadow-luxury max-w-xs w-full animate-float-slow"
            />
          </div>
        </div>
        <div className="text-center lg:text-left">
          <Quote className="w-8 h-8 text-gold mx-auto lg:mx-0" />
          <p className="mt-4 font-display text-2xl lg:text-3xl text-primary leading-[1.35] italic">
            "We deliver not just gifts, but expressions of excellence. Where every occasion
            is honoured with grace and elegance."
          </p>
          <div className="gold-divider mt-6 mx-auto lg:mx-0" />
        </div>
      </div>
    </section>
  );
}
