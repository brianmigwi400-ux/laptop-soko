import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.svg"
            alt="LaptopSoko logo"
            className="h-9 w-9 rounded-xl shadow-sm"
          />
          <span className="text-xl font-bold tracking-tight text-emerald-700">
            Laptop<span className="text-zinc-900">Soko</span>
          </span>
          <span className="hidden rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 sm:inline">
            DeKUT
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="hidden text-sm font-medium text-zinc-600 hover:text-emerald-700 sm:block"
          >
            Browse
          </Link>
          <Link
            href="/sell"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            + Sell a Laptop
          </Link>
        </div>
      </nav>
    </header>
  );
}
