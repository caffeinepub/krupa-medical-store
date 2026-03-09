import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  CheckCircle2,
  FileBadge,
  FileImage,
  Loader2,
  Package,
  Search,
  ShoppingCart,
  Upload,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Medicine } from "../backend.d";
import { useCart } from "../context/CartContext";
import { useCartSheet } from "../context/CartSheetContext";
import { useAddPrescription, useGetMedicines } from "../hooks/useQueries";

const CATEGORIES = [
  "All",
  "Tablets",
  "Syrups",
  "Vitamins",
  "First Aid",
  "Skincare",
];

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
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
    >
      <Card
        className="overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group h-full flex flex-col"
        data-ocid={`medicines.medicine_card.${index + 1}`}
      >
        <div className="relative h-44 bg-muted overflow-hidden flex-shrink-0">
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
              <span className="bg-card text-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                Out of Stock
              </span>
            </div>
          )}
          <Badge className="absolute top-2 left-2 text-[10px] bg-primary/90 text-primary-foreground backdrop-blur-sm">
            {medicine.category}
          </Badge>
        </div>

        <CardContent className="p-4 flex flex-col flex-1">
          <div className="flex-1">
            <h3 className="font-display font-bold text-sm text-foreground leading-snug mb-1 line-clamp-2">
              {medicine.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {medicine.description}
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <div
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  outOfStock ? "bg-destructive" : "bg-brand-green",
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-medium",
                  outOfStock ? "text-destructive" : "text-brand-green",
                )}
              >
                {outOfStock
                  ? "Out of Stock"
                  : `In Stock (${medicine.stock.toString()})`}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
            <span className="text-lg font-bold text-primary">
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
              className="h-8 text-xs gap-1.5"
              data-ocid={`medicines.add_to_cart_button.${index + 1}`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Prescription Upload Section ─────────────────────────────
function PrescriptionUpload() {
  const [patientName, setPatientName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    mutate: addPrescription,
    isPending,
    isError,
    error,
  } = useAddPrescription();

  const handleFile = (f: File) => {
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];
    if (!allowed.includes(f.type)) {
      toast.error("Only JPEG, PNG, WebP, or PDF files are accepted.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB.");
      return;
    }
    setFile(f);
    setUploadSuccess(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      toast.error("Please enter patient name");
      return;
    }
    if (!file) {
      toast.error("Please select a prescription file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const bytes = new Uint8Array(reader.result as ArrayBuffer);
      addPrescription(
        { patientName: patientName.trim(), fileBytes: bytes },
        {
          onSuccess: () => {
            setUploadSuccess(true);
            setPatientName("");
            setFile(null);
            toast.success("Prescription uploaded successfully!");
          },
          onError: (err) => {
            toast.error(`Upload failed: ${(err as Error).message}`);
          },
        },
      );
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <Card className="border-2 border-dashed border-primary/30 bg-primary/5 shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="font-display font-bold text-xl flex items-center gap-2">
          <FileBadge className="w-5 h-5 text-primary" />
          Upload Prescription
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Have a doctor's prescription? Upload it here and we'll prepare your
          medicines.
        </p>
      </CardHeader>
      <CardContent>
        {uploadSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-8 gap-3"
            data-ocid="prescription.success_state"
          >
            <CheckCircle2 className="w-14 h-14 text-brand-green" />
            <p className="font-display font-bold text-lg text-foreground">
              Prescription Uploaded!
            </p>
            <p className="text-sm text-muted-foreground text-center max-w-sm">
              Your prescription has been received. Our pharmacist will review it
              and contact you shortly.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setUploadSuccess(false)}
              className="mt-2"
            >
              Upload Another
            </Button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Patient Name */}
            <div className="space-y-1.5">
              <Label htmlFor="patient-name" className="text-sm font-medium">
                Patient Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="patient-name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter patient's full name"
                className="h-10"
                data-ocid="prescription.patient_name_input"
              />
            </div>

            {/* File Drop Zone */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                Prescription File <span className="text-destructive">*</span>
              </Label>
              <label
                htmlFor="prescription-file"
                className={cn(
                  "relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors block",
                  isDragOver
                    ? "border-primary bg-primary/10"
                    : file
                      ? "border-brand-green bg-brand-green-light"
                      : "border-border hover:border-primary/50 hover:bg-muted/50",
                )}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                data-ocid="prescription.dropzone"
                aria-label="Upload prescription file"
              >
                <input
                  id="prescription-file"
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                  data-ocid="prescription.upload_button"
                />
                {file ? (
                  <div className="flex flex-col items-center gap-2">
                    <FileImage className="w-10 h-10 text-brand-green" />
                    <p className="font-medium text-sm text-foreground">
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-xs text-muted-foreground"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                      }}
                    >
                      Remove file
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-10 h-10 text-muted-foreground/50" />
                    <p className="font-medium text-sm text-foreground">
                      Drop your prescription here
                    </p>
                    <p className="text-xs text-muted-foreground">
                      or click to browse — JPEG, PNG, PDF (max 10MB)
                    </p>
                  </div>
                )}
              </label>
            </div>

            {/* Error State */}
            {isError && (
              <div
                className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg"
                data-ocid="prescription.error_state"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>
                  {(error as Error)?.message ??
                    "Upload failed. Please try again."}
                </span>
              </div>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="w-full gap-2 font-semibold"
              data-ocid="prescription.submit_button"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Uploading…
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Upload Prescription
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Skeleton Grid ───────────────────────────────────────────
function MedicineSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-44 w-full rounded-none" />
      <CardContent className="p-4">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-full mb-1" />
        <Skeleton className="h-3 w-2/3 mb-3" />
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-8 w-24" />
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Main Page ───────────────────────────────────────────────
export default function MedicinesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Debounce search
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleSearch = useCallback((value: string) => {
    setSearchTerm(value);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(value);
    }, 400);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, []);

  const { data: allMedicines, isLoading } = useGetMedicines();

  // Filter logic: apply search then category filter on client side
  const filtered = (allMedicines ?? []).filter((m) => {
    const matchesSearch =
      debouncedSearch.trim() === "" ||
      m.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      m.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      m.category.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || m.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-primary py-10">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-primary-foreground/70 text-xs font-semibold uppercase tracking-widest mb-1">
              Our Products
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-primary-foreground mb-2">
              Medicine Store
            </h1>
            <p className="text-primary-foreground/75 text-sm max-w-md">
              Browse our wide range of genuine medicines, health products, and
              wellness items.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Search + Filter */}
        <div className="flex flex-col gap-4 mb-7">
          {/* Search Bar */}
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search medicines, vitamins, or health products…"
              className="pl-9 h-11"
              data-ocid="medicines.search_input"
            />
          </div>

          {/* Category Tabs */}
          <Tabs
            value={activeCategory}
            onValueChange={setActiveCategory}
            className="w-full"
          >
            <TabsList className="flex flex-wrap h-auto gap-1 bg-muted p-1 w-fit">
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className="text-xs sm:text-sm px-3 py-1.5 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  data-ocid="medicines.category_tab"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Results count */}
        {!isLoading && (
          <p className="text-sm text-muted-foreground mb-5">
            {filtered.length === 0
              ? "No medicines found"
              : `Showing ${filtered.length} ${filtered.length === 1 ? "product" : "products"}`}
            {debouncedSearch && (
              <span> for &ldquo;{debouncedSearch}&rdquo;</span>
            )}
            {activeCategory !== "All" && <span> in {activeCategory}</span>}
          </p>
        )}

        {/* Medicine Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-12"
          data-ocid="medicines.medicine_list"
        >
          {isLoading ? (
            ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => (
              <MedicineSkeleton key={k} />
            ))
          ) : filtered.length === 0 ? (
            <div
              className="col-span-full flex flex-col items-center justify-center py-16 gap-4"
              data-ocid="medicines.empty_state"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <Package className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground">
                  No medicines found
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Try adjusting your search or filter
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setDebouncedSearch("");
                  setActiveCategory("All");
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filtered.map((medicine, i) => (
                <MedicineCard
                  key={medicine.id.toString()}
                  medicine={medicine}
                  index={i}
                />
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Prescription Upload Section */}
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              Have a Prescription?
            </p>
            <h2 className="font-display font-bold text-2xl text-foreground">
              Upload & Order
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Share your doctor's prescription and we'll fulfil it for you.
            </p>
          </div>
          <PrescriptionUpload />
        </div>
      </div>
    </div>
  );
}
