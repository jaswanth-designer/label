import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logoAsset from "@/assets/keon-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[var(--violet-dark)] text-white">
      <div className="absolute inset-0 opacity-30" style={{
        background: "radial-gradient(circle at 20% 20%, #812990 0%, transparent 50%), radial-gradient(circle at 80% 80%, #a03fb2 0%, transparent 40%)",
      }} />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="rounded-2xl bg-white p-4 inline-block">
              <img src={logoAsset.url} alt="Keon Labels" className="h-16 w-auto" />
            </div>
            <p className="mt-4 text-sm text-white/70 leading-relaxed">
              Australian family-owned label manufacturer supplying self-adhesive A4 label sheets since 1977.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4 text-white">Shop</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/product" className="hover:text-white">Laser Printer Labels</Link></li>
              <li><Link to="/product" className="hover:text-white">Inkjet Printer Labels</Link></li>
              <li><Link to="/product" className="hover:text-white">Waterproof Labels</Link></li>
              <li><Link to="/product" className="hover:text-white">Brown Kraft Labels</Link></li>
              <li><Link to="/product" className="hover:text-white">Fluorescent Labels</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/" className="hover:text-white">About Keon</Link></li>
              <li><Link to="/" className="hover:text-white">Our Story</Link></li>
              <li><Link to="/" className="hover:text-white">Bulk Pricing</Link></li>
              <li><Link to="/" className="hover:text-white">Shipping</Link></li>
              <li><Link to="/" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4 text-white">Get in touch</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0" /> 0402 797 200</li>
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0" /> sales@keonlabels.com.au</li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Australia-wide dispatch</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Keon Labels. All rights reserved.</p>
          <p>Australian-Owned Family Business · 45+ Years of Expertise</p>
        </div>
      </div>
    </footer>
  );
}
