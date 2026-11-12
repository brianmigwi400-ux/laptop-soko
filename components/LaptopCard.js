import Link from "next/link";
import { formatPrice } from "@/lib/data";

export default function LaptopCard({ laptop, index = 0 }) {
  return (
    <Link
      href={`/laptop/${laptop.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Photo */}
      <div className="relative h-44 overflow-hidden bg-zinc-100">
        <img
          src={laptop.image}
          alt={laptop.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
          {laptop.condition}
        </span>
        {laptop.sold && (
          <span className="absolute right-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
            SOLD
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-zinc-900 group-hover:text-emerald-700">
          {laptop.title}
        </h3>
        <p className="mt-1 text-sm text-zinc-500">
          {laptop.ram} RAM · {laptop.storage} · {laptop.processor}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-emerald-700">
            {formatPrice(laptop.price)}
          </span>
          <span className="text-xs text-zinc-400">📍 {laptop.location}</span>
        </div>
      </div>
    </Link>
  );
}