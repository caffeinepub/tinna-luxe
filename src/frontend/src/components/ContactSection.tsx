import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import type { Inquiry, backendInterface } from "../backend.d";

interface Props {
  waLink: string;
  actor: backendInterface | null;
}

const categories = [
  "Maxi Skirts",
  "Jorts & Boyfriend Jeans",
  "Dresses & Dinner Gowns",
  "Bum Shorts & Lounge Shorts",
  "Denim Short Skirts",
  "Palazzo Pants & Tops",
  "Other / Multiple Items",
];

const WaIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <title>WhatsApp</title>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function ContactSection({ waLink, actor }: Props) {
  const [form, setForm] = useState<Inquiry>({
    name: "",
    phone: "",
    interestedIn: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.interestedIn) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitInquiry(form);
      }
      setSubmitted(true);
      toast.success("Message sent! We'll respond on WhatsApp shortly.");
    } catch {
      toast.error("Something went wrong. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="section-label mb-3">GET IN TOUCH</p>
          <h2 className="section-title mb-4">Ready to Order?</h2>
          <p className="font-inter text-muted-foreground text-base max-w-xl mx-auto">
            Message us on WhatsApp to place your order. We respond fast!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* WhatsApp CTA Column */}
          <div className="reveal flex flex-col justify-center">
            <div
              className="p-8 md:p-10 text-center"
              style={{ backgroundColor: "oklch(0.97 0.012 30)" }}
            >
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
                style={{
                  backgroundColor: "oklch(0.88 0.055 22)",
                  color: "white",
                }}
              >
                <WaIcon />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-3">
                Order on WhatsApp
              </h3>
              <p className="font-inter text-sm text-muted-foreground mb-6">
                Tap the button below to start your order. Tell us what you love
                and we'll make it happen!
              </p>
              <p className="font-inter text-xs uppercase tracking-widest text-muted-foreground mb-6 italic">
                Affordable prices available – message us to order
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-blush text-xs w-full justify-center text-center inline-flex items-center gap-2"
                data-ocid="contact.primary_button"
              >
                <WaIcon />
                Order on WhatsApp Now
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="reveal reveal-delay-2">
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center p-8"
                style={{ backgroundColor: "oklch(0.97 0.012 30)" }}
                data-ocid="contact.success_state"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4 text-2xl"
                  style={{ backgroundColor: "oklch(0.88 0.055 22)" }}
                >
                  ✓
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">
                  Message Sent!
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Thank you for reaching out. We'll respond on WhatsApp very
                  soon!
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.modal"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-name"
                    className="text-xs font-semibold uppercase tracking-widest"
                  >
                    Full Name <span className="text-blush-dark">*</span>
                  </Label>
                  <Input
                    id="contact-name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    required
                    className="border-border focus-visible:ring-blush h-11 font-inter text-sm"
                    data-ocid="contact.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-phone"
                    className="text-xs font-semibold uppercase tracking-widest"
                  >
                    WhatsApp Number <span className="text-blush-dark">*</span>
                  </Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="e.g. 08012345678"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    required
                    className="border-border focus-visible:ring-blush h-11 font-inter text-sm"
                    data-ocid="contact.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-category"
                    className="text-xs font-semibold uppercase tracking-widest"
                  >
                    Category of Interest{" "}
                    <span className="text-blush-dark">*</span>
                  </Label>
                  <Select
                    value={form.interestedIn}
                    onValueChange={(val) =>
                      setForm((p) => ({ ...p, interestedIn: val }))
                    }
                  >
                    <SelectTrigger
                      className="h-11 font-inter text-sm"
                      data-ocid="contact.select"
                    >
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem
                          key={cat}
                          value={cat}
                          className="font-inter text-sm"
                        >
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-message"
                    className="text-xs font-semibold uppercase tracking-widest"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us more about what you're looking for..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    rows={3}
                    className="border-border focus-visible:ring-blush font-inter text-sm resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-blush w-full justify-center text-xs disabled:opacity-60 disabled:cursor-not-allowed"
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <span className="inline-block w-4 h-4 border-2 border-foreground/40 border-t-foreground rounded-full animate-spin" />
                  ) : (
                    <WaIcon />
                  )}
                  {submitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
