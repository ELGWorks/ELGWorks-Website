"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import MenuToggle from "./MenuToggle";

export function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-10 flex h-[var(--nav-h)] items-center justify-between backdrop-blur-xl px-5 lg:px-35 xl:px-70 animate-[jumpIn_0.7s_ease-out_both]">
      {/* Left side, Logo link to home */}
      <div>
        <Link href="/" className="flex items-center gap-1 py-2">
          <Image
            src="/images/logo/ELGWorks-Logo.png"
            alt="ELGWorks logo"
            width={55}
            height={55}
            priority
          />
          <b className="text-white">ELGWorks</b>
        </Link>
      </div>

      {/* Desktop navigation */}
      <div className="hidden gap-5 md:flex">
        <Link
          href="/#home"
          className="text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Home
        </Link>
        <Link
          href="/#about"
          className="text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          About
        </Link>
        <Link
          href="/#services"
          className="text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Services
        </Link>
        <Link
          href="/#works"
          className="text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Works
        </Link>
        <Link
          href="/#contact"
          className="text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Contact
        </Link>
      </div>

      {/* Mobile menu toggle */}
      <div className="md:hidden">
        <MenuToggle isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
      </div>

      {/* Mobile navigation */}
      <div
        className={`absolute inset-x-0 top-full overflow-hidden bg-[#111111]/95 backdrop-blur-xl transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-5 py-3">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="border-b border-white/10 py-4 text-white hover:text-[#FF2828]"
          >
            Home
          </Link>
          <Link
            href="/#about"
            onClick={() => setIsOpen(false)}
            className="border-b border-white/10 py-4 text-white hover:text-[#FF2828]"
          >
            About
          </Link>
          <Link
            href="/#services"
            onClick={() => setIsOpen(false)}
            className="border-b border-white/10 py-4 text-white hover:text-[#FF2828]"
          >
            Services
          </Link>
          <Link
            href="/#works"
            onClick={() => setIsOpen(false)}
            className="border-b border-white/10 py-4 text-white hover:text-[#FF2828]"
          >
            Works
          </Link>
          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="border-b border-white/10 py-4 text-white hover:text-[#FF2828]"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
