import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import logoAsset from "@/assets/logo.jpeg";

// TODO: Wire cart count + total from WooCommerce cart API
const CART_COUNT = 0;
const CART_TOTAL = "$0.00";

const NAV_ITEMS: { label: string; to: string; hasDropdown?: boolean }[] = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/", hasDropdown: true },
  { label: "SHOP", to: "/product" },
  { label: "LABELS", to: "/product", hasDropdown: true },
  { label: "CONTACT", to: "/" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > previous && latest > 200) setHidden(true);
    else setHidden(false);
  });

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[var(--violet-dark)] text-white text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-2">
          <span className="hidden sm:block text-white/80">Australian-Made Labels · Fast 24–48h Dispatch</span>
          <a href="tel:0402797200" className="ml-auto flex items-center gap-2 font-semibold tracking-wide">
            <Phone className="h-3.5 w-3.5" />
            CALL TODAY! 0402 797 200
          </a>
        </div>
      </div>

      <motion.header
        variants={{ visible: { y: 0 }, hidden: { y: "-120%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        {scrolled ? (
          <div className="px-3 pt-3">
            <div className="glass-nav mx-auto max-w-6xl rounded-full flex items-center gap-4 px-4 py-2.5">
              <NavbarInner scrolled={scrolled} setMobileOpen={setMobileOpen} />
            </div>
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-md border-b border-[var(--border)]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 lg:py-2 flex items-center gap-4">
              <NavbarInner scrolled={scrolled} setMobileOpen={setMobileOpen} />
            </div>
          </div>
        )}
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--violet-dark)]/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 24, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <img src={logoAsset} alt="Keon Labels" className="h-12" />
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-[var(--violet-tint)]">
                  <X className="h-5 w-5 text-[var(--violet-dark)]" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold hover:bg-[var(--violet-tint)]"
                  >
                    {item.label}
                    {item.hasDropdown && <ChevronDown className="h-4 w-4 opacity-50" />}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-3">
                <Link to="/product" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                  Shop Labels
                </Link>
                <a href="tel:0402797200" className="btn-secondary w-full">
                  <Phone className="h-4 w-4" /> 0402 797 200
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavbarInner({ scrolled, setMobileOpen }: { scrolled: boolean; setMobileOpen: (v: boolean) => void }) {
  return (
    <>
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 shrink-0">
        <img
          src={logoAsset}
          alt="Keon Labels"
          className={`transition-all ${scrolled ? "h-10" : "h-14 lg:h-20"} w-auto`}
          width={100}
          height={100}
        />
      </Link>

      {/* Desktop nav */}
      <nav className={`hidden lg:flex items-center mx-auto transition-all ${scrolled ? "gap-1" : "gap-3"}`}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="group relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold tracking-wide text-[var(--foreground)] hover:text-[var(--violet)] transition-colors"
            activeProps={{ className: "text-[var(--violet)]" }}
          >
            {item.label}
            {item.hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
            <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[var(--violet)] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        ))}
      </nav>

      {/* Right */}
      <div className="ml-auto flex items-center gap-2">
        <button
          aria-label="Search"
          className="hidden sm:grid h-10 w-10 place-items-center rounded-full bg-[var(--violet-tint)] text-[var(--violet-dark)] hover:bg-[var(--violet)] hover:text-white transition-colors"
        >
          <Search className="h-4 w-4" />
        </button>
        <button
          aria-label={`Cart, ${CART_COUNT} items, total ${CART_TOTAL}`}
          className="relative hidden sm:flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/70 pl-2 pr-4 py-1.5 text-sm hover:border-[var(--violet)] transition-colors"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-[var(--violet)] text-white">
            <ShoppingCart className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--accent-green)] px-1 text-[10px] font-bold text-[var(--violet-dark)]">
              {CART_COUNT}
            </span>
          </span>
          <span className="font-semibold text-[var(--foreground)]">{CART_TOTAL}</span>
        </button>
        <Link to="/product" className="btn-primary hidden md:inline-flex text-sm px-5 py-2.5">
          Shop Labels
        </Link>
        <button
          aria-label="Open menu"
          className="lg:hidden grid h-10 w-10 place-items-center rounded-full bg-[var(--violet-tint)]"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5 text-[var(--violet-dark)]" />
        </button>
      </div>
    </>
  );
}

