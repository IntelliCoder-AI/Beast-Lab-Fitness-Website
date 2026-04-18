import Link from "next/link";
import { FlaskConical, Globe, MessageCircle, Play } from "lucide-react";

const footerLinks = {
  Programs: [
    { label: "Strength", href: "#programs" },
    { label: "Fat Loss", href: "#programs" },
    { label: "Hypertrophy", href: "#programs" },
    { label: "Coaching", href: "#programs" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-charcoal border-t border-card-border">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <FlaskConical className="w-7 h-7 text-champagne" />
              <span className="font-heading text-xl font-semibold tracking-wide text-ivory">
                BEAST <span className="text-champagne">LAB</span>
              </span>
            </Link>
            <p className="text-foreground-muted text-sm leading-relaxed max-w-sm mb-6">
              Premium fitness platform engineered for those who demand more.
              Science-backed programs, luxury experience.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                { Icon: Globe, label: "Website" },
                { Icon: MessageCircle, label: "Community" },
                { Icon: Play, label: "Videos" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center text-foreground-muted hover:text-champagne hover:border-champagne/40 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-champagne mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground-muted hover:text-ivory transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-card-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground-muted">
            © {new Date().getFullYear()} Beast Lab. All rights reserved.
          </p>
          <p className="text-xs text-foreground-muted">
            Engineered with precision. Built for performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
