"use client";

import { PlaneIcon } from "../components/PlaneIcon";
import { useState, type FormEvent } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      body: new FormData(e.currentTarget),
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      setStatus("sent");
      e.currentTarget.reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100svh-var(--nav-h))] flex-col bg-[#111111] px-5 py-16 lg:px-35 xl:px-70"
    >
      <div className="relative z-10 text-center animate-[jumpIn_0.7s_ease-out_both]">
        <h2 className="text-[25px] font-bold leading-relaxed sm:text-[30px] md:text-[40px] text-white">
          Contact
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[#9a9894] md:text-lg">
          Tell me about your project. I'll get back to you within a day or two.
        </p>
      </div>

      <div className="relative z-10 flex flex-1 items-center py-12 animate-[jumpIn_0.7s_ease-out_both]">
        <div className="grid w-full gap-12 md:grid-cols-2 md:gap-20">
          {/* Left: contact details */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-bold text-[#EDEAE4]">Email</h3>
              <a
                href="mailto:elgworks.ph@gmail.com"
                className="text-[#9a9894] transition-colors duration-300 hover:text-[#FF2828]"
              >
                elgworks.ph@gmail.com
              </a>
            </div>
            <div>
              <h3 className="font-bold text-[#EDEAE4]">Facebook</h3>
              <a
                href="https://www.facebook.com/profile.php?id=61596493576451"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9a9894] transition-colors duration-300 hover:text-[#FF2828]"
              >
                Message me on Facebook →
              </a>
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm text-[#EDEAE4]">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="rounded-lg border border-white/10 bg-[#1E1E1E] px-4 py-3 text-[#EDEAE4] outline-none transition-colors focus:border-[#FF2828]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm text-[#EDEAE4]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-lg border border-white/10 bg-[#1E1E1E] px-4 py-3 text-[#EDEAE4] outline-none transition-colors focus:border-[#FF2828]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-[#EDEAE4]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="resize-none rounded-lg border border-white/10 bg-[#1E1E1E] px-4 py-3 text-[#EDEAE4] outline-none transition-colors focus:border-[#FF2828]"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#EDEAE4] px-6 py-3 text-[#1E1E1E] transition-colors duration-300 hover:text-[#FF2828] cursor-pointer"
            >
              <PlaneIcon data-plane-dock className="h-6 w-6 text-[#FF2828]" />
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "sent" && (
              <p className="text-sm text-[#EDEAE4]">
                Thanks! Your message was sent.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-[#FF2828]">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
