"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Download, FileText, MapPin, Phone, User } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/site/BrandIcons";
import {
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OWNER_ALIAS,
  OWNER_NAME,
  PHONE_DISPLAY,
  PHONE_RAW,
  PROPERTY_OPTIONS,
  VISITING_CARD_PATH,
  whatsappUrl,
} from "@/app/site-content";

const FOCUS_AREAS = [
  "Full Turnkey",
  "TV Unit",
  "Modular Kitchen",
  "Wardrobes",
  "Bedroom Set",
  "False Ceiling & Lights",
] as const;

export function ContactSection() {
  const [property, setProperty] = useState<string>("3 BHK");
  const [focusAreas, setFocusAreas] = useState<string[]>(["Full Turnkey"]);
  const [formStatus, setFormStatus] = useState("");

  function toggleFocus(area: string) {
    setFocusAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const scopeLine = focusAreas.length > 0 ? focusAreas.join(", ") : "Complete guidance";
    const text = [
      "Hello Shreeji Furniture, I would like a free consultation.",
      `Name: ${String(data.get("name")).trim()}`,
      `Mobile: ${data.get("mobile")}`,
      `Location: ${String(data.get("location")).trim()}`,
      `Property: ${property}`,
      `Work needed: ${scopeLine}`,
      `Approximate budget: ${data.get("budget") || "Please guide me"}`,
      `Message: ${String(data.get("message") || "").trim()}`,
    ].join("\n");

    setFormStatus(
      "Your details are ready. Review and tap Send in WhatsApp to complete your request."
    );
    window.location.href = whatsappUrl(text);
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] px-4 pt-6 pb-20 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28"
    >
      <div className="overflow-hidden rounded-[28px] border border-[#DFD6C8] bg-[#FAF7F2] shadow-[0_32px_80px_-34px_rgba(36,28,22,0.38)] lg:grid lg:grid-cols-12">
        {/* Left Deep Espresso Walnut Panel with ambient brass sheen */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#211913] p-8 text-[#FAF7F2] sm:p-11 lg:col-span-5 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{
              background: "radial-gradient(circle, #C8A46C 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <Image
                src="/logo-mark.webp"
                alt="Shreeji Furniture mark"
                width={42}
                height={42}
                unoptimized
                className="h-10 w-10 rounded-xl border border-[#DEC08A]/40 object-cover shadow-md"
              />
              <span className="liquid-glass-dark inline-flex items-center rounded-full border px-4 py-1 text-[10.5px] font-semibold tracking-[0.2em] text-[#E5CFA6] uppercase">
                22+ Years of Trust
              </span>
            </div>

            <h2 className="mt-5 font-serif text-[clamp(2.3rem,3.6vw,3.3rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#FAF7F2]">
              Let&apos;s build your
              <br />
              <em className="font-normal italic text-[#E7D0A4]">dream home.</em>
            </h2>

            <p className="mt-4 max-w-sm text-[15px] leading-[1.72] text-[#DDD3C5]">
              Share your property type and area. We&apos;ll call or message you to schedule a site
              visit and help plan a realistic budget.
            </p>

            <div className="mt-8 space-y-3.5 border-t border-white/12 pt-7">
              <div className="liquid-glass-dark flex items-center gap-4 rounded-2xl border p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C49E65]/20 text-[#DEC08A]">
                  <User className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-medium tracking-[0.18em] text-[#C8BBA9] uppercase">
                    Founder &amp; Proprietor
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-[#FAF7F2]">
                    {OWNER_NAME}{" "}
                    <span className="font-normal text-[#DDD3C5]">({OWNER_ALIAS})</span>
                  </p>
                </div>
              </div>

              <a
                href={`tel:+${PHONE_RAW}`}
                className="liquid-glass-dark group flex items-center gap-4 rounded-2xl border p-4 text-[#FAF7F2] transition-all hover:border-[#DEC08A]/55"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C49E65]/20 text-[#DEC08A]">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-medium tracking-[0.18em] text-[#C8BBA9] uppercase">
                    Call or WhatsApp
                  </p>
                  <p className="mt-0.5 font-sans text-[20px] font-semibold tracking-[0.02em] text-[#FAF7F2] tabular-nums transition-colors group-hover:text-[#E7D0A4]">
                    {PHONE_DISPLAY}
                  </p>
                </div>
              </a>

              <div className="liquid-glass-dark flex items-start gap-4 rounded-2xl border p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C49E65]/20 text-[#DEC08A]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10.5px] font-medium tracking-[0.18em] text-[#C8BBA9] uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-[14.5px] font-medium text-[#FAF7F2]">
                    Ranip, Ahmedabad, Gujarat
                  </p>
                  <p className="text-[12.5px] text-[#C8BBA9]">
                    Serving Ahmedabad &amp; nearby areas
                  </p>
                </div>
              </div>

              <a
                href={VISITING_CARD_PATH}
                download="Shreeji-Furniture-Visiting-Card.pdf"
                target="_blank"
                rel="noreferrer"
                className="liquid-glass-dark group flex items-center justify-between gap-4 rounded-2xl border p-4 text-[#FAF7F2] transition-all hover:border-[#DEC08A]/55"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C49E65]/20 text-[#DEC08A]">
                    <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-medium tracking-[0.18em] text-[#C8BBA9] uppercase">
                      Visiting Card PDF
                    </p>
                    <p className="mt-0.5 text-[14px] font-medium text-[#E7D0A4] underline decoration-[#E7D0A4]/50 underline-offset-4 transition-colors group-hover:text-[#FAF7F2]">
                      Download Official Card
                    </p>
                  </div>
                </div>
                <Download
                  className="h-4.5 w-4.5 shrink-0 text-[#DEC08A] transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-9 border-t border-white/12 pt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium text-[#FAF7F2]"
              >
                <InstagramIcon className="h-4 w-4 text-[#DEC08A]" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DEC08A]" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium text-[#FAF7F2]"
              >
                <FacebookIcon className="h-4 w-4 text-[#DEC08A]" />
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DEC08A]" />
              </a>
              <a
                href={whatsappUrl()}
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium text-[#FAF7F2]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#DEC08A]" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DEC08A]" />
              </a>
            </div>
            <p className="mt-3 text-[12px] text-[#BCAE9E]">{INSTAGRAM_HANDLE}</p>
          </div>
        </div>

        {/* Right Warm Ivory Liquid-Glass Form Panel */}
        <form onSubmit={handleSubmit} className="bg-[#FAF7F2] p-8 sm:p-11 lg:col-span-7 lg:p-12">
          {/* Step 1: Property & Scope */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#241C16] text-[10.5px] font-semibold text-[#E5CFA6] tabular-nums">
                1
              </span>
              <p className="text-[12.5px] font-semibold tracking-[0.04em] text-[#241C16]">
                Select your property &amp; work needed
              </p>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-2" role="group" aria-label="Property type">
              {PROPERTY_OPTIONS.map((option) => {
                const selected = property === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setProperty(option)}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                      selected
                        ? "bg-[#241C16] text-[#FAF7F2] shadow-sm"
                        : "liquid-glass-light-scrolled border text-[#4C4137] hover:border-[#B08D57]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Areas of work">
              {FOCUS_AREAS.map((area) => {
                const active = focusAreas.includes(area);
                return (
                  <button
                    key={area}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFocus(area)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                      active
                        ? "border-[#B08D57] bg-[#EFE5D2] text-[#241C16]"
                        : "border-[#E3DBD0] bg-white/70 text-[#6B5E52] hover:border-[#C4A574]"
                    }`}
                  >
                    {active && <Check className="h-3 w-3 text-[#8F6D39]" aria-hidden="true" />}
                    <span>{area}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Details */}
          <div className="mt-8 border-t border-[#E6DED2] pt-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#241C16] text-[10.5px] font-semibold text-[#E5CFA6] tabular-nums">
                2
              </span>
              <p className="text-[12.5px] font-semibold tracking-[0.04em] text-[#241C16]">
                Your contact details
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[12px] font-medium text-[#4C4137]">Full name</span>
                <div className="relative mt-1.5">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A8B7A]"
                    aria-hidden="true"
                  />
                  <input
                    name="name"
                    placeholder="e.g. Rajesh Patel"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    pattern=".*\S.*"
                    className="w-full rounded-xl border border-[#DDD3C5] bg-white py-3 pr-4 pl-10 text-[14.5px] text-[#241C16] shadow-[inset_0_1px_2px_rgba(36,28,22,0.03)] transition-colors placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-[12px] font-medium text-[#4C4137]">Mobile number</span>
                <div className="relative mt-1.5">
                  <Phone
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A8B7A]"
                    aria-hidden="true"
                  />
                  <input
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit Indian mobile number"
                    required
                    className="w-full rounded-xl border border-[#DDD3C5] bg-white py-3 pr-4 pl-10 font-sans text-[14.5px] text-[#241C16] tabular-nums shadow-[inset_0_1px_2px_rgba(36,28,22,0.03)] transition-colors placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-[12px] font-medium text-[#4C4137]">Area / Location</span>
                <div className="relative mt-1.5">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A8B7A]"
                    aria-hidden="true"
                  />
                  <input
                    name="location"
                    placeholder="e.g. Ranip, Bopal, Gota"
                    autoComplete="address-level2"
                    required
                    minLength={2}
                    maxLength={150}
                    pattern=".*\S.*"
                    className="w-full rounded-xl border border-[#DDD3C5] bg-white py-3 pr-4 pl-10 text-[14.5px] text-[#241C16] shadow-[inset_0_1px_2px_rgba(36,28,22,0.03)] transition-colors placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-[12px] font-medium text-[#4C4137]">
                  Approximate budget <span className="font-normal text-[#8C7E71]">(optional)</span>
                </span>
                <input
                  name="budget"
                  placeholder="e.g. ₹13–15 Lakhs"
                  maxLength={100}
                  className="mt-1.5 w-full rounded-xl border border-[#DDD3C5] bg-white px-4 py-3 text-[14.5px] text-[#241C16] shadow-[inset_0_1px_2px_rgba(36,28,22,0.03)] transition-colors placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="text-[12px] font-medium text-[#4C4137]">
                  Tell us about your home{" "}
                  <span className="font-normal text-[#8C7E71]">(optional)</span>
                </span>
                <textarea
                  name="message"
                  rows={3}
                  maxLength={1500}
                  placeholder="Share your requirements, possession timeline, or ideas…"
                  className="mt-1.5 w-full rounded-xl border border-[#DDD3C5] bg-white px-4 py-3 text-[14.5px] text-[#241C16] shadow-[inset_0_1px_2px_rgba(36,28,22,0.03)] transition-colors placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="liquid-brass-btn mt-7 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[14.5px] font-semibold text-[#1C150F] transition-all hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            <span>Send Consultation Request on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="mt-3 text-center text-[12px] text-[#6B5E52]">
            Opens WhatsApp with your details pre-filled so you can review and send.
          </p>

          {formStatus && (
            <p
              role="status"
              className="mt-4 rounded-xl border border-[#C4A574]/50 bg-[#EFE5D2]/60 px-4 py-3 text-center text-[13px] font-medium text-[#241C16]"
            >
              {formStatus}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
