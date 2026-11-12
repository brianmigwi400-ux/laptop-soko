"use client";

import { useState } from "react";

const conditionsList = ["New", "Used - Excellent", "Used - Good", "Used - Fair"];

export default function SellPage() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    condition: "Used - Good",
    ram: "8GB",
    storage: "256GB SSD",
    processor: "",
    screenSize: '14"',
    batteryHealth: "",
    description: "",
    sellerName: "",
    sellerPhone: "254",
    location: "DeKUT Main Campus",
  });

  const [submitted, setSubmitted] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // v1: just show a success message. Database comes next!
    console.log("Listing to save:", form);
    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-xl border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

  if (submitted) {
    return (
      <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-20">
        <div className="max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow">
          <p className="text-5xl">🎉</p>
          <h1 className="mt-4 text-xl font-bold text-zinc-900">
            Ad submitted (demo)!
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            In the next step we&apos;ll connect a real database so your ad
            appears on the homepage for everyone.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-zinc-50 py-10">
      <div className="mx-auto max-w-2xl px-4">
        <h1 className="text-2xl font-bold text-zinc-900">
          Sell your laptop 💻
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Fill in the details below. Be honest — buyers trust accurate ads.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Laptop title *
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. HP EliteBook 840 G5"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Price (KSh) *
              </label>
              <input
                required
                type="number"
                min="1000"
                value={form.price}
                onChange={(e) => update("price", e.target.value)}
                placeholder="25000"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Condition *
              </label>
              <select
                value={form.condition}
                onChange={(e) => update("condition", e.target.value)}
                className={inputClass}
              >
                {conditionsList.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                RAM
              </label>
              <select
                value={form.ram}
                onChange={(e) => update("ram", e.target.value)}
                className={inputClass}
              >
                {["4GB", "8GB", "12GB", "16GB", "32GB"].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Storage
              </label>
              <select
                value={form.storage}
                onChange={(e) => update("storage", e.target.value)}
                className={inputClass}
              >
                {["128GB SSD", "256GB SSD", "512GB SSD", "1TB HDD", "1TB SSD"].map(
                  (s) => (
                    <option key={s}>{s}</option>
                  )
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Processor
              </label>
              <input
                value={form.processor}
                onChange={(e) => update("processor", e.target.value)}
                placeholder="e.g. Intel Core i5 8th Gen"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Battery health (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={form.batteryHealth}
                onChange={(e) => update("batteryHealth", e.target.value)}
                placeholder="80"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Description
            </label>
            <textarea
              rows="4"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Any scratches? Charger included? Why are you selling?"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Your name *
              </label>
              <input
                required
                value={form.sellerName}
                onChange={(e) => update("sellerName", e.target.value)}
                placeholder="e.g. Migwi"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                WhatsApp number *
              </label>
              <input
                required
                value={form.sellerPhone}
                onChange={(e) => update("sellerPhone", e.target.value)}
                placeholder="2547XXXXXXXX"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Meetup location
            </label>
            <select
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className={inputClass}
            >
              {[
                "DeKUT Main Campus",
                "DeKUT Hostels",
                "Kimathi Student Centre",
                "Nyeri Town",
              ].map((loc) => (
                <option key={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 py-3.5 font-semibold text-white shadow transition hover:bg-emerald-700"
          >
            Post my ad
          </button>
        </form>
      </div>
    </main>
  );
}