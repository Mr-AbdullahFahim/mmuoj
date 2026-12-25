import Image from "next/image";
import Link from "next/link";

export function Logo({ src }: { src: string | null }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5 font-display text-xl font-bold">
      {src ? (
        <Image src={src} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
      ) : (
        <svg viewBox="0 0 40 40" className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#0b6b4f" />
          <path d="M24 9a11.500 11.500 0 1 0 7 18.500A9.500 9.500 0 0 1 24 9Z" fill="#f2b544" />
        </svg>
      )}
      <span>MMUoJ</span>
    </Link>
  );
}
