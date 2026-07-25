import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  ArrowRight, Check, ChevronDown, ChevronRight, Filter, Grid3x3, Layers,
  Palette, Printer, Search, Shapes, SlidersHorizontal, X,
} from "lucide-react";
import { Navbar } from "@/components/keon/Navbar";
import { Footer } from "@/components/keon/Footer";
import { LabelSheet } from "@/components/keon/LabelSheet";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Coloured Laser Labels — A4 Fluorescent & Matt White | Keon Labels" },
      { name: "description", content: "Blank A4 coloured self-adhesive laser labels — fluorescent pink, yellow, green, orange plus matt white, brown kraft and clear. Fast Australian dispatch." },
      { property: "og:title", content: "Coloured Laser Labels — Keon Labels" },
      { property: "og:description", content: "Shop A4 coloured laser label sheets in fluorescent and premium finishes for shipping, product and office labelling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductListingPage,
});

/* ---------- Data ---------- */

type Shape = "rectangle" | "square" | "circle" | "sra3";
type Printer = "Laser" | "Inkjet" | "Laser + Inkjet";

const COLOURS = [
  { key: "matt-white", label: "Matt White", swatch: "#F7F5F2" },
  { key: "cast-gloss", label: "Cast Gloss White", swatch: "#FFFFFF" },
  { key: "brown-kraft", label: "Brown Kraft", swatch: "#B78751" },
  { key: "fluoro-pink", label: "Fluoro Pink", swatch: "#FF3E9C" },
  { key: "fluoro-yellow", label: "Fluoro Yellow", swatch: "#F7EE3B" },
  { key: "fluoro-green", label: "Fluoro Green", swatch: "#B6E62A" },
  { key: "fluoro-orange", label: "Fluoro Orange", swatch: "#FF7A2A" },
  { key: "fluoro-red", label: "Fluoro Red", swatch: "#FF4B4B" },
  { key: "poly-white", label: "Poly Laser White", swatch: "#F0F0F1" },
  { key: "poly-clear", label: "Poly Laser Clear", swatch: "#E6EEF2" },
  { key: "wine-matt", label: "Wine Matt", swatch: "#6D1F2E" },
] as const;

const SHAPES: { key: Shape; label: string; icon: typeof Grid3x3 }[] = [
  { key: "rectangle", label: "Rectangle", icon: Grid3x3 },
  { key: "square", label: "Square", icon: Grid3x3 },
  { key: "circle", label: "Circle", icon: Grid3x3 },
  { key: "sra3", label: "SRA3", icon: Layers },
];

type Product = {
  id: string;
  name: string;
  colour: (typeof COLOURS)[number]["key"];
  shape: Shape;
  rows: number;
  cols: number;
  size: string;
  perSheet: number;
  printer: Printer;
  price: number;
  badge?: string;
};

const PRODUCTS: Product[] = [
  { id: "p1", name: "Matt White Rectangle A4 · 99.1 × 67.7 mm", colour: "matt-white", shape: "rectangle", rows: 8, cols: 3, size: "99.1 × 67.7 mm", perSheet: 24, printer: "Laser + Inkjet", price: 34, badge: "Bestseller" },
  { id: "p2", name: "Fluoro Pink Rectangle A4 · 63.5 × 38.1 mm", colour: "fluoro-pink", shape: "rectangle", rows: 8, cols: 3, size: "63.5 × 38.1 mm", perSheet: 24, printer: "Laser", price: 42 },
  { id: "p3", name: "Fluoro Yellow Rectangle A4 · 99.1 × 67.7 mm", colour: "fluoro-yellow", shape: "rectangle", rows: 8, cols: 3, size: "99.1 × 67.7 mm", perSheet: 24, printer: "Laser", price: 42 },
  { id: "p4", name: "Fluoro Green Square A4 · 45 × 45 mm", colour: "fluoro-green", shape: "square", rows: 6, cols: 4, size: "45 × 45 mm", perSheet: 24, printer: "Laser", price: 46 },
  { id: "p5", name: "Fluoro Orange Circle A4 · 40 mm Ø", colour: "fluoro-orange", shape: "circle", rows: 8, cols: 6, size: "40 mm Ø", perSheet: 48, printer: "Laser", price: 48 },
  { id: "p6", name: "Fluoro Red Rectangle A4 · 99.1 × 33.9 mm", colour: "fluoro-red", shape: "rectangle", rows: 8, cols: 3, size: "99.1 × 33.9 mm", perSheet: 24, printer: "Laser", price: 42 },
  { id: "p7", name: "Brown Kraft Rectangle A4 · 63.5 × 38.1 mm", colour: "brown-kraft", shape: "rectangle", rows: 8, cols: 3, size: "63.5 × 38.1 mm", perSheet: 24, printer: "Laser + Inkjet", price: 38 },
  { id: "p8", name: "Brown Kraft Circle A4 · 45 mm Ø", colour: "brown-kraft", shape: "circle", rows: 8, cols: 6, size: "45 mm Ø", perSheet: 48, printer: "Laser + Inkjet", price: 40 },
  { id: "p9", name: "Cast Gloss White Rectangle A4 · 99.1 × 67.7 mm", colour: "cast-gloss", shape: "rectangle", rows: 8, cols: 3, size: "99.1 × 67.7 mm", perSheet: 24, printer: "Laser", price: 44, badge: "Premium" },
  { id: "p10", name: "Cast Gloss Square A4 · 45 × 45 mm", colour: "cast-gloss", shape: "square", rows: 6, cols: 4, size: "45 × 45 mm", perSheet: 24, printer: "Laser", price: 44 },
  { id: "p11", name: "Poly Laser White Rectangle A4 · 99.1 × 67.7 mm", colour: "poly-white", shape: "rectangle", rows: 8, cols: 3, size: "99.1 × 67.7 mm", perSheet: 24, printer: "Laser", price: 58, badge: "Waterproof" },
  { id: "p12", name: "Poly Laser Clear Rectangle A4 · 63.5 × 38.1 mm", colour: "poly-clear", shape: "rectangle", rows: 8, cols: 3, size: "63.5 × 38.1 mm", perSheet: 24, printer: "Laser", price: 62 },
  { id: "p13", name: "Matt White Circle A4 · 45 mm Ø", colour: "matt-white", shape: "circle", rows: 8, cols: 6, size: "45 mm Ø", perSheet: 48, printer: "Laser + Inkjet", price: 36 },
  { id: "p14", name: "Matt White Square A4 · 45 × 45 mm", colour: "matt-white", shape: "square", rows: 6, cols: 4, size: "45 × 45 mm", perSheet: 24, printer: "Laser + Inkjet", price: 34 },
  { id: "p15", name: "Wine Matt SRA3 · 4-up", colour: "wine-matt", shape: "sra3", rows: 1, cols: 4, size: "SRA3 4-up", perSheet: 4, printer: "Laser", price: 78, badge: "Wine" },
  { id: "p16", name: "Matt White SRA3 · 4-up", colour: "matt-white", shape: "sra3", rows: 1, cols: 4, size: "SRA3 4-up", perSheet: 4, printer: "Laser", price: 62 },
  { id: "p17", name: "Fluoro Pink Circle A4 · 25 mm Ø", colour: "fluoro-pink", shape: "circle", rows: 8, cols: 6, size: "25 mm Ø", perSheet: 48, printer: "Laser", price: 46 },
  { id: "p18", name: "Fluoro Yellow Square A4 · 45 × 45 mm", colour: "fluoro-yellow", shape: "square", rows: 6, cols: 4, size: "45 × 45 mm", perSheet: 24, printer: "Laser", price: 46 },
];

const PRINTERS: Printer[] = ["Laser", "Inkjet", "Laser + Inkjet"];

const PAGE_SIZE = 8;

/* ---------- Page ---------- */

function ProductListingPage() {
  const [query, setQuery] = useState("");
  const [colour, setColour] = useState<string | null>(null);
  const [shape, setShape] = useState<Shape | null>(null);
  const [printer, setPrinter] = useState<Printer | null>(null);
  const [sort, setSort] = useState<"popular" | "price-asc" | "price-desc">("popular");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (colour && p.colour !== colour) return false;
      if (shape && p.shape !== shape) return false;
      if (printer && p.printer !== printer) return false;
      if (query.trim() && !p.name.toLowerCase().includes(query.trim().toLowerCase())) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, colour, shape, printer, sort]);

  const shown = filtered.slice(0, visible);
  const canLoadMore = visible < filtered.length;

  const resetFilters = () => { setColour(null); setShape(null); setPrinter(null); setQuery(""); setVisible(PAGE_SIZE); };
  const activeCount = (colour ? 1 : 0) + (shape ? 1 : 0) + (printer ? 1 : 0) + (query ? 1 : 0);

  return (
    <div className="min-h-screen bg-hero-mesh">
      <Navbar />

      {/* Hero banner */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--violet-tint)]/60 via-white to-white" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--violet)]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-[var(--muted-foreground)]">
            <Link to="/" className="hover:text-[var(--violet)]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>Labels</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[var(--foreground)] font-semibold">Coloured Laser Labels</span>
          </nav>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--violet)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--violet-dark)]">
                <Palette className="h-3.5 w-3.5" /> Coloured Label Range
              </span>
              <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight">Coloured Laser Labels</h1>
              <p className="mt-4 max-w-2xl text-[var(--muted-foreground)] leading-relaxed">
                Premium blank A4 coloured self-adhesive labels for laser printing. Choose fluorescent, matt, cast
                gloss, brown kraft or synthetic finishes across rectangle, square, circle and SRA3 formats.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { k: `${PRODUCTS.length}+`, v: "Variants" },
                { k: "24–48h", v: "Dispatch" },
                { k: "No min.", v: "Spend" },
              ].map((t) => (
                <div key={t.v} className="rounded-2xl bg-white/70 border border-[var(--border)] backdrop-blur-sm p-4">
                  <div className="text-2xl font-extrabold violet-gradient-text">{t.k}</div>
                  <div className="mt-1 text-xs text-[var(--muted-foreground)]">{t.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Colour swatches */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--violet)]">Colour selection</div>
            <h2 className="mt-1 text-xl md:text-2xl font-extrabold">Pick a finish</h2>
          </div>
          {colour && (
            <button onClick={() => setColour(null)} className="text-sm font-semibold text-[var(--violet-dark)] hover:text-[var(--violet)] inline-flex items-center gap-1">
              Clear <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {COLOURS.map((c) => {
            const active = colour === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setColour(active ? null : c.key)}
                aria-pressed={active}
                className={`group flex items-center gap-2 rounded-full border-2 pl-1.5 pr-4 py-1 transition-all ${
                  active ? "border-[var(--violet)] bg-[var(--violet-tint)] shadow-sm" : "border-[var(--border)] bg-white hover:border-[var(--violet)]/40"
                }`}
              >
                <span
                  className="h-7 w-7 rounded-full border border-black/10"
                  style={{ background: c.swatch }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold">{c.label}</span>
                {active && <Check className="h-3.5 w-3.5 text-[var(--violet)]" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters bar + grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar filters (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 font-bold">
                  <SlidersHorizontal className="h-4 w-4 text-[var(--violet)]" /> Filters
                </div>
                {activeCount > 0 && (
                  <button onClick={resetFilters} className="text-xs font-semibold text-[var(--violet)] hover:underline">Reset</button>
                )}
              </div>
              <FilterGroups
                query={query} setQuery={setQuery}
                shape={shape} setShape={setShape}
                printer={printer} setPrinter={setPrinter}
              />
            </div>
          </aside>

          {/* Main column */}
          <div>
            {/* Toolbar */}
            <div className="glass-card rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-foreground)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }}
                  placeholder="Search size, colour, material…"
                  className="w-full rounded-full border border-[var(--border)] bg-white/80 pl-9 pr-4 py-2 text-sm focus:border-[var(--violet)] focus:outline-none focus:ring-2 focus:ring-[var(--violet)]/20"
                />
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <label className="text-xs font-semibold text-[var(--muted-foreground)]">Sort</label>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as typeof sort)}
                    className="appearance-none rounded-full border border-[var(--border)] bg-white/80 pl-3 pr-8 py-2 text-sm font-semibold focus:border-[var(--violet)] focus:outline-none"
                  >
                    <option value="popular">Popular</option>
                    <option value="price-asc">Price · low to high</option>
                    <option value="price-desc">Price · high to low</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--violet)]" />
                </div>
              </div>
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 rounded-full bg-[var(--violet)] px-4 py-2 text-sm font-semibold text-white"
              >
                <Filter className="h-4 w-4" /> Filters {activeCount > 0 && <span className="rounded-full bg-white/20 px-1.5 text-[10px]">{activeCount}</span>}
              </button>
            </div>

            {/* Active chips */}
            {activeCount > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {colour && <Chip label={COLOURS.find((c) => c.key === colour)?.label ?? ""} onClear={() => setColour(null)} />}
                {shape && <Chip label={`Shape: ${shape}`} onClear={() => setShape(null)} />}
                {printer && <Chip label={printer} onClear={() => setPrinter(null)} />}
                {query && <Chip label={`"${query}"`} onClear={() => setQuery("")} />}
              </div>
            )}

            <div className="mt-4 text-sm text-[var(--muted-foreground)]">
              Showing <span className="font-bold text-[var(--foreground)]">{shown.length}</span> of {filtered.length} products
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="mt-8 glass-card rounded-3xl p-10 text-center">
                <p className="font-bold">No products match your filters.</p>
                <button onClick={resetFilters} className="btn-primary mt-4">Reset filters</button>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {shown.map((p, i) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, delay: (i % PAGE_SIZE) * 0.03 }}
                    >
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {canLoadMore && (
              <div className="mt-10 text-center">
                <button onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-secondary">
                  Load more <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom content */}
      <section className="bg-[var(--violet-tint)]/40 border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--violet)]">About the range</div>
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold">Blank coloured labels for every application</h2>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              Keon's coloured laser range covers fluorescent attention-grabbers, premium cast gloss for retail
              product packaging, recycled brown kraft for artisan brands, and synthetic Poly Laser stock for
              water-resistant use. Print in-house on demand — no minimum spend, no waste.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 text-sm">
              {[
                "Compatible with laser printers",
                "Permanent adhesive standard",
                "Australian-made materials",
                "Bulk discounts applied online",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--violet)]" /> {f}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Shapes, t: "Multiple shapes", d: "Rectangle, square, circle & SRA3" },
              { icon: Palette, t: "11 finishes", d: "Fluoro, matt, gloss, kraft, poly" },
              { icon: Layers, t: "24–48 per sheet", d: "Popular die-cut layouts" },
              { icon: Printer, t: "Laser ready", d: "Optimised for laser printing" },
            ].map((x) => {
              const Icon = x.icon;
              return (
                <div key={x.t} className="rounded-2xl bg-white p-5 border border-[var(--border)] shadow-sm">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--violet)] to-[var(--violet-dark)] text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="mt-3 font-bold text-sm">{x.t}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">{x.d}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--violet-dark)]/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileFiltersOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 24, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white p-6 shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="font-bold inline-flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-[var(--violet)]" /> Filters</div>
                <button aria-label="Close filters" onClick={() => setMobileFiltersOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-[var(--violet-tint)]">
                  <X className="h-5 w-5 text-[var(--violet-dark)]" />
                </button>
              </div>
              <FilterGroups
                query={query} setQuery={setQuery}
                shape={shape} setShape={setShape}
                printer={printer} setPrinter={setPrinter}
              />
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button onClick={resetFilters} className="btn-secondary">Reset</button>
                <button onClick={() => setMobileFiltersOpen(false)} className="btn-primary">Apply</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Sub components ---------- */

function FilterGroups({
  query, setQuery, shape, setShape, printer, setPrinter,
}: {
  query: string; setQuery: (v: string) => void;
  shape: Shape | null; setShape: (v: Shape | null) => void;
  printer: Printer | null; setPrinter: (v: Printer | null) => void;
}) {
  return (
    <div className="mt-5 space-y-6">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">Search</div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-foreground)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="w-full rounded-full border border-[var(--border)] bg-white pl-9 pr-3 py-2 text-sm focus:border-[var(--violet)] focus:outline-none focus:ring-2 focus:ring-[var(--violet)]/20"
          />
        </div>
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">Shape</div>
        <div className="grid grid-cols-2 gap-2">
          {SHAPES.map((s) => {
            const active = shape === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setShape(active ? null : s.key)}
                className={`rounded-xl border-2 px-3 py-2 text-xs font-semibold transition-all ${
                  active ? "border-[var(--violet)] bg-[var(--violet-tint)] text-[var(--violet-dark)]" : "border-[var(--border)] bg-white hover:border-[var(--violet)]/40"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">Printer</div>
        <div className="flex flex-col gap-2">
          {PRINTERS.map((p) => {
            const active = printer === p;
            return (
              <button
                key={p}
                onClick={() => setPrinter(active ? null : p)}
                className={`rounded-xl border-2 px-3 py-2 text-xs font-semibold text-left transition-all ${
                  active ? "border-[var(--violet)] bg-[var(--violet-tint)] text-[var(--violet-dark)]" : "border-[var(--border)] bg-white hover:border-[var(--violet)]/40"
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--violet-tint)] px-3 py-1 text-xs font-semibold text-[var(--violet-dark)]">
      {label}
      <button onClick={onClear} aria-label={`Remove ${label}`} className="grid h-4 w-4 place-items-center rounded-full hover:bg-[var(--violet)]/20">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  const c = COLOURS.find((x) => x.key === product.colour);
  return (
    <Link to="/product" className="group block glass-card rounded-3xl overflow-hidden transition-all hover:-translate-y-1 hover:violet-glow">
      <div
        className="relative aspect-[3/4] p-4 flex items-center justify-center"
        // style={{
        //   background: `linear-gradient(135deg, ${c?.swatch ?? "#F5ECF7"} 0%, rgba(255,255,255,0.6) 120%)`,
        // }}
      >
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-[var(--violet)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
            {product.badge}
          </span>
        )}
        <LabelSheet
          shape={product.shape}
          rows={product.rows}
          cols={product.cols}
          className="max-h-full w-auto drop-shadow-lg"
          tone={product.colour === "matt-white" || product.colour === "poly-white" || product.colour === "cast-gloss" ? "light" : "dark"}
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--violet)]">
          <span>{c?.label}</span>
          <span className="text-[var(--muted-foreground)]">· {product.printer}</span>
        </div>
        <h3 className="mt-1 font-bold text-sm leading-snug line-clamp-2">{product.name}</h3>
        <div className="mt-1 text-xs text-[var(--muted-foreground)]">{product.perSheet} per sheet · {product.size}</div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">From</div>
            <div className="font-extrabold violet-gradient-text">${product.price.toFixed(2)}</div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--violet-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--violet-dark)] group-hover:bg-[var(--violet)] group-hover:text-white transition-colors">
            View <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}
