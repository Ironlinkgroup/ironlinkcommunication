import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "NexusLink", href: "/nexuslink-cap" },
  { label: "Contact Us", href: "/contact" },
  { label: "About Us", href: "/about" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#242021]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Ironlink Communications home"
          className="inline-flex shrink-0 items-center"
        >
          <Image
            src="/ironlink-logo.jpg"
            alt="Ironlink Communications Limited"
            width={1600}
            height={450}
            priority
            className="h-auto w-[170px] object-contain sm:w-[205px]"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex flex-1 flex-wrap items-center justify-end gap-x-5 gap-y-2 sm:gap-x-7"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs font-semibold text-white/75 transition-colors hover:text-[#F5821F] sm:text-[13px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
