import Image from "next/image";
import Link from "next/link";

export function NavigationBar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-10 flex items-center backdrop-blur-md px-5 sm:px-5 md:px-5 lg:px-35 xl:px-70">
      <Link href="/" className="flex items-center gap-1 py-2">
        <Image
          src="/images/logo/ELGWorks-Logo.png"
          alt="ELGWorks logo"
          width={55}
          height={55}
          priority
        />
        <p>ELGWorks</p>
      </Link>
    </nav>
  );
}
