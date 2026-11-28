import Image from "next/image";
import Link from "next/link";

export function NavigationBar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-10 flex justify-between items-center backdrop-blur-md px-5 sm:px-5 md:px-5 lg:px-35 xl:px-70">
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
        <Link href="/">Home</Link>
        <Link href="/services">Services</Link>
        <Link href="/about">About</Link>
        <Link href="/works">Works</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
