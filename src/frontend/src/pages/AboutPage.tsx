import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const storeInfo = {
  name: "Krupa Medical Store",
  address: "123 Medical Street, City Name, State — 000000",
  phone: "+91 00000 00000",
  email: "krupa.medical@email.com",
  hours: {
    weekdays: "Mon – Sat: 8:00 AM – 9:00 PM",
    sunday: "Sunday: 10:00 AM – 6:00 PM",
  },
  description:
    "Krupa Medical Store has been serving the community with genuine medicines, health products, and expert pharmaceutical guidance. We are committed to your health and wellness.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Authenticity",
    description:
      "Every product on our shelves is sourced directly from certified manufacturers and licensed distributors. No counterfeits, ever.",
  },
  {
    icon: Heart,
    title: "Patient Care",
    description:
      "Our qualified pharmacists are always ready to answer your questions, provide guidance, and help you make the best health decisions.",
  },
  {
    icon: Users,
    title: "Community Trust",
    description:
      "We have been a cornerstone of the community for years, earning the trust of thousands of families in the neighbourhood.",
  },
  {
    icon: Stethoscope,
    title: "Expert Guidance",
    description:
      "Proper dosage, interactions, storage — our team provides comprehensive medicine information and health counselling.",
  },
];

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon className="w-4.5 h-4.5 text-primary w-4 h-4" />
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
          {label}
        </p>
        <div className="text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-10">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-primary-foreground/70 text-xs font-semibold uppercase tracking-widest mb-1">
              Who We Are
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-primary-foreground mb-2">
              About Us
            </h1>
            <p className="text-primary-foreground/75 text-sm max-w-md">
              A trusted neighbourhood pharmacy committed to your health and
              wellness.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Store Info */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-card overflow-hidden">
                <div className="bg-primary p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl bg-primary-foreground/15 flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl text-primary-foreground leading-tight">
                        {storeInfo.name}
                      </h2>
                      <Badge className="bg-primary-foreground/15 text-primary-foreground/80 border-primary-foreground/20 text-[10px] mt-0.5">
                        Licensed Pharmacy
                      </Badge>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 space-y-5">
                  <InfoItem
                    icon={MapPin}
                    label="Address"
                    value={storeInfo.address}
                  />
                  <InfoItem
                    icon={Phone}
                    label="Phone"
                    value={
                      <a
                        href={`tel:${storeInfo.phone.replace(/\s/g, "")}`}
                        className="text-primary hover:underline"
                      >
                        {storeInfo.phone}
                      </a>
                    }
                  />
                  <InfoItem
                    icon={Mail}
                    label="Email"
                    value={
                      <a
                        href={`mailto:${storeInfo.email}`}
                        className="text-primary hover:underline break-all"
                      >
                        {storeInfo.email}
                      </a>
                    }
                  />
                  <InfoItem
                    icon={Clock}
                    label="Working Hours"
                    value={
                      <div className="space-y-0.5">
                        <p>{storeInfo.hours.weekdays}</p>
                        <p>{storeInfo.hours.sunday}</p>
                      </div>
                    }
                  />
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right — Description + Values */}
          <div className="lg:col-span-3 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Our Story
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-4 leading-tight">
                Committed to Your
                <br />
                Health &amp; Wellness
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>{storeInfo.description}</p>
                <p>
                  Located in the heart of the community, we offer an extensive
                  range of prescription medicines, over-the-counter drugs,
                  vitamins, health supplements, skincare products, and first aid
                  supplies — all at competitive prices with unmatched service.
                </p>
                <p>
                  Our team of licensed pharmacists is dedicated to helping you
                  understand your medications, prevent harmful drug
                  interactions, and maintain your health goals. We take pride in
                  being more than just a medicine store — we are your health
                  partners.
                </p>
              </div>
            </motion.div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <Card className="p-4 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 h-full">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <value.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-foreground mb-1">
                          {value.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="bg-muted/40 py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-card rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">
                  Find Us Here
                </p>
                <p className="text-xs text-muted-foreground">
                  {storeInfo.address}
                </p>
              </div>
            </div>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(storeInfo.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-primary hover:underline underline-offset-2"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
