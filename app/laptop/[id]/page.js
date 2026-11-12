import Link from "next/link";
import { notFound } from "next/navigation";
import { laptops, formatPrice } from "@/lib/data";
import ShareButton from "@/components/ShareButton";

export function generateStaticParams() {
  return laptops.map((laptop) => ({
    id: String(laptop.id),
  }));
}

export default async function LaptopDetail({ params }) {
  const { id } = await params;
  const laptop = laptops.find((l) => String(l.id) === id);
  if (!laptop) notFound();

  const specs = [
    ["Condition", laptop.condition],
    ["Processor", laptop.processor],
    ["RAM", laptop.ram],
    ["Storage", laptop.storage],
    ["Screen", laptop.screenSize],
    ["Battery Health", laptop.batteryHealth],
    ["Location", laptop.location],
    ["Posted", laptop.postedDate],
  ];

  const whatsappMessage = encodeURIComponent(
    `Hi ${laptop.sellerName}, I saw your "${laptop.title}" listed on LaptopSoko for ${formatPrice(laptop.price)}. Is it still available?`
  );

  return (
    <main className="min-h-screen flex-1 bg-zinc-50 pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-6">
        <Link
          href="/"
          className="text-sm font-medium text-emerald-700 hover:underline"
        >
          ← Back to all laptops
        </Link>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {/* Photo */}
          <img
            src={laptop.image}
            alt={laptop.title}
            className="h-80 w-full rounded-2xl object-cover shadow-lg"
          />

          {/* Info */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-zinc-900">{laptop.title}</h1>
            <p className="mt-1 text-sm text-zinc-500">{laptop.condition}</p>

            <p className="mt-4 text-3xl font-extrabold text-emerald-700">
              {formatPrice(laptop.price)}
            </p>

            {/* Spec table */}
            <dl className="mt-6 divide-y divide-zinc-100 text-sm">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between py-2">
                  <dt className="text-zinc-500">{label}</dt>
                  <dd className="font-medium text-zinc-900">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Contact seller buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={`https://wa.me/${laptop.sellerPhone}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-emerald-600 py-3 text-center font-semibold text-white shadow transition hover:bg-emerald-700"
              >
                💬 Chat on WhatsApp
              </a>
              <a
                href={`tel:+${laptop.sellerPhone}`}
                className="rounded-xl bg-zinc-100 py-3 text-center font-semibold text-zinc-800 transition hover:bg-zinc-200"
              >
                📞 Call {laptop.sellerName}
              </a>
              <ShareButton title={laptop.title} price={laptop.price} />
            </div>

            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
              ⚠️ Safety tip: Meet in a public place on campus, inspect the
              laptop before paying, and never send money in advance.
            </p>
          </div>
        </div>

        {/* Description */}
        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-zinc-900">Description</h2>
          <p className="mt-2 text-sm leading-7 text-zinc-600">
            {laptop.description}
          </p>
        </section>

        <footer className="mt-10 border-t border-zinc-200 pt-6 text-center text-sm text-zinc-500">
          <p>LaptopSoko — by students, for students. DeKUT, Nyeri. © 2026</p>
          <p className="mt-1 text-xs text-zinc-400">
            Built with 💚 by{" "}
            <span className="font-semibold text-emerald-700">Migwi</span>, IT
            Student @ Dedan Kimathi University of Technology
          </p>
        </footer>
      </div>
    </main>
  );
}
