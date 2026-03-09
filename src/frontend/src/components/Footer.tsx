import { Link } from "@tanstack/react-router";
import { Heart, Mail, MapPin, Phone, Stethoscope } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary-foreground/15 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl">
                Krupa Medical Store
              </span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-sm">
              Your trusted neighbourhood pharmacy. We are committed to providing
              genuine medicines, health products, and expert pharmaceutical
              guidance to keep your family healthy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-base mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {(
                [
                  { to: "/", label: "Home" },
                  { to: "/medicines", label: "Medicines" },
                  { to: "/about", label: "About Us" },
                  { to: "/contact", label: "Contact" },
                ] as const
              ).map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-primary-foreground/75 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-base mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  123 Medical Street, City Name,
                  <br />
                  State — 000000
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-primary-foreground/80">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 00000 00000</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-primary-foreground/80">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>krupa.medical@email.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-primary-foreground/60">
          <p>© {year} Krupa Medical Store. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with{" "}
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 mx-0.5" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary-foreground/90 transition-colors ml-0.5"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
