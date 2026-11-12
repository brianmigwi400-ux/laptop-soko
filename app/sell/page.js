
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const conditionsList = [
  "New",
  "Used - Excellent",
  "Used - Good",
  "Used - Fair",
];

const locations = [
  "DeKUT Main Campus",
  "DeKUT Hostels",
  "Kimathi Student Centre",
  "Nyeri Town",
];

const inputClass =
  "w-full rounded-xl border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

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

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];

    setError("");

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WebP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function removeImage() {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(null);
    setImagePreview("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");

    let uploadedImagePath = null;

    try {
      const supabase = createClient();
      let imageUrl = null;

      // Upload image into the ads folder.
      // This matches the existing Supabase Storage policy.
      if (imageFile) {
        const extension =
          imageFile.type === "image/jpeg"
            ? "jpg"
            : imageFile.type === "image/png"
              ? "png"
              : "webp";

        const filePath = `ads/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("laptop-images")
          .upload(filePath, imageFile, {
            contentType: imageFile.type,
            upsert: false,
          });

        if (uploadError) {
          throw new Error(`Photo upload failed: ${uploadError.message}`);
        }

        uploadedImagePath = filePath;

        const { data: publicUrlData } = supabase.storage
          .from("laptop-images")
          .getPublicUrl(filePath);

        imageUrl = publicUrlData.publicUrl;
      }

      // Save laptop advert as pending approval.
      const { error: insertError } = await supabase
        .from("laptops")
        .insert({
          title: form.title.trim(),
          price: Number(form.price),
          condition: form.condition,
          ram: form.ram,
          storage: form.storage,
          processor: form.processor.trim() || null,
          screen_size: form.screenSize,
          battery_health:
            form.batteryHealth === ""
              ? null
              : Number(form.batteryHealth),
          image_url: imageUrl,
          description: form.description.trim() || null,
          seller_name: form.sellerName.trim(),
          seller_phone: form.sellerPhone.trim(),
          location: form.location,
          status: "pending",
          sold: false,
        });

      if (insertError) {
        if (uploadedImagePath) {
          const { error: cleanupError } = await supabase.storage
            .from("laptop-images")
            .remove([uploadedImagePath]);

          if (cleanupError) {
            console.error("Image cleanup failed:", cleanupError);
          }
        }

        throw new Error(`Advert saving failed: ${insertError.message}`);
      }

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Laptop submission error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-20">
        <div className="max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow">
          <p className="text-5xl">🎉</p>

          <h1 className="mt-4 text-xl font-bold text-zinc-900">
            Advert submitted successfully!
          </h1>

          <p className="mt-3 text-sm leading-6 text-zinc-500">
            Your laptop advert and photo have been received.
            Your advert is awaiting administrator approval.
            Once approved, it will appear on the LaptopSoko homepage.
          </p>

          <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            <strong>Current status: Pending approval</strong>
          </div>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Return to homepage
          </Link>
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
              maxLength={100}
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
                step="1"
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
                {conditionsList.map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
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
                {["4GB", "8GB", "12GB", "16GB", "32GB"].map((ram) => (
                  <option key={ram} value={ram}>
                    {ram}
                  </option>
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
                {[
                  "128GB SSD",
                  "256GB SSD",
                  "512GB SSD",
                  "1TB HDD",
                  "1TB SSD",
                ].map((storage) => (
                  <option key={storage} value={storage}>
                    {storage}
                  </option>
                ))}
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
              Laptop photo
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className={inputClass}
            />

            <p className="mt-1 text-xs text-zinc-500">
              JPG, PNG or WebP. Maximum size: 5 MB.
            </p>

            {imagePreview && (
              <div className="mt-3">
                <img
                  src={imagePreview}
                  alt="Laptop preview"
                  className="h-56 w-full rounded-xl border border-zinc-200 object-contain"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="mt-2 text-sm font-medium text-red-600 hover:underline"
                >
                  Remove photo
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Description
            </label>

            <textarea
              rows={4}
              maxLength={2000}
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
                maxLength={100}
                value={form.sellerName}
                onChange={(e) => update("sellerName", e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                WhatsApp number *
              </label>

              <input
                required
                type="tel"
                maxLength={20}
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
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <strong>Submission failed:</strong> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-emerald-600 py-3.5 font-semibold text-white shadow transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Uploading and submitting..." : "Post my ad"}
          </button>

          <p className="text-center text-xs text-zinc-500">
            Your advert will be reviewed before appearing publicly.
          </p>
        </form>
      </div>
    </main>
  );
}
