import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Award,
  ChevronRight,
  Pill,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { Medicine } from "../backend.d";
import { useCart } from "../context/CartContext";
import { useCartSheet } from "../context/CartSheetContext";
import { useGetMedicines } from "../hooks/useQueries";

// ─── Medicine Card ───────────────────────────────────────────
function MedicineCard({
  medicine,
  index,
}: {
  medicine: Medicine;
  index: number;
}) {
  const { addItem } = useCart();
  const { openCart } = useCartSheet();
  const outOfStock = medicine.stock === BigInt(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
    >
      <Card
        className="overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
        data-ocid={`home.medicine_card.${index + 1}`}
      >
        <div className="relative h-44 bg-muted overflow-hidden">
          <img
            src={medicine.imageUrl}
            alt={medicine.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop";
            }}
          />
          {outOfStock && (
            <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
              <span className="bg-card text-foreground text-xs font-semibold px-3 py-1 rounded-full">
                Out of Stock
              </span>
            </div>
          )}
          <Badge className="absolute top-2 left-2 text-[10px] bg-primary/90 text-primary-foreground backdrop-blur-sm">
            {medicine.category}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-display font-bold text-sm text-foreground leading-tight truncate">
            {medicine.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {medicine.description}
          </p>
          <div className="flex items-center justify-between mt-3">
            <span className="text-base font-bold text-primary">
              ₹{medicine.price.toFixed(2)}
            </span>
            <Button
              size="sm"
              disabled={outOfStock}
              onClick={() => {
                addItem(medicine);
                openCart();
                toast.success(`${medicine.name} added to cart`);
              }}
              className="h-8 text-xs gap-1"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Highlight Card ──────────────────────────────────────────
function HighlightCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="p-6 text-center border border-border shadow-card group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-display font-bold text-base text-foreground mb-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </Card>
    </motion.div>
  );
}

// ─── Loading Skeleton ────────────────────────────────────────
function MedicineCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-44 w-full rounded-none" />
      <CardContent className="p-4">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-full mb-1" />
        <Skeleton className="h-3 w-2/3 mb-3" />
        <div className="flex justify-between items-center">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-8 w-20" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const { data: medicines, isLoading } = useGetMedicines();
  const featured = medicines?.slice(0, 6) ?? [];

  return (
    <div>
      {/* ── Hero Section ─────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[480px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/assets/generated/hero-pharmacy.dim_1200x500.jpg')`,
          }}
        />
        <div className="absolute inset-0 hero-gradient" />

        <div className="relative container mx-auto px-4 sm:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 mb-4 backdrop-blur-sm text-xs font-medium tracking-wide uppercase">
              Your Trusted Pharmacy
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-4">
              Krupa
              <br />
              <span className="text-primary-foreground/90">Medical Store</span>
            </h1>
            <p className="text-primary-foreground/85 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Genuine medicines, health products, and expert pharmaceutical
              guidance — all in one trusted store. Fast delivery, every day.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/medicines">
                <Button
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold gap-2 shadow-lg"
                  data-ocid="home.hero_button"
                >
                  <Pill className="w-4 h-4" />
                  Order Medicines
                </Button>
              </Link>
              <Link to="/medicines">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground font-semibold gap-2"
                  data-ocid="home.prescription_button"
                >
                  <Upload className="w-4 h-4" />
                  Upload Prescription
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Store Highlights ──────────────────────────────── */}
      <section className="section-gradient py-14">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <HighlightCard
              icon={Truck}
              title="Fast Home Delivery"
              description="Get your medicines delivered to your doorstep within hours. Free delivery on orders above ₹500."
              index={0}
            />
            <HighlightCard
              icon={ShieldCheck}
              title="100% Genuine Medicines"
              description="All products are sourced directly from certified manufacturers and licensed distributors."
              index={1}
            />
            <HighlightCard
              icon={Award}
              title="Licensed Pharmacy"
              description="Fully licensed and government-approved pharmacy with qualified pharmacists on staff."
              index={2}
            />
          </div>
        </div>
      </section>

      {/* ── Featured Medicines ────────────────────────────── */}
      <section
        className="py-14 bg-background"
        data-ocid="home.medicines_section"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-widest text-primary mb-1"
              >
                Our Products
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="font-display font-bold text-3xl text-foreground"
              >
                Featured Medicines
              </motion.h2>
            </div>
            <Link to="/medicines">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 hidden sm:flex"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {isLoading
              ? ["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
                  <MedicineCardSkeleton key={k} />
                ))
              : featured.map((medicine, i) => (
                  <MedicineCard
                    key={medicine.id.toString()}
                    medicine={medicine}
                    index={i}
                  />
                ))}
          </div>

          <div className="flex justify-center mt-8 sm:hidden">
            <Link to="/medicines">
              <Button variant="outline" className="gap-1.5">
                View All Medicines
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────── */}
      <section className="bg-primary py-14">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl text-primary-foreground mb-3">
              Have a Prescription?
            </h2>
            <p className="text-primary-foreground/80 text-base max-w-md mx-auto mb-7">
              Upload your doctor's prescription and we'll prepare your medicines
              for quick pickup or delivery.
            </p>
            <Link to="/medicines">
              <Button
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Prescription Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
