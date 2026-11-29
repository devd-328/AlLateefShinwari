"use client";
import { Camera, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useState, useTransition } from "react";
import {
  addCategory,
  deleteDish,
  saveDish,
  setAvailable,
  type DishInput,
} from "@/app/(admin)/admin/actions";
import { formatPkr } from "@/lib/menu-types";
import { createClient } from "@/lib/supabase/client";
import { card, dangerBtn, field, goldBtn, plainBtn, primaryBtn } from "./ui";

type Dish = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  is_available: boolean;
  variants: { id: string; label: string; price_pkr: number }[];
};
export type AdminCategory = { id: string; name: string; items: Dish[] };

export function MenuEditor({ categories }: { categories: AdminCategory[] }) {
  const [editing, setEditing] = useState<string | null>(null); // dish id, or "new"
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const total = categories.reduce((n, c) => n + c.items.length, 0);
  const out = categories.reduce((n, c) => n + c.items.filter((i) => !i.is_available).length, 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-2xl font-bold text-gold">Menu</h1>
        <button type="button" onClick={() => setEditing("new")} className={goldBtn}>
          <Plus aria-hidden className="size-5" /> Add new dish
        </button>
      </div>
      <p className="text-muted-foreground">
        {total} dishes, {out} out of stock. Changes show on the website straight away. When a dish
        is <strong className="text-cream">Out of stock</strong>, customers still see it but cannot
        order it.
      </p>

      {editing === "new" && <DishForm categories={categories} onDone={() => setEditing(null)} />}

      <label className="relative">
        <span className="sr-only">Find a dish</span>
        <Search
          aria-hidden
          className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a dish by name"
          className={`${field} pl-10`}
        />
      </label>

      {categories.map((c) => {
        const items = q ? c.items.filter((i) => i.name.toLowerCase().includes(q)) : c.items;
        if (q && items.length === 0) return null;
        return (
          <section key={c.id} className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">
              {c.name}{" "}
              <span className="text-base font-normal text-muted-foreground">
                ({c.items.length})
              </span>
            </h2>
            {items.length === 0 && <p className="text-muted-foreground">No dishes yet.</p>}
            <ul className="flex flex-col gap-2">
              {items.map((d) =>
                editing === d.id ? (
                  <li key={d.id}>
                    <DishForm
                      dish={d}
                      categoryId={c.id}
                      categories={categories}
                      onDone={() => setEditing(null)}
                    />
                  </li>
                ) : (
                  <DishRow key={d.id} dish={d} onEdit={() => setEditing(d.id)} />
                ),
              )}
            </ul>
          </section>
        );
      })}

      <AddCategory />
    </div>
  );
}

function DishRow({ dish: d, onEdit }: { dish: Dish; onEdit: () => void }) {
  const [pending, start] = useTransition();
  return (
    <li
      className={`${card} flex flex-wrap items-center gap-3 p-3 md:p-3 ${d.is_available ? "" : "bg-surface-raised"}`}
      aria-busy={pending}
    >
      <Thumb src={d.image_url} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{d.name}</p>
        <p className="text-sm text-muted-foreground">
          {d.variants
            .map((v) => `${v.label ? `${v.label} ` : ""}${formatPkr(v.price_pkr)}`)
            .join(" · ")}
        </p>
      </div>
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        <button
          type="button"
          role="switch"
          aria-checked={d.is_available}
          aria-label={`${d.name} available`}
          disabled={pending}
          onClick={() => start(() => setAvailable(d.id, !d.is_available))}
          className={`inline-flex min-h-12 min-w-36 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold ${d.is_available ? "bg-success text-on-red" : "bg-danger text-on-red"}`}
        >
          <span
            aria-hidden
            className={`size-4 rounded-full bg-surface ${d.is_available ? "" : "opacity-60"}`}
          />
          {d.is_available ? "Available" : "Out of stock"}
        </button>
        <button type="button" onClick={onEdit} className={plainBtn} aria-label={`Edit ${d.name}`}>
          <Pencil aria-hidden className="size-4" /> Edit
        </button>
        <button
          type="button"
          disabled={pending}
          aria-label={`Delete ${d.name}`}
          onClick={() =>
            confirm(
              `Delete "${d.name}" from the menu for good?\nTip: use Out of stock if it is only for today.`,
            ) &&
            start(async () => {
              const err = await deleteDish(d.id);
              if (err) alert(err);
            })
          }
          className={dangerBtn}
        >
          <Trash2 aria-hidden className="size-4" />
        </button>
      </div>
    </li>
  );
}

function Thumb({ src, size = 64 }: { src: string | null; size?: number }) {
  return src ? (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-md object-cover"
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className="flex shrink-0 items-center justify-center rounded-md bg-surface-raised text-muted-foreground"
      style={{ width: size, height: size }}
    >
      <Camera aria-hidden className="size-5" />
    </span>
  );
}

/** Phone photos are 3 to 10 MB; shrink to 1200 px WebP (about 150 KB) before uploading. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/webp", 0.85),
  );
}

type Size = { label: string; price: string };

function DishForm({
  dish,
  categoryId,
  categories,
  onDone,
}: {
  dish?: Dish;
  categoryId?: string;
  categories: AdminCategory[];
  onDone: () => void;
}) {
  const [sizes, setSizes] = useState<Size[]>(
    dish?.variants.map((v) => ({ label: v.label, price: String(v.price_pkr) })) ?? [
      { label: "", price: "" },
    ],
  );
  const [photo, setPhoto] = useState(dish?.image_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  async function choosePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const supabase = createClient();
      // shortcut: replaced or abandoned photos stay in storage; clean up by hand if space runs low.
      const path = `menu/${crypto.randomUUID()}.webp`;
      const { error } = await supabase.storage
        .from("images")
        .upload(path, await shrink(file), { contentType: "image/webp" });
      if (error) throw error;
      setPhoto(supabase.storage.from("images").getPublicUrl(path).data.publicUrl);
    } catch {
      setError("The photo could not be uploaded. Try another photo.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input: DishInput = {
      id: dish?.id,
      category_id: String(f.get("category")),
      name: String(f.get("name")),
      description: String(f.get("description")),
      image_url: photo,
      variants: sizes
        .filter((s) => s.price.trim() !== "")
        .map((s) => ({ label: s.label, price_pkr: Number(s.price) })),
    };
    start(async () => {
      const err = await saveDish(input);
      if (err) setError(err);
      else onDone();
    });
  }

  const setSize = (i: number, patch: Partial<Size>) =>
    setSizes(sizes.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  return (
    <form onSubmit={submit} className={`${card} flex flex-col gap-4 border-2 border-gold`}>
      <h3 className="text-xl font-bold text-gold">{dish ? `Edit ${dish.name}` : "Add new dish"}</h3>
      <label className="flex flex-col gap-1 font-semibold">
        Dish name
        <input name="name" required maxLength={80} defaultValue={dish?.name} className={field} />
      </label>
      <label className="flex flex-col gap-1 font-semibold">
        Category
        <select name="category" required defaultValue={categoryId ?? ""} className={field}>
          <option value="" disabled>
            Choose a category
          </option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 font-semibold">Price in rupees</legend>
        <p className="text-sm text-muted-foreground">
          One price? Leave the size empty. Half and Full? Add a second price.
        </p>
        {sizes.map((s, i) => (
          <div key={i} className="grid grid-cols-[minmax(0,1fr)_6.5rem_auto] gap-2">
            <input
              aria-label={`Size ${i + 1}`}
              placeholder="Size (e.g. Half)"
              value={s.label}
              maxLength={30}
              onChange={(e) => setSize(i, { label: e.target.value })}
              className={field}
            />
            <input
              aria-label={`Price ${i + 1}`}
              placeholder="Price"
              inputMode="numeric"
              pattern="[0-9]*"
              required={i === 0}
              value={s.price}
              onChange={(e) => setSize(i, { price: e.target.value.replace(/\D/g, "") })}
              className={field}
            />
            {sizes.length > 1 && (
              <button
                type="button"
                aria-label={`Remove price ${i + 1}`}
                onClick={() => setSizes(sizes.filter((_, j) => j !== i))}
                className={plainBtn}
              >
                <X aria-hidden className="size-4" />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => setSizes([...sizes, { label: "", price: "" }])}
          className={`${plainBtn} self-start`}
        >
          <Plus aria-hidden className="size-4" /> Add another price
        </button>
      </fieldset>

      <div className="flex flex-col gap-2">
        <span className="font-semibold">Photo</span>
        <div className="flex flex-wrap items-center gap-3">
          <Thumb src={photo || null} size={96} />
          <label className={`${plainBtn} cursor-pointer`}>
            <Camera aria-hidden className="size-4" />
            {uploading ? "Uploading…" : photo ? "Change photo" : "Add photo"}
            <input
              type="file"
              accept="image/*"
              onChange={choosePhoto}
              disabled={uploading}
              className="sr-only"
            />
          </label>
          {photo && (
            <button type="button" onClick={() => setPhoto("")} className={plainBtn}>
              Remove photo
            </button>
          )}
        </div>
      </div>

      <label className="flex flex-col gap-1 font-semibold">
        Short description (optional)
        <textarea
          name="description"
          rows={2}
          maxLength={500}
          defaultValue={dish?.description ?? ""}
          className={field}
        />
      </label>

      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={pending || uploading} className={primaryBtn}>
          {pending ? "Saving…" : "Save dish"}
        </button>
        <button type="button" onClick={onDone} className={plainBtn}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function AddCategory() {
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      className={`${card} flex flex-col gap-2`}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const name = String(new FormData(form).get("name"));
        start(async () => {
          const err = await addCategory(name);
          setError(err ?? "");
          if (!err) form.reset();
        });
      }}
    >
      <label className="flex flex-col gap-1 font-semibold">
        New category
        <div className="flex gap-2">
          <input
            name="name"
            required
            maxLength={60}
            placeholder="e.g. Deals"
            className={`${field} flex-1`}
          />
          <button type="submit" disabled={pending} className={goldBtn}>
            Add
          </button>
        </div>
      </label>
      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
