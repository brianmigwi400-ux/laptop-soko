
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { laptops as sampleLaptops, formatPrice } from "@/lib/data";
import ShareButton from "@/components/ShareButton";
import { createClient } from "@/lib/supabase/client";

function LaptopDetailContent() {
  const params = useParams();
  const id = String(params.id);

  const [laptop, setLaptop] = useState(
    sampleLaptops.find((item) => String(item.id) === id) || null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadLaptop() {
      const sample = sampleLaptops.find(
        (item) => String(item.id) === id
      );

      if (sample) {
        if (active) {
          setLaptop(sample);
          setLoading(false);
        }
        return;
      }

      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("laptops")
          .select("*")
          .eq("id", id)
          .eq("status", "approved")
          .maybeSingle();

        if (error) throw error;

        if (!data) {
          if (active) setLaptop(null);
          return;
        }

        const approvedLaptop = {
          id: data.id,
          title: data.title,
          price: Number(data.price),
          condition: data.condition,
          ram: data.ram || "Not specified",
          storage: data.storage || "Not specified",
          processor: data.processor || "Not specified",
          screenSize: data.screen_size || "Not specified",
          batteryHealth:
            data.battery_health != null
              ? `${data.battery_health}%`
              : "Not specified",
          image: data.image_url || "/laptops/4.jpg",
          description: data.description || "No description provided.",
          sellerName: data.seller_name || "Seller",
          sellerPhone: data.seller_phone || "",
          location: data.location || "DeKUT",
          postedDate: data.created_at || data.posted_date,
          sold: data.sold === true,
        };

        if (active) setLaptop(approvedLaptop);
      } catch (err) {
        console.error("Could not load laptop:", err);

        if (active) {
          setError("We couldn't load this advert. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLaptop();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-50 px-4 py-20 text-center">
        <p className="text-zinc-600">Loading laptop advert...</p>
      </main>
    );
  }

  if (!laptop) {
    return (
      <main className="min-h-screen bg-zinc-50 px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900">
          Advert not found
        </h1>

        <p className="mt-2 text-zinc-600">
          This advert may have been removed or may not yet be approved.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Back to laptops
        </Link>
      </main>
    );
  }

  const specs = [
    ["Condition", laptop.condition],
    ["Processor", laptop.processor],
    ["RAM", laptop.ram],
    ["Storage", laptop.storage],
    ["Screen", laptop.screenSize],
    ["Battery Health", laptop.batteryHealth],
    ["Location", laptop.location],
    [
      "Posted",
      laptop.postedDate
        ? new Date(laptop.postedDate).toLocaleDateString("en-KE")
        : "Not specified",
    ],
  ];

  const phoneDigits = (laptop.sellerPhone || "").replace(/\D/g, "");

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

        {error && (
          <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            {error}
          </p>
        )}

        <div className="mt-5 grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <img
              src={laptop.image || "/laptops/4.jpg"}
              alt={laptop.title}
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              {laptop.condition}
            </span>

            {laptop.sold && (
              <span className="ml-2 inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                SOLD
              </span>
            )}

            <h1 className="mt-3 text-3xl font-bold text-zinc-900">
              {laptop.title}
            </h1>

            <p className="mt-3 text-2xl font-bold text-emerald-700">
              {formatPrice(laptop.price)}
            </p>

            <p className="mt-3 text-sm text-zinc-500">
              Seller: {laptop.sellerName}
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Location: {laptop.location}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {phoneDigits && !laptop.sold && (
                <>
                  <a
                    href={`https://wa.me/${phoneDigits}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-green-600 py-3 text-center font-semibold text-white transition hover:bg-green-700"
                  >
                    WhatsApp seller
                  </a>

                  <a
                    href={`tel:${laptop.sellerPhone}`}
                    className="rounded-xl bg-emerald-600 py-3 text-center font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Call seller
                  </a>
                </>
              )}

              <div className="col-span-2">
                <ShareButton
                  title={laptop.title}
                  price={laptop.price}
                />
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm leading-6 text-amber-900">
                Safety tip: Meet in a public place on campus, inspect the
                laptop before paying, and never send money in advance.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">
            Laptop specifications
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {specs.map(([label, value]) => (
              <div
                key={label}
                className="border-b border-zinc-100 pb-3"
              >
                <p className="text-xs text-zinc-500">{label}</p>

                <p className="mt-1 font-medium text-zinc-900">
                  {value || "Not specified"}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-zinc-900">Description</h2>

          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-zinc-600">
            {laptop.description || "No description provided."}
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

export default function LaptopDetail() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-zinc-50 px-4 py-20 text-center">
          Loading laptop advert...
        </main>
      }
    >
      <LaptopDetailContent />
    </Suspense>
  );
}
