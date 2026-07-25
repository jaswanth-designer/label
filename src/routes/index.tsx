import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Award, Check, ChevronDown, ChevronLeft, ChevronRight,
  Circle, Clock, Droplets, FileText, Flame, Mail, Package, Printer, RectangleHorizontal,
  Shapes, Shield, Snowflake, Sparkles, Square, Truck, Users, Zap,
} from "lucide-react";
import { Navbar } from "@/components/keon/Navbar";
import { Footer } from "@/components/keon/Footer";
import { LabelSheet } from "@/components/keon/LabelSheet";
import storyImg from "@/assets/story-workshop.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Keon Labels — Australian-Made A4 Self-Adhesive Labels Since 1977" },
      { name: "description", content: "Buy blank A4 self-adhesive label sheets for laser and inkjet printers. Australian family-owned, 45+ years' experience, fast 24–48h dispatch, no minimum spend." },
      { property: "og:title", content: "Keon Labels — Australian-Made Labels for Every Business" },
      { property: "og:description", content: "Premium self-adhesive A4 label sheets. Laser and inkjet compatible. Australian-owned since 1977." },
    ],
  }),
  component: HomePage,
});

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

type SectionBg = "mesh" | "light" | "white" | "split";
function Section({ children, className = "", id, bg = "mesh" }: { children: React.ReactNode; className?: string; id?: string; bg?: SectionBg }) {
  const bgClass =
    bg === "light" ? "bg-[var(--violet-tint)]/50"
    : bg === "white" ? "bg-white"
    : bg === "split" ? "bg-gradient-to-r from-[var(--violet-tint)]/60 via-transparent to-white"
    : "";
  return (
    <div className={`relative ${bgClass}`}>
      <section id={id} className={`relative mx-auto max-w-7xl px-6 py-14 md:py-20 ${className}`}>
        {children}
      </section>
    </div>
  );
}

const HERO_SLIDES = [
  { key: "rect", label: "Rectangle Label Sheet", shape: "rectangle" as const, rows: 8, cols: 3 },
  { key: "square", label: "Square Label Sheet", shape: "square" as const, rows: 6, cols: 4 },
  { key: "circle", label: "Circle Label Sheet", shape: "circle" as const, rows: 8, cols: 6 },
  { key: "sra3", label: "SRA3 Label Sheet", shape: "sra3" as const, rows: 1, cols: 4 },
];

function HeroSlide({ slide }: { slide: (typeof HERO_SLIDES)[number] }) {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[var(--violet-tint)] via-white to-[var(--violet)]/10 flex items-center justify-center p-8">
      <div className="absolute inset-6 rounded-[2rem] bg-white/40 backdrop-blur-sm border border-white/60" />
      <motion.div
        initial={{ rotateY: -8, rotateX: 4, y: 6 }}
        animate={{ rotateY: -6, rotateX: 3, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        className="relative w-[62%] max-w-[300px] drop-shadow-[0_25px_45px_rgba(74,20,88,0.25)]"
      >
        <LabelSheet shape={slide.shape} rows={slide.rows} cols={slide.cols} className="w-full h-auto" />
      </motion.div>
      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-[var(--violet-dark)] shadow-md whitespace-nowrap">
        {slide.label}
      </span>
    </div>
  );
}

function HeroSlider() {
  const [i, setI] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);
  const go = (dir: number) => setI((v) => (v + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  return (
    <div
      className="relative h-full w-full touch-pan-y"
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX == null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={HERO_SLIDES[i].key}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <HeroSlide slide={HERO_SLIDES[i]} />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.key}
            onClick={() => setI(idx)}
            aria-label={s.label}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-[var(--violet)]" : "w-1.5 bg-[var(--violet)]/30"}`}
          />
        ))}
      </div>
    </div>
  );
}

function EyebrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-[var(--violet-tint)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--violet-dark)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
      {children}
    </span>
  );
}

// TODO: replace with WooCommerce category data
const CATEGORIES = [
  { icon: Shapes, title: "Shop by Shape", desc: "Round, oval, square, rectangle & custom die shapes." },
  { icon: FileText, title: "Shop by Size", desc: "Precise die sizes for every A4 sheet layout." },
  { icon: Printer, title: "Laser Printer Labels", desc: "Permanent adhesive materials for laser output." },
  { icon: Droplets, title: "Inkjet Printer Labels", desc: "Vivid finishes suited to inkjet printing." },
  { icon: Shield, title: "Waterproof & Outdoor", desc: "Synthetic labels built for harsh conditions." },
  { icon: Truck, title: "Shipping & Freight", desc: "Reliable, high-tack labels for logistics." },
  { icon: Snowflake, title: "Freezer & Cold Storage", desc: "Adhesives engineered for cold surfaces." },
  { icon: Package, title: "Brown Kraft Labels", desc: "Recycled, natural finish for craft brands." },
  { icon: Flame, title: "Fluorescent Labels", desc: "High-visibility fluoro colours for stand-out." },
  { icon: Sparkles, title: "Removable Labels", desc: "Peel and reapply without residue." },
];

const WHY = [
  { icon: Award, title: "45+ Years Experience", desc: "Deep industry knowledge since 1977." },
  { icon: Users, title: "Australian Family Business", desc: "Owned and operated in Australia." },
  { icon: Truck, title: "Fast Shipping", desc: "Most orders dispatched in 24–48 hours." },
  { icon: Clock, title: "Order 24/7", desc: "Buy online whenever you need to." },
  { icon: Check, title: "No Minimum Spend", desc: "Order the quantity that suits you." },
  { icon: Zap, title: "Bulk Discounts", desc: "Volume pricing during checkout." },
  { icon: Shield, title: "Permanent & Removable", desc: "Adhesives to match every application." },
  { icon: Sparkles, title: "Honest Product Advice", desc: "Expert help choosing the right label." },
];

const MATERIALS = [
  { name: "Matt White", desc: "Clean, uncoated finish for laser and inkjet." },
  { name: "Cast Gloss White", desc: "High-shine premium finish for product labels." },
  { name: "Fluorescent Colours", desc: "High-visibility pink, yellow, orange & green." },
  { name: "Recycled Brown Kraft", desc: "Natural, sustainable look for craft brands." },
  { name: "Synthetic Waterproof", desc: "Durable material for outdoor and wet use." },
  { name: "Poly Laser White", desc: "Water-resistant white polyester for laser." },
  { name: "Poly Laser Clear", desc: "Water-resistant clear polyester for laser." },
  { name: "Wine Matt", desc: "Matt finish designed for wine bottle labels." },
  { name: "Wine Cast Gloss", desc: "Premium gloss finish for wine and beverage." },
];

const SHAPES = [
  { key: "oval", label: "Oval", Icon: Circle, style: "scale-x-150" },
  { key: "rectangle", label: "Rectangle", Icon: RectangleHorizontal },
  { key: "round", label: "Round", Icon: Circle },
  { key: "square", label: "Square", Icon: Square },
] as const;

const SIZES_BY_SHAPE: Record<string, string[]> = {
  oval: ['65 x 35mm', '90 x 45mm', '95 x 65mm', '102 x 60mm'],
  rectangle: ['99.1 x 34mm', '99.1 x 67.7mm', '199.6 x 143.5mm', '210 x 148mm (A5)'],
  round: ['Ø24mm', 'Ø40mm', 'Ø64mm', 'Ø85mm'],
  square: ['25 x 25mm', '40 x 40mm', '50 x 50mm', '70 x 70mm'],
};

const STEPS = [
  { n: "01", title: "Choose the shape", desc: "Round, square, rectangle, oval or custom." },
  { n: "02", title: "Select size or die", desc: "Solid back or back-slit die templates." },
  { n: "03", title: "Pick material & finish", desc: "Matt, gloss, kraft, fluoro, synthetic." },
  { n: "04", title: "Choose adhesive", desc: "Permanent, extra permanent or removable." },
  { n: "05", title: "Order & print in-house", desc: "Print the exact quantity you need." },
];

const TESTIMONIALS = [
  { name: "Warehouse Manager", role: "NSW distributor", text: "Reliable dispatch and consistent label quality every time. Keon has been our go-to supplier for years." },
  { name: "Boutique Winery", role: "Adelaide Hills", text: "The wine cast gloss labels look premium on our bottles and the team's advice on adhesive was spot on." },
  { name: "Small Business Owner", role: "VIC craft brand", text: "No minimum spend meant we could start small. Fast delivery and honest product recommendations." },
];

const FAQS = [
  { q: "Do you supply labels for both laser and inkjet printers?", a: "Yes. We stock a full range of self-adhesive A4 sheets designed for laser, inkjet and both. Our Matt White is compatible with either." },
  { q: "Is there a minimum order quantity?", a: "No. There is no minimum spend — order the exact sheet quantity you need, when you need it." },
  { q: "How quickly do orders ship?", a: "Most orders are dispatched within 24–48 hours via Couriers Please, Aramex or TNT through Trans Direct." },
  { q: "Do you offer bulk discounts?", a: "Yes. Volume discounts are applied during the online ordering process. Contact us for larger custom quantities." },
  { q: "Can I order waterproof or outdoor labels?", a: "Yes. Our synthetic and Poly Laser materials are water-resistant and suited to outdoor and freezer applications." },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-hero-mesh">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-hero-mesh" />
        <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-[var(--violet)]/20 blur-3xl" />
        <div className="absolute top-1/2 -left-32 -z-10 h-96 w-96 rounded-full bg-[var(--violet-dark)]/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <EyebrowLabel>Australian-Owned · Since 1977</EyebrowLabel>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Australian-Made Labels{" "}
              <span className="violet-gradient-text">Designed for Your Business</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[var(--muted-foreground)] leading-relaxed">
              With over 45 years of industry experience, Keon Labels supplies high-quality blank A4
              self-adhesive label sheets for laser and inkjet printers across Australia.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/product" className="btn-primary">
                Shop Labels <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#labels" className="btn-secondary">View Label Types</a>
              <a href="#bulk" className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-[var(--violet)] hover:text-[var(--violet-dark)]">
                Request Bulk Pricing <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "45+", v: "Years" },
                { k: "AU", v: "Owned" },
                { k: "24–48h", v: "Dispatch" },
                { k: "Laser+Inkjet", v: "Ready" },
              ].map((t) => (
                <div key={t.v} className="glass-card rounded-2xl px-3 py-3 text-center">
                  <div className="text-lg font-bold text-[var(--violet-dark)]">{t.k}</div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">{t.v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-square w-full max-w-xl mx-auto">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-[var(--violet)]/25 via-transparent to-[var(--violet-dark)]/15 blur-2xl" />
              <div className="glass-card violet-glow relative h-full w-full overflow-hidden rounded-[3rem]">
                <HeroSlider />
              </div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card absolute -left-6 top-16 rounded-2xl px-4 py-3 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--violet)] text-white">
                    <Printer className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--muted-foreground)]">Compatible</div>
                    <div className="text-sm font-bold">Laser + Inkjet</div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card absolute -right-4 bottom-16 rounded-2xl px-4 py-3 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-green)] text-[var(--violet-dark)]">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--muted-foreground)]">Dispatch</div>
                    <div className="text-sm font-bold">24–48 hours</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUICK SHOPPING */}
      <Section id="labels" bg="light">
        <motion.div {...fadeUp} className="max-w-2xl">
          <EyebrowLabel>Explore the range</EyebrowLabel>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Find the right label for your application</h2>
          <p className="mt-3 text-[var(--muted-foreground)]">Browse categories by shape, size, printer type or material.</p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <Link to="/product" className="group glass-card block h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--violet)]/40 hover:shadow-xl">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[var(--violet)] to-[var(--violet-dark)] text-white shadow-lg">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-[var(--foreground)]">{c.title}</h3>
                  <p className="mt-1 text-sm text-[var(--muted-foreground)] leading-relaxed">{c.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--violet)]">
                    Shop now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* WHY CHOOSE KEON */}
      <Section bg="white">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
          <EyebrowLabel>Why Keon</EyebrowLabel>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">A trusted Australian label partner</h2>
          <p className="mt-3 text-[var(--muted-foreground)]">Everything you need from a supplier that's been doing this well for four decades.</p>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--violet-tint)] text-[var(--violet-dark)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold">{w.title}</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">{w.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* FIND YOUR LABEL */}
      <Section bg="light">
        <motion.div {...fadeUp} className="max-w-2xl">
          <EyebrowLabel>Find your label</EyebrowLabel>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Choose the sheet that fits</h2>
          <p className="mt-3 text-[var(--muted-foreground)]">
            Realistic previews of our most popular label-sheet formats — pick a shape and jump straight to the range.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { key: "rect", title: "Rectangle Labels", sub: "24 per A4 sheet", shape: "rectangle" as const, rows: 8, cols: 3 },
            { key: "square", title: "Square Labels", sub: "24 per A4 sheet", shape: "square" as const, rows: 6, cols: 4 },
            { key: "circle", title: "Circle Labels", sub: "48 per A4 sheet", shape: "circle" as const, rows: 8, cols: 6 },
            { key: "sra3", title: "SRA3 Sheets", sub: "Large-format printing", shape: "sra3" as const, rows: 1, cols: 4 },
          ].map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                to="/product"
                className="group block glass-card rounded-3xl overflow-hidden transition-all hover:-translate-y-1 hover:violet-glow"
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-white to-[var(--violet-tint)]/40 p-4 flex items-center justify-center">
                  <LabelSheet shape={c.shape} rows={c.rows} cols={c.cols} className="max-h-full w-auto drop-shadow-md" />
                </div>
                <div className="p-5">
                  <div className="text-xs uppercase tracking-wider text-[var(--violet)] font-semibold">{c.sub}</div>
                  <h3 className="mt-1 font-bold">{c.title}</h3>
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--violet-dark)] group-hover:text-[var(--violet)]">
                    Shop range <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* LASER VS INKJET */}
      <Section bg="white">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
          <EyebrowLabel>Printer compatibility</EyebrowLabel>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Do you need laser or inkjet labels?</h2>
        </motion.div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <motion.div {...fadeUp} className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--violet)]/10 blur-2xl" />
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[var(--violet)] to-[var(--violet-dark)] text-white">
              <Printer className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold">Laser Printer Labels</h3>
            <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">
              Keon supplies permanent adhesive laser-printable materials including Matt White, Cast Gloss White,
              fluorescent colours, recycled Brown Kraft, wine labels and water-resistant Poly Laser White & Clear.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {["Matt White", "Cast Gloss White", "Fluorescent", "Recycled Brown Kraft", "Poly Laser White/Clear"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--violet)]" /> {x}</li>
              ))}
            </ul>
            <Link to="/product" className="btn-primary mt-6">Shop Laser Labels <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>

          <motion.div {...fadeUp} className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent-green)]/15 blur-2xl" />
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[var(--violet-dark)] to-[var(--violet)] text-white">
              <Droplets className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold">Inkjet Printer Labels</h3>
            <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">
              Gloss White, Matt White, fluorescent, recycled Brown Kraft and craft-label materials suitable for
              candles, soaps, lip balm, essential oils, beverages, coffee bags, bottles and jars.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {["Gloss & Matt White", "Fluorescent Colours", "Recycled Brown Kraft", "Craft & Bottle Labels", "Home Craft Ready"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--violet)]" /> {x}</li>
              ))}
            </ul>
            <Link to="/product" className="btn-primary mt-6">Shop Inkjet Labels <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        </div>
      </Section>

      {/* SHAPE & SIZE SELECTOR + NEWSLETTER */}
      <ShapeSizeAndNewsletter />



      {/* STORY */}
      <Section bg="split">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div {...fadeUp} className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[var(--violet)]/20 to-[var(--violet-dark)]/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] glass-card">
              <img src={storyImg} alt="Keon Labels workshop" className="h-full w-full object-cover aspect-[4/3]" loading="lazy" width={1200} height={900} />
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <EyebrowLabel>Our story</EyebrowLabel>
            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Welcome to Keon Labels</h2>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              Founded from humble beginnings in 1977, Keon Labels is a proud Australian family-owned company built
              on honesty, integrity and deep industry knowledge. Our exclusive Keon brand was introduced in 2002
              after years of research and development, and we continue to tailor our range to the specific needs
              of Australian businesses.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                "Founded in 1977",
                "45+ years of expertise",
                "Australian family-owned",
                "Keon brand since 2002",
                "R&D focused",
                "Australia-wide supply",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--violet)]" /> {f}</li>
              ))}
            </ul>
            <div className="mt-8">
              <a href="#" className="btn-primary">Learn About Keon Labels <ArrowRight className="h-4 w-4" /></a>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* BUY LABELS ONLINE — dark violet band */}
      <section className="relative overflow-hidden bg-[var(--violet-dark)] text-white">
        <div className="absolute inset-0 opacity-30" style={{
          background: "radial-gradient(circle at 15% 20%, #812990 0%, transparent 50%), radial-gradient(circle at 85% 80%, #a03fb2 0%, transparent 45%)",
        }} />
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" /> Buy Labels Online Australia
            </span>
            <h2 className="mt-5 text-3xl md:text-5xl font-extrabold leading-tight">
              One of Australia's most comprehensive collections of sheet labels.
            </h2>
            <p className="mt-5 text-white/80 leading-relaxed">
              Print labels in-house from the comfort of your home or office to generate the exact quantity you
              need — minimising unnecessary waste and maximising profits. For start-ups and small businesses,
              there is no need to bulk buy from a commercial printer. Simply purchase sticker sheets online and
              print as and when it suits you.
            </p>
            <p className="mt-4 text-white/70 leading-relaxed">
              Solid sheet and back-slit options, finishes including Matt, Cast Gloss, Fluoro and Kraft, plus
              permanent, extra-permanent and removable adhesives. Buy any quantity of label sheets with no
              minimum spend and mix-and-match to suit your exact requirements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/product" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--violet-dark)] shadow-lg shadow-black/10 hover:bg-white/90 transition">
                Browse Range <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="mailto:sales@keonlabels.com.au" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10">
                Ask for Advice
              </a>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="grid grid-cols-2 gap-4">
            {[
              { k: "45+", v: "Years in industry" },
              { k: "100s", v: "Sheets per pack" },
              { k: "24–48h", v: "Dispatch window" },
              { k: "No", v: "Minimum spend" },
            ].map((t) => (
              <div key={t.v} className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm p-6">
                <div className="text-3xl md:text-4xl font-extrabold text-[var(--accent-green)]">{t.k}</div>
                <div className="mt-2 text-sm text-white/70">{t.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DOES YOUR BUSINESS REQUIRE — soft tinted split */}
      <section className="relative bg-[var(--violet-tint)]/40">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <motion.div {...fadeUp}>
            <EyebrowLabel>In-house printing</EyebrowLabel>
            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Does your business require quality sticker sheets?</h2>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              When you purchase sticker labels from Keon Labels and print in-house, you save money, time and
              stress. Print the exact quantity you need from your home or office, at a time that suits you.
              Our paper is designed specifically for laser or inkjet printers for a flawless finish — same
              professional result, a fraction of the cost.
            </p>
            <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">
              Keon Labels sells blank A4 sheet printer labels. We proudly offer self-adhesive labels for laser
              and inkjet printers — matt, removable, fluorescent, cast gloss, poly laser and SRA3 sheets are
              available to order online. Call us for bulk quantity discount prices.
            </p>
          </motion.div>
          <motion.ul {...fadeUp} className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: Zap, title: "Efficiency", desc: "Print exact quantities on your schedule." },
              { icon: Shapes, title: "Variety", desc: "Shapes, sizes, finishes and adhesives." },
              { icon: Clock, title: "Longevity", desc: "Long-term supply relationships, tailored." },
              { icon: Shield, title: "Quality", desc: "Australian-made, print-tested materials." },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <li key={b.title} className="rounded-2xl bg-white p-5 border border-[var(--border)] shadow-sm">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[var(--violet)] to-[var(--violet-dark)] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold">{b.title}</h3>
                  <p className="mt-1 text-sm text-[var(--muted-foreground)]">{b.desc}</p>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </section>




      {/* SEO / FAQ */}
      <Section bg="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <motion.div {...fadeUp}>
            <EyebrowLabel>Everything you need to know</EyebrowLabel>
            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Blank labels, made simple.</h2>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              Keon Labels sells blank A4 sheet printer labels across Australia — self-adhesive labels for laser and
              inkjet printers, waterproof labels, removable labels and sticker sheets Australia-wide. Buy labels
              online with no minimum spend and mix-and-match products to suit your exact requirements.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Labels Australia", "Buy Labels Online", "Sticker Sheets", "A4 Sheet Labels", "Laser Labels", "Inkjet Labels", "Self-Adhesive", "Blank Labels", "Waterproof", "Removable"].map((t) => (
                <span key={t} className="rounded-full bg-[var(--violet-tint)] px-3 py-1 text-xs font-semibold text-[var(--violet-dark)]">{t}</span>
              ))}
            </div>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </Section>




      <Footer />
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div layout className="glass-card rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <span className="font-bold text-[var(--foreground)]">{q}</span>
        <ChevronDown className={`h-5 w-5 text-[var(--violet)] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-5 text-[var(--muted-foreground)] leading-relaxed">{a}</p>
      </motion.div>
    </motion.div>
  );
}

function swatchFor(name: string): string {
  const map: Record<string, string> = {
    "Matt White": "linear-gradient(135deg, #ffffff, #f2f2f2)",
    "Cast Gloss White": "linear-gradient(135deg, #ffffff, #e8e8ec 60%, #ffffff)",
    "Fluorescent Colours": "linear-gradient(135deg, #ff5ea8, #ffe14b 50%, #a6ce39)",
    "Recycled Brown Kraft": "linear-gradient(135deg, #c9a374, #8f6a3c)",
    "Synthetic Waterproof": "linear-gradient(135deg, #e8f4f7, #b6d7de)",
    "Poly Laser White": "linear-gradient(135deg, #fafafa, #eaeaea)",
    "Poly Laser Clear": "linear-gradient(135deg, rgba(255,255,255,0.5), rgba(200,200,220,0.5))",
    "Wine Matt": "linear-gradient(135deg, #6d1f2e, #3a0f18)",
    "Wine Cast Gloss": "linear-gradient(135deg, #8a2436, #4a1220 60%, #a53247)",
  };
  return map[name] ?? "#eee";
}

function ShapeSizeAndNewsletter() {
  const [shape, setShape] = useState<string>("rectangle");
  const [size, setSize] = useState<string>("");
  const [email, setEmail] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const sizes = SIZES_BY_SHAPE[shape] ?? [];

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
      <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
        <EyebrowLabel>Find your label</EyebrowLabel>
        <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Shop by shape & size</h2>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Over 250 different die-cut sizes tailored to your needs. Choose a shape, pick a size, and we'll take you to the matching sheets.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Shape / Size selector card */}
        <motion.div {...fadeUp} className="glass-card rounded-3xl overflow-hidden border border-[var(--violet)]/20">
          <div className="bg-[var(--accent-green)] px-6 py-4 text-center">
            <h3 className="font-display font-black tracking-wider text-white text-lg">SHOP BY SHAPE</h3>
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-center text-sm font-semibold text-[var(--violet-dark)] uppercase tracking-wider">Select Label Shape</p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SHAPES.map((s) => {
                const active = shape === s.key;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => { setShape(s.key); setSize(""); }}
                    className={`group flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all ${
                      active
                        ? "border-[var(--violet)] bg-[var(--violet-tint)] shadow-md"
                        : "border-[var(--border)] hover:border-[var(--violet)]/40 bg-white"
                    }`}
                    aria-pressed={active}
                  >
                    <span className="grid h-12 w-12 place-items-center">
                      {s.key === "oval" ? (
                        <span className="block h-6 w-10 rounded-full border-2 border-[var(--violet-dark)]" />
                      ) : s.key === "rectangle" ? (
                        <span className="block h-7 w-10 rounded-sm border-2 border-[var(--violet-dark)]" />
                      ) : s.key === "round" ? (
                        <span className="block h-9 w-9 rounded-full border-2 border-[var(--violet-dark)]" />
                      ) : (
                        <span className="block h-9 w-9 rounded-sm border-2 border-[var(--violet-dark)]" />
                      )}
                    </span>
                    <span className="text-sm font-semibold text-[var(--foreground)]">{s.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm font-semibold text-[var(--violet-dark)] uppercase tracking-wider">Select Label Size</p>
            <div className="mt-4 relative">
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full appearance-none rounded-xl border-2 border-[var(--border)] bg-white px-4 py-3 pr-10 text-sm font-medium text-[var(--foreground)] focus:border-[var(--violet)] focus:outline-none focus:ring-2 focus:ring-[var(--violet)]/20"
              >
                <option value="">Select Size</option>
                {sizes.map((sz) => <option key={sz} value={sz}>{sz}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--violet)]" />
            </div>

            <Link
              to="/product"
              className="btn-primary mt-6 w-full justify-center"
              aria-disabled={!size}
            >
              Find Matching Labels <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Newsletter card */}
        <motion.div {...fadeUp} className="rounded-3xl bg-white border border-[var(--border)] shadow-sm p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--violet-tint)] text-[var(--violet-dark)]">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-extrabold uppercase tracking-wider text-[var(--violet-dark)]">Stay tuned & up to date</h3>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)] leading-relaxed">
            Customers can take advantage of more than 250 different die-cut sizes specifically tailored to their
            individual needs. Fill in your details to stay up to date with our latest products and news.
          </p>
          <p className="mt-3 text-xs text-[var(--violet)]">* indicates required</p>

          {subscribed ? (
            <div className="mt-6 rounded-2xl bg-[var(--violet-tint)] p-6 text-center">
              <Check className="mx-auto h-6 w-6 text-[var(--violet-dark)]" />
              <p className="mt-2 font-semibold text-[var(--violet-dark)]">Thanks — you're on the list.</p>
            </div>
          ) : (
            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
            >
              <div>
                <label htmlFor="nl-email" className="block text-xs font-semibold text-[var(--foreground)]">
                  Email Address <span className="text-[var(--violet)]">*</span>
                </label>
                <input
                  id="nl-email" type="email" required value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border-2 border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:border-[var(--violet)] focus:outline-none focus:ring-2 focus:ring-[var(--violet)]/20"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="nl-first" className="block text-xs font-semibold text-[var(--foreground)]">First Name</label>
                  <input id="nl-first" type="text" value={first} onChange={(e) => setFirst(e.target.value)}
                    className="mt-1 w-full rounded-lg border-2 border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:border-[var(--violet)] focus:outline-none focus:ring-2 focus:ring-[var(--violet)]/20" />
                </div>
                <div>
                  <label htmlFor="nl-last" className="block text-xs font-semibold text-[var(--foreground)]">Last Name</label>
                  <input id="nl-last" type="text" value={last} onChange={(e) => setLast(e.target.value)}
                    className="mt-1 w-full rounded-lg border-2 border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:border-[var(--violet)] focus:outline-none focus:ring-2 focus:ring-[var(--violet)]/20" />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--accent-green)] px-6 py-3 text-sm font-black tracking-wider text-[var(--violet-dark)] uppercase hover:brightness-105 transition"
              >
                Subscribe
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

