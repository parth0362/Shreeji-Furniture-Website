"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_RAW,
  PROPERTY_OPTIONS,
  whatsappUrl,
} from "@/app/site-content";

export function ContactSection() {
  const [property, setProperty] = useState<string>("3 BHK");
  const [formStatus, setFormStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      "Hello Shreeji Furniture, I would like a free consultation.",
      `Name: ${String(data.get("name")).trim()}`,
      `Mobile: ${data.get("mobile")}`,
      `Location: ${String(data.get("location")).trim()}`,
      `Property: ${property}`,
      `Approximate budget: ${data.get("budget") || "Please guide me"}`,
      `Message: ${String(data.get("message") || "").trim()}`,
    ].join("\n");

    setFormStatus(
      "Your details are ready. Send the pre-filled message in WhatsApp to complete your request."
    );
    window.location.href = whatsappUrl(text);
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28"
    >
      <div className="overflow-hidden rounded-[28px] border border-[#E3DBD0] bg-white shadow-[0_28px_75px_-35px_rgba(36,28,22,0.35)] lg:grid lg:grid-cols-12">
        <div className="flex flex-col justify-between bg-[#241C16] p-8 text-[#FAF7F2] sm:p-11 lg:col-span-5 lg:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9BE8F]/30 bg-white/5 px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.18em] text-[#E5CFA6] uppercase">
              22+ Years of Trust
            </span>

            <h2 className="mt-5 font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#FAF7F2]">
              Let&apos;s build your
              <br />
              <em className="font-normal italic text-[#E5CFA6]">dream home.</em>
            </h2>

            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#D8CEC0]">
              Tell us a little about your flat or home. We&apos;ll help you plan the layout,
              materials, and a realistic budget.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/12 pt-7">
              <a
                href={`tel:+${PHONE_RAW}`}
                className="group flex items-center gap-3.5 text-[#FAF7F2] transition-colors hover:text-[#E5CFA6]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#D4B17C]">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.15em] text-[#BCAE9E] uppercase">
                    Call or WhatsApp
                  </p>
                  <p className="font-serif text-2xl font-medium">{PHONE_DISPLAY}</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#D4B17C]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.15em] text-[#BCAE9E] uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-[14.5px] text-[#E7DFD3]">
                    Ranip, Ahmedabad, Gujarat
                    <br />
                    <span className="text-[13px] text-[#BCAE9E]">
                      Serving Ahmedabad &amp; nearby areas
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-9 border-t border-white/12 pt-6">
            <div className="flex flex-wrap items-center gap-5 text-[13.5px] font-medium">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E5CFA6] transition-colors hover:text-white"
              >
                Instagram <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E5CFA6] transition-colors hover:text-white"
              >
                Facebook <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-2 text-[12px] text-[#BCAE9E]">{INSTAGRAM_HANDLE}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#FAF7F2] p-8 sm:p-11 lg:col-span-7 lg:p-12">
          <div>
            <p className="text-[12px] font-semibold text-[#3B3129]">What are you planning?</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Property type">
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
                        : "border border-[#D9CFC2] bg-white text-[#4C4137] hover:border-[#B08D57]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-[12.5px] font-medium text-[#3B3129]">Your name</span>
              <input
                name="name"
                placeholder="Full name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                pattern=".*\S.*"
                className="mt-1.5 w-full rounded-xl border border-[#D9CFC2] bg-white px-4 py-3 text-[15px] text-[#241C16] placeholder:text-[#9A8D7F] focus:border-[#B08D57]"
              />
            </label>

            <label className="block">
              <span className="text-[12.5px] font-medium text-[#3B3129]">Mobile number</span>
              <input
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit Indian mobile number"
                required
                className="mt-1.5 w-full rounded-xl border border-[#D9CFC2] bg-white px-4 py-3 text-[15px] text-[#241C16] placeholder:text-[#9A8D7F] focus:border-[#B08D57]"
              />
            </label>

            <label className="block">
              <span className="text-[12.5px] font-medium text-[#3B3129]">Area / Location</span>
              <input
                name="location"
                placeholder="e.g. Ranip, Bopal, Gota"
                autoComplete="address-level2"
                required
                minLength={2}
                maxLength={150}
                pattern=".*\S.*"
                className="mt-1.5 w-full rounded-xl border border-[#D9CFC2] bg-white px-4 py-3 text-[15px] text-[#241C16] placeholder:text-[#9A8D7F] focus:border-[#B08D57]"
              />
            </label>

            <label className="block">
              <span className="text-[12.5px] font-medium text-[#3B3129]">
                Approximate budget <span className="font-normal text-[#8C7E71]">(optional)</span>
              </span>
              <input
                name="budget"
                placeholder="e.g. ₹13–15 Lakhs"
                maxLength={100}
                className="mt-1.5 w-full rounded-xl border border-[#D9CFC2] bg-white px-4 py-3 text-[15px] text-[#241C16] placeholder:text-[#9A8D7F] focus:border-[#B08D57]"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="text-[12.5px] font-medium text-[#3B3129]">
                Tell us about your home{" "}
                <span className="font-normal text-[#8C7E71]">(optional)</span>
              </span>
              <textarea
                name="message"
                rows={3}
                maxLength={1500}
                placeholder="Share your requirements, possession timeline, or ideas…"
                className="mt-1.5 w-full rounded-xl border border-[#D9CFC2] bg-white px-4 py-3 text-[15px] text-[#241C16] placeholder:text-[#9A8D7F] focus:border-[#B08D57]"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#241C16] px-6 py-3.5 text-[14.5px] font-semibold text-[#FAF7F2] shadow-md transition-all hover:bg-[#3A2E25]"
          >
            <MessageCircle className="h-4.5 w-4.5 text-[#D9BE8F]" aria-hidden="true" />
            <span>Send Request on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 text-[#D9BE8F]" aria-hidden="true" />
          </button>

          <p className="mt-3 text-center text-[12px] text-[#6B5E52]">
            Opens WhatsApp with your details pre-filled so you can review and send.
          </p>

          {formStatus && (
            <p role="status" className="mt-3 rounded-xl bg-[#EFEAE1] px-4 py-2.5 text-center text-[13px] font-medium text-[#241C16]">
              {formStatus}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
