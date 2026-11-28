
import { Link } from "react-router-dom";
import {
  RiShoppingCart2Line,
  RiFacebookFill,
  RiInstagramLine,
  RiYoutubeFill,
  RiTwitterFill,
  RiLinkedinBoxFill,
} from "@remixicon/react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const serviceLinks = [
  { label: "Help Center", to: "#" },
  { label: "Shipping Info", to: "#" },
  { label: "Return Policy", to: "#" },
];

const socials = [
  { name: "Facebook", Icon: RiFacebookFill, to: "#" },
  { name: "Instagram", Icon: RiInstagramLine, to: "#" },
  { name: "YouTube", Icon: RiYoutubeFill, to: "#" },
  { name: "Twitter", Icon: RiTwitterFill, to: "#" },
  { name: "LinkedIn", Icon: RiLinkedinBoxFill, to: "#" },
];

function LinkList({ title, links }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-white">{title}</h3>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-xs text-slate-300 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {

  return (
    <footer className="bg-[#0b1730] text-slate-300">
      <div className="mx-auto max-w-7xl px-12 pt-10">
        <div className=" flex justify-between lg:gap-10">
          {/* Brand */}
          <div className="">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              <RiShoppingCart2Line size={32} className="text-sky-400" />
              <span>
                Shop<span className="text-sky-400">Ease</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-300">Better Products. Better Life.</p>
          </div>

          <LinkList title="Quick Links" links={quickLinks} />
          <LinkList title="Customer Service" links={serviceLinks} />

          {/* Social */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Follow Us</h3>
            <div className="flex flex-wrap gap-4">
              {socials.map(({ name, Icon, to }) => (
                <Link
                  key={name}
                  to={to}
                  aria-label={name}
                  className="text-white transition-colors hover:text-sky-400"
                >
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-xs text-slate-300 sm:flex-row">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="#" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
