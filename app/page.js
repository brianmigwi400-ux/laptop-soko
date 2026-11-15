
"use client";

import { useEffect, useState } from "react";
import LaptopCard from "@/components/LaptopCard";
import { laptops as sampleLaptops } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";

const conditions = [
  "All",
  "New",
  "Used - Excellent",
  "Used - Good",
  "Used - Fair",
];

const sortOptions = [
  { value: "newest", label: "🆕 Newest first" },
  { value: "price-asc", label: "💰 Cheapest first" },
  { value: "price-desc", label: "💎 Most expensive first" },
];

export default function Home() {
  const [allLaptops, setAllLaptops] = useState(sampleLaptops);
  const [search, setSearch] = useState("");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchApprovedLaptops() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("laptops")
          .select("*")
          .eq("status", "approved")
          .order("created_at", { ascending: false });

        if (error) throw error;

        const approvedLaptops = (data || []).map((row) => ({
          id: row.id,
          title: row.title,
          price: Number(row.price),
          condition: row.condition,
          ram: row.ram || "Not specified",
          storage: row.storage || "Not specified",
          processor: row.processor || "Not specified",
          screenSize: row.screen_size || "Not specified",
          batteryHealth:
            row.battery_health != null
              ? `${row.battery_health}%`
              : "Not specified",
          image: row.image_url || "/laptops/4.jpg",
          description: row.description || "No description provided.",
          sellerName: row.seller_name || "Seller",
          sellerPhone: row.seller_phone || "",
          location: row.location || "DeKUT",
          postedDate: row.created_at || row.posted_date,
          sold: row.sold === true,
        }));

        if (active) {
          setAllLaptops([...approvedLaptops, ...sampleLaptops]);
          setFetchError("");
        }
      } catch (error) {
        console.error("Could not load approved laptops:", error);

        if (active) {
          setFetchError(
            "We couldn't refresh approved adverts from the database. Showing available sample listings."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchApprovedLaptops();

    return () => {
      active = false;
    };
  }, []);

  let filtered = allLaptops.filter((laptop) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      laptop.title.toLowerCase().includes(searchText) ||
      (laptop.processor || "").toLowerCase().includes(searchText);

    const matchesCondition =
      condition === "All" || laptop.condition === condition;

    return matchesSearch && matchesCondition && !laptop.sold;
  });

  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else {
    filtered.sort(
      (a, b) =>
        new Date(b.postedDate || 0) - new Date(a.postedDate || 0)
    );
  }

  const inputClass =
    "rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

  return (
    <main className="flex-1 bg-zinc-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-700 to-teal-900 px-4 py-14 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-3xl font-bold sm:text-5xl">
            Buy &amp; Sell Laptops at DeKUT
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-emerald-100">
            Trusted laptop marketplace for Dedan Kimathi University students.
            Meet on campus, inspect, pay safely.
          </p>

          <p className="mt-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-white/30">
            ✅ No sign-up needed — post an ad in 60 seconds
          </p>

          {/* Search bar */}
          <div className="mx-auto mt-8 max-w-xl">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search e.g. ThinkPad, Core i5, MacBook..."
              className="w-full rounded-full border-0 px-5 py-3.5 text-zinc-900 shadow-lg outline-none ring-2 ring-transparent focus:ring-emerald-300"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-wrap gap-2">
          {conditions.map((c) => (
            <button
              key={c}
              onClick={() => setCondition(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                condition === c
                  ? "bg-emerald-600 text-white shadow"
                  : "bg-white text-zinc-600 ring-1 ring-zinc-200 hover:ring-emerald-400"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Sort control */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-zinc-600">
            Sort by:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className={inputClass}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900">
            {filtered.length} laptop{filtered.length !== 1 ? "s" : ""} available
          </h2>
        </div>

        {loading && (
          <p className="mt-3 text-sm text-zinc-500">
            Loading approved adverts...
          </p>
        )}

        {fetchError && (
          <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            {fetchError}
          </p>
        )}

        {/* Grid of laptops */}
        <div className="mt-4 grid grid-cols-1 gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((laptop, i) => (
            <LaptopCard
              key={laptop.id}
              laptop={laptop}
              index={i}
            />
          ))}
        </div>

        {filtered.length === 0 && !loading && (
          <div className="py-16 text-center text-zinc-500">
            <p className="text-4xl">🔍</p>
            <p className="mt-3 font-medium">
              No laptops match your search.
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-6 text-center text-sm text-zinc-500">
        <p>LaptopSoko — by students, for students. DeKUT, Nyeri. © 2026</p>
        <p className="mt-1 text-xs text-zinc-400">
          Built with 💚 by{" "}
          <span className="font-semibold text-emerald-700">Migwi</span>, IT
          Student @ Dedan Kimathi University of Technology
        </p>
      </footer>
    </main>
  );
}
