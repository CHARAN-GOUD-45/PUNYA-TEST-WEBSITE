import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products, categories, occasions, budgetRanges, recipients } from "@/lib/products";
import { SlidersHorizontal, X } from "lucide-react";

export const Route = createFileRoute("/gifting")({
  head: () => ({
    meta: [
      { title: "Corporate Gifting Catalog — Punya Ventures" },
      { name: "description", content: "Browse our premium corporate gifting catalog. Filter by category, occasion, budget, recipient and more." },
      { property: "og:title", content: "Corporate Gifting Catalog — Punya Ventures" },
      { property: "og:description", content: "Premium corporate gifting catalog with custom branding and bulk pricing." },
    ],
  }),
  component: GiftingPage,
});

function GiftingPage() {
  const [cat, setCat] = useState<string>("");
  const [occ, setOcc] = useState<string>("");
  const [budget, setBudget] = useState<{ min: number; max: number } | null>(null);
  const [recipient, setRecipient] = useState<string>("");
  const [bulkOnly, setBulkOnly] = useState(false);
  const [custOnly, setCustOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    let r = [...products];
    if (cat) r = r.filter((p) => p.category === cat);
    if (occ) r = r.filter((p) => p.occasion.includes(occ));
    if (budget) r = r.filter((p) => p.price >= budget.min && p.price <= budget.max);
    if (recipient) r = r.filter((p) => p.recipient.includes(recipient));
    if (custOnly) r = r.filter((p) => p.customizable);
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [cat, occ, budget, recipient, bulkOnly, custOnly, sort]);

  return (
    <div>
      <section className="bg-gradient-luxury border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold">Corporate gifting</div>
          <h1 className="mt-3 font-display text-4xl lg:text-6xl text-primary">The Gifting Atelier</h1>
          <div className="gold-divider mt-4" />
          <p className="mt-5 text-muted-foreground max-w-2xl">A curated catalog of premium products — every piece refined for the modern enterprise.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-[280px_1fr] gap-10">
        {/* Sidebar */}
        <aside className={`${open ? "fixed inset-0 z-50 bg-background overflow-auto p-6" : "hidden"} lg:block lg:static lg:p-0`}>
          {open && (
            <div className="flex justify-between items-center mb-6 lg:hidden">
              <div className="font-display text-xl">Filters</div>
              <button onClick={() => setOpen(false)}><X /></button>
            </div>
          )}
          <FilterGroup label="Category">
            <Pill active={!cat} onClick={() => setCat("")}>All</Pill>
            {categories.map((c) => <Pill key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Pill>)}
          </FilterGroup>
          <FilterGroup label="Occasion">
            <Pill active={!occ} onClick={() => setOcc("")}>All</Pill>
            {occasions.map((o) => <Pill key={o} active={occ === o} onClick={() => setOcc(o)}>{o}</Pill>)}
          </FilterGroup>
          <FilterGroup label="Budget">
            <Pill active={!budget} onClick={() => setBudget(null)}>Any</Pill>
            {budgetRanges.map((b) => <Pill key={b.label} active={budget?.min === b.min} onClick={() => setBudget({ min: b.min, max: b.max })}>{b.label}</Pill>)}
          </FilterGroup>
          <FilterGroup label="Recipient">
            <Pill active={!recipient} onClick={() => setRecipient("")}>Anyone</Pill>
            {recipients.map((r) => <Pill key={r} active={recipient === r} onClick={() => setRecipient(r)}>{r}</Pill>)}
          </FilterGroup>
          <FilterGroup label="Personalization">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={custOnly} onChange={(e) => setCustOnly(e.target.checked)} className="accent-[var(--gold)]" />
              Customizable only
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer mt-2">
              <input type="checkbox" checked={bulkOnly} onChange={(e) => setBulkOnly(e.target.checked)} className="accent-[var(--gold)]" />
              Bulk-ready (50+)
            </label>
          </FilterGroup>
        </aside>

        {/* Catalog */}
        <div>
          <div className="flex items-center justify-between mb-6 gap-3">
            <div className="text-sm text-muted-foreground">{filtered.length} products</div>
            <div className="flex items-center gap-3">
              <button onClick={() => setOpen(true)} className="lg:hidden inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border text-sm">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-full border border-border bg-card px-4 text-sm">
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Link key={p.id} to="/product/$id" params={{ id: p.id }}>
                <ProductCard product={p} />
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">No products match your filters.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-7 pb-6 border-b border-border last:border-0">
      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
function Pill({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`px-3 h-8 rounded-full text-xs border transition-colors ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-gold"}`}>
      {children}
    </button>
  );
}
