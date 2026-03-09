import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ShoppingCart, Stethoscope, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useCartSheet } from "../context/CartSheetContext";

const navLinks = [
  { to: "/", label: "Home", ocid: "nav.home_link" },
  { to: "/medicines", label: "Medicines", ocid: "nav.medicines_link" },
  { to: "/about", label: "About", ocid: "nav.about_link" },
  { to: "/contact", label: "Contact", ocid: "nav.contact_link" },
] as const;

export default function Navbar() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { totalCount } = useCart();
  const { openCart } = useCartSheet();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-xs">
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display font-bold text-xl text-primary hover:opacity-90 transition-opacity"
        >
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <Stethoscope className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="hidden sm:block leading-tight">
            Krupa
            <br />
            <span className="text-xs font-sans font-medium text-muted-foreground tracking-wide uppercase">
              Medical Store
            </span>
          </span>
          <span className="sm:hidden">Krupa Medical</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label, ocid }) => (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150",
                currentPath === to
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/75 hover:text-foreground hover:bg-secondary",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Cart + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="relative"
            onClick={openCart}
            data-ocid="nav.cart_button"
            aria-label={`Shopping cart, ${totalCount} items`}
          >
            <ShoppingCart className="w-5 h-5" />
            {totalCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 min-w-5 text-[10px] px-1 flex items-center justify-center bg-primary text-primary-foreground">
                {totalCount}
              </Badge>
            )}
          </Button>

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2 flex flex-col gap-1">
          {navLinks.map(({ to, label, ocid }) => (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "px-4 py-2.5 rounded-md text-sm font-medium transition-colors",
                currentPath === to
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/75 hover:bg-secondary hover:text-foreground",
              )}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
