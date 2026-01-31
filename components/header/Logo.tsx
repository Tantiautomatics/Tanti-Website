import Link from "next/link"

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1.5 sm:gap-2 relative z-10 group min-h-[44px] min-w-[44px] justify-center md:justify-start" aria-label="Tanti Automatics Home">
      <div className="relative w-28 h-7 xs:w-32 xs:h-8 sm:w-40 sm:h-10">
        <img
          src="/tanti-automatics-logo.png"
          alt="Tanti Automatics Pvt. Ltd. Logo"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          loading="eager"
          width={160}
          height={40}
        />
      </div>
    </Link>
  )
}
