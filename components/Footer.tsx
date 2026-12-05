"use client";

import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  const base = pathname === "/" ? "" : "/";
  
  return (
    <footer className="flex w-full flex-col bg-[#111111] px-2 py-1 animate-[jumpIn_0.7s_ease-out_both]">
      {/* Social icons */}
      <nav
        aria-label="Social media"
        className="flex gap-3 py-5 md:justify-center"
      >
        <a
          href="https://www.facebook.com/profile.php?id=61596493576451"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <span className="block h-[35px] w-[35px] bg-white transition-colors duration-300 hover:bg-[#FF2828] [mask:url(/icons/facebook-logo.svg)_center/contain_no-repeat]" />
        </a>
        {/* <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <span className="block h-[35px] w-[35px] bg-white transition-colors duration-300 hover:bg-[#FF2828] [mask:url(/icons/twitter-logo.svg)_center/contain_no-repeat]" />
        </a> */}
        <a
          href="https://www.instagram.com/elgworks.ph/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <span className="block h-[35px] w-[35px] bg-white transition-colors duration-300 hover:bg-[#FF2828] [mask:url(/icons/instagram-logo.svg)_center/contain_no-repeat]" />
        </a>
        <a
          href="https://www.tiktok.com/@elg.works"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
        >
          <span className="block h-[35px] w-[35px] bg-white transition-colors duration-300 hover:bg-[#FF2828] [mask:url(/icons/tiktok-logo.svg)_center/contain_no-repeat]" />
        </a>
        <a
          href="https://www.youtube.com/@ELGWorks-ph"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
        >
          <span className="block h-[35px] w-[35px] bg-white transition-colors duration-300 hover:bg-[#FF2828] [mask:url(/icons/youtube-logo.svg)_center/contain_no-repeat]" />
        </a>
      </nav>

      {/* Page links */}
      <div className="flex flex-col gap-3 pl-1 md:flex-row md:justify-center">
        <a
          href={`${base}#home`}
          className="self-start text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Home
        </a>
        <a
          href={`${base}#about`}
          className="self-start text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          About
        </a>
        <a
          href={`${base}#services`}
          className="self-start text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Services
        </a>
        <a
          href={`${base}#works`}
          className="self-start text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Works
        </a>
        <a
          href={`${base}#contact`}
          className="self-start text-white transition-colors duration-300 hover:text-[#FF2828]"
        >
          Contact
        </a>
      </div>

      {/* Copyright */}
      <p className="py-5 pl-1 text-white md:text-center">
        © 2026 ELGWorks. All rights reserved.
      </p>
    </footer>
  );
}
