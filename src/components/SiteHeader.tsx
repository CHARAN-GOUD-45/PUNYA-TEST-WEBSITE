import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, ShoppingBag, Heart, Menu, X, User, Home, Compass } from "lucide-react";

const secondaryLinks = [
  { label: "Employee Gifting", to: "/gifting" },
  { label: "Calendar Special Dates", to: "/gifting" },
  { label: "Business Gifts", to: "/gifting" },
  { label: "Officials", to: "/gifting" },
  { label: "Training", to: "/training" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const showExploreTraining = pathname.startsWith("/gifting");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-navy text-cream text-[11px] py-2 text-center px-4 font-light tracking-[0.2em] uppercase">
        Pan-India Delivery · Custom Branding · Bulk Corporate Orders
      </div>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-soft"
            : "bg-background border-b border-border/60"
        }`}
      >
        {/* TOP ROW — logo + icons + about */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-full border-2 border-gold/60 flex items-center justify-center text-navy font-display text-lg shadow-gold bg-gradient-gold">
                P
              </div>
              <div className="leading-none">
                <div className="font-display text-[22px] tracking-[0.18em] text-primary">
                  ·PUNYA·
                </div>
                <div className="text-[9px] tracking-[0.4em] text-muted-foreground uppercase text-center mt-0.5">
                  Ventures
                </div>
              </div>
            </Link>

            <div className="flex items-center gap-1 sm:gap-2">
              <IconBtn aria-label="Search"><Search className="w-[18px] h-[18px]" /></IconBtn>
              <IconBtn aria-label="Wishlist"><Heart className="w-[18px] h-[18px]" /></IconBtn>
              <IconBtn aria-label="Cart">
                <ShoppingBag className="w-[18px] h-[18px]" />
                <span className="absolute top-1 right-1 w-4 h-4 text-[10px] rounded-full bg-gold text-gold-foreground flex items-center justify-center font-medium">
                  0
                </span>
              </IconBtn>
              <IconBtn aria-label="Account"><User className="w-[18px] h-[18px]" /></IconBtn>
              <IconBtn aria-label="Home" asChild>
                <Link to="/" className="w-10 h-10 flex items-center justify-center relative">
                  <Home className="w-[18px] h-[18px]" />
                </Link>
              </IconBtn>
              <Link
                to="/about"
                className="hidden sm:inline-flex ml-3 text-sm text-foreground/80 hover:text-primary transition-colors tracking-wide"
                activeProps={{ className: "text-primary font-medium" }}
              >
                about
              </Link>
              <button
                className="lg:hidden w-10 h-10 flex items-center justify-center ml-1"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* SECONDARY NAV ROW */}
        <div className="hidden lg:block border-t border-border/60 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-12 gap-6">
              {showExploreTraining ? (
                <Link
                  to="/training"
                  className="inline-flex items-center gap-2 px-5 h-9 rounded-md bg-primary text-primary-foreground text-[11px] font-medium tracking-[0.18em] uppercase hover:bg-primary/90 transition-colors shadow-soft"
                >
                  <Compass className="w-3.5 h-3.5 text-gold" /> Explore Training
                </Link>
              ) : (
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Curated Categories
                </span>
              )}
              <div className="h-5 w-px bg-border" />
              <nav className="flex items-center gap-7 text-[13px]">
                {secondaryLinks.map((l) => (
                  <Link
                    key={l.label}
                    to={l.to}
                    className="text-foreground/75 hover:text-primary transition-colors lowercase tracking-wide"
                    activeProps={{ className: "text-primary font-medium" }}
                  >
                    {l.label.toLowerCase()}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* MOBILE */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-background animate-fade-in">
            <div className="px-4 py-4 flex flex-col">
              {showExploreTraining && (
                <Link to="/training" onClick={() => setMobileOpen(false)} className="mb-2 inline-flex justify-center items-center gap-2 px-5 h-10 rounded-md bg-primary text-primary-foreground text-xs uppercase tracking-[0.2em]">
                  <Compass className="w-4 h-4 text-gold" /> Explore Training
                </Link>
              )}
              {secondaryLinks.map((l) => (
                <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)} className="py-3 border-b border-border text-sm">
                  {l.label}
                </Link>
              ))}
              <Link to="/bulk-orders" onClick={() => setMobileOpen(false)} className="mt-4 inline-flex justify-center px-5 h-11 items-center rounded-full bg-primary text-primary-foreground text-sm">
                Request Quote
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

function IconBtn({
  children,
  asChild,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  if (asChild) return <>{children}</>;
  return (
    <button
      {...rest}
      className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary transition-colors text-foreground/80"
    >
      {children}
    </button>
  );
}
