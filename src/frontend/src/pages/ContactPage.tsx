import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContactMessage } from "../hooks/useQueries";

const storeContact = {
  address: "123 Medical Street, City Name, State — 000000",
  phone: "+91 00000 00000",
  email: "krupa.medical@email.com",
  hours: {
    weekdays: "Mon – Sat: 8:00 AM – 9:00 PM",
    sunday: "Sunday: 10:00 AM – 6:00 PM",
  },
};

function ContactInfoItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string | React.ReactNode;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="text-sm font-medium text-primary hover:underline underline-offset-2"
          >
            {value}
          </a>
        ) : (
          <div className="text-sm font-medium text-foreground">{value}</div>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const {
    mutate: submitContact,
    isPending,
    isError,
    error,
  } = useSubmitContactMessage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!message.trim()) {
      toast.error("Please enter your message");
      return;
    }

    submitContact(
      { name: name.trim(), email: email.trim(), message: message.trim() },
      {
        onSuccess: () => {
          setSubmitted(true);
          setName("");
          setEmail("");
          setMessage("");
          toast.success("Message sent! We'll get back to you soon.");
        },
        onError: (err) => {
          toast.error(`Failed to send message: ${(err as Error).message}`);
        },
      },
    );
  };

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
              Get in Touch
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-primary-foreground mb-2">
              Contact Us
            </h1>
            <p className="text-primary-foreground/75 text-sm max-w-md">
              Have questions about medicines, prescriptions, or deliveries? We'd
              love to help.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Contact Form — left */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="font-display font-bold text-xl flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Send a Message
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Fill in the form and we'll respond within 24 hours.
                  </p>
                </CardHeader>

                <CardContent>
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-10 gap-3"
                      data-ocid="contact.success_state"
                    >
                      <CheckCircle2 className="w-14 h-14 text-brand-green" />
                      <p className="font-display font-bold text-lg text-foreground">
                        Message Sent!
                      </p>
                      <p className="text-sm text-muted-foreground text-center max-w-sm">
                        Thank you for reaching out. Our team will get back to
                        you at {email || "your email"} within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSubmitted(false)}
                        className="mt-2"
                      >
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5 mt-2">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-name"
                          className="text-sm font-medium"
                        >
                          Your Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Dr. Ramesh Patel"
                          className="h-10"
                          autoComplete="name"
                          data-ocid="contact.name_input"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-email"
                          className="text-sm font-medium"
                        >
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="h-10"
                          autoComplete="email"
                          data-ocid="contact.email_input"
                        />
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-message"
                          className="text-sm font-medium"
                        >
                          Message <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                          id="contact-message"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us how we can help you…"
                          rows={5}
                          className="resize-none"
                          data-ocid="contact.message_textarea"
                        />
                      </div>

                      {/* Error */}
                      {isError && (
                        <div
                          className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg"
                          data-ocid="contact.error_state"
                        >
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span>
                            {(error as Error)?.message ??
                              "Failed to send message. Please try again."}
                          </span>
                        </div>
                      )}

                      <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full gap-2 font-semibold"
                        data-ocid="contact.submit_button"
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Contact Details — right */}
          <div className="lg:col-span-2 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <Card className="shadow-card">
                <CardHeader className="pb-3">
                  <CardTitle className="font-display font-bold text-base">
                    Store Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <ContactInfoItem
                    icon={MapPin}
                    label="Address"
                    value={storeContact.address}
                  />
                  <ContactInfoItem
                    icon={Phone}
                    label="Phone"
                    value={storeContact.phone}
                    href={`tel:${storeContact.phone.replace(/\s/g, "")}`}
                  />
                  <ContactInfoItem
                    icon={Mail}
                    label="Email"
                    value={storeContact.email}
                    href={`mailto:${storeContact.email}`}
                  />
                  <ContactInfoItem
                    icon={Clock}
                    label="Working Hours"
                    value={
                      <div className="space-y-0.5">
                        <p>{storeContact.hours.weekdays}</p>
                        <p>{storeContact.hours.sunday}</p>
                      </div>
                    }
                  />
                </CardContent>
              </Card>

              {/* Quick Help Note */}
              <Card className="bg-primary/5 border-primary/20 shadow-none">
                <CardContent className="p-4">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                    Need Urgent Help?
                  </p>
                  <p className="text-sm text-foreground font-medium mb-1">
                    Call us directly
                  </p>
                  <p className="text-xs text-muted-foreground">
                    For prescriptions, medicine inquiries, or delivery tracking,
                    call us during working hours for the fastest response.
                  </p>
                  <a
                    href={`tel:${storeContact.phone.replace(/\s/g, "")}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-2"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {storeContact.phone}
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
