import Image from "next/image";
import Link from "next/link";

export function NavigationBar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-10 flex h-[var(--nav-h)] items-center justify-between backdrop-blur-xl px-5 lg:px-35 xl:px-70">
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
          <b>ELGWorks</b>
        </Link>
      </div>

      <div className="flex gap-5">
        <Link href="/#home" className="text-white transition-colors duration-300 hover:text-[#FF2828]">Home</Link>
        <Link href="/#about" className="text-white transition-colors duration-300 hover:text-[#FF2828]">About</Link>
        <Link href="/#services" className="text-white transition-colors duration-300 hover:text-[#FF2828]">Services</Link>
        <Link href="/#works" className="text-white transition-colors duration-300 hover:text-[#FF2828]">Works</Link>
        <Link href="/#contact" className="text-white transition-colors duration-300 hover:text-[#FF2828]">Contact</Link>
      </div>
    </nav>
  );
}
