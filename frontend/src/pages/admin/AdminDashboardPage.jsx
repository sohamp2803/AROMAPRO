import { useState, useRef } from "react";
import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Check,
  Megaphone,
  Package,
  Pencil,
  Plus,
  Save,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import { useSiteData } from "../../context/siteDataContext.js";
import {
  createProduct,
  deleteProduct,
  saveSiteContent,
  updateProduct,
} from "../../services/adminService.js";

/* ----------------------------- shared helpers ----------------------------- */

const inputClass =
  "w-full border border-neutral-300 bg-white px-3 py-2.5 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black";

const labelClass =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-black";

const smallBtn =
  "inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-black transition hover:border-black disabled:cursor-not-allowed disabled:opacity-40";

const dangerBtn =
  "inline-flex items-center gap-1.5 border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-rose-700 transition hover:border-rose-600";

function Notice({ message, type = "success" }) {
  if (!message) return null;
  return (
    <div
      className={`mb-5 flex items-center gap-2 border px-4 py-3 text-xs font-semibold ${
        type === "error"
          ? "border-rose-400 bg-rose-50 text-rose-700"
          : "border-emerald-400 bg-emerald-50 text-emerald-800"
      }`}
      role="status"
    >
      {type === "success" ? <Check size={14} /> : <X size={14} />}
      {message}
    </div>
  );
}

function SectionCard({ title, description, children, action }) {
  return (
    <section className="mb-8 border border-neutral-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-neutral-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-black">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-xs text-neutral-500">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

/* -------------------------------- Products -------------------------------- */

function emptyProduct() {
  return {
    name: "",
    slug: "",
    category: "Diffusers",
    categorySlug: "diffusers",
    price: "",
    compareAt: "",
    pricePrefix: "",
    image: "",
    description: "",
    sizes: "Standard",
    variants: "",
    rating: 4.9,
  };
}

function ProductForm({ initial, onCancel, onSaved }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: initial });

  const [serverError, setServerError] = useState("");

  async function onSubmit(values) {
    setServerError("");
    const payload = {
      ...values,
      price: Number(values.price) || 0,
      compareAt: Number(values.compareAt) || 0,
      rating: Number(values.rating) || 4.9,
    };
    try {
      if (initial.id) {
        await updateProduct(initial.id, payload);
      } else {
        await createProduct(payload);
      }
      await onSaved();
    } catch (error) {
      setServerError(error.message);
    }
  }

  return (
    <form
      className="mb-6 border border-black bg-neutral-50 p-5"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-base font-bold uppercase tracking-[-0.02em] text-black">
          {initial.id ? "Edit Product" : "Add New Product"}
        </h3>
        <button
          className="text-neutral-500 hover:text-black"
          onClick={onCancel}
          type="button"
        >
          <X size={18} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className={labelClass}>Product Name *</label>
          <input
            className={inputClass}
            placeholder="e.g. X100Pro"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Slug (URL)</label>
          <input
            className={inputClass}
            placeholder="auto from name if empty"
            {...register("slug")}
          />
        </div>

        <div>
          <label className={labelClass}>Category Name *</label>
          <input
            className={inputClass}
            placeholder="e.g. Diffusers"
            {...register("category", { required: "Category is required" })}
          />
          {errors.category && (
            <p className="mt-1 text-xs text-rose-600">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>Category Slug *</label>
          <input
            className={inputClass}
            placeholder="diffusers / fragrance-oils / commercial-scenting"
            {...register("categorySlug", {
              required: "Category slug is required",
            })}
          />
          {errors.categorySlug && (
            <p className="mt-1 text-xs text-rose-600">
              {errors.categorySlug.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>Price (AUD) *</label>
          <input
            className={inputClass}
            min="0"
            step="0.01"
            type="number"
            {...register("price", {
              required: "Price is required",
              min: { value: 0, message: "Must be 0+" },
            })}
          />
          {errors.price && (
            <p className="mt-1 text-xs text-rose-600">{errors.price.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Compare-at Price</label>
          <input
            className={inputClass}
            min="0"
            step="0.01"
            type="number"
            {...register("compareAt")}
          />
        </div>

        <div>
          <label className={labelClass}>Price Prefix</label>
          <input
            className={inputClass}
            placeholder="From (optional)"
            {...register("pricePrefix")}
          />
        </div>

        <div>
          <label className={labelClass}>Rating</label>
          <input
            className={inputClass}
            max="5"
            min="0"
            step="0.1"
            type="number"
            {...register("rating")}
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <label className={labelClass}>Image URL</label>
          <input
            className={inputClass}
            placeholder="https://... or /local-image.jpg"
            {...register("image")}
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <label className={labelClass}>Description</label>
          <textarea
            className={`${inputClass} min-h-20`}
            placeholder="Short product description"
            {...register("description")}
          />
        </div>

        <div>
          <label className={labelClass}>Variants (comma separated)</label>
          <input
            className={inputClass}
            placeholder="Black, Silver"
            {...register("variants")}
          />
        </div>

        <div>
          <label className={labelClass}>Sizes (comma separated)</label>
          <input
            className={inputClass}
            placeholder="Standard"
            {...register("sizes")}
          />
        </div>
      </div>

      {serverError && (
        <p className="mt-4 border border-rose-400 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {serverError}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button
          className="inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          <Save size={14} />
          {isSubmitting
            ? "Saving..."
            : initial.id
              ? "Update Product"
              : "Create Product"}
        </button>
        <button className={smallBtn} onClick={onCancel} type="button">
          Cancel
        </button>
      </div>
    </form>
  );
}

function ProductsPanel() {
  const { products, refreshProducts } = useSiteData();
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    `${p.name} ${p.category}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  function showNotice(message, type = "success") {
    setNotice({ message, type });
    window.setTimeout(() => setNotice({ message: "", type: "success" }), 3000);
  }

  async function handleSaved() {
    await refreshProducts();
    setEditing(null);
    showNotice("Product saved successfully.");
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`))
      return;
    try {
      await deleteProduct(product.id);
      await refreshProducts();
      showNotice("Product deleted.");
    } catch (error) {
      showNotice(error.message, "error");
    }
  }

  return (
    <div>
      <Notice message={notice.message} type={notice.type} />

      {editing ? (
        <ProductForm
          initial={editing}
          key={editing.id || "new"}
          onCancel={() => setEditing(null)}
          onSaved={handleSaved}
        />
      ) : (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            className={`${inputClass} max-w-xs`}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            value={search}
          />
          <button
            className="inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800"
            onClick={() => setEditing(emptyProduct())}
            type="button"
          >
            <Plus size={14} />
            Add Product
          </button>
        </div>
      )}

      <div className="overflow-x-auto border border-neutral-200 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-[11px] uppercase tracking-[0.1em] text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-bold">Product</th>
              <th className="px-4 py-3 font-bold">Category</th>
              <th className="px-4 py-3 font-bold">Price</th>
              <th className="px-4 py-3 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filtered.map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                      {product.image && (
                        <img
                          alt={product.name}
                          className="h-full w-full object-cover"
                          src={product.image}
                        />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-black">{product.name}</p>
                      <p className="text-xs text-neutral-500">
                        /{product.slug}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-neutral-700">
                  {product.category}
                </td>
                <td className="px-4 py-3 font-semibold text-black">
                  ${product.price}
                  {product.compareAt > product.price && (
                    <span className="ml-2 text-xs font-normal text-neutral-400 line-through">
                      ${product.compareAt}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      className={smallBtn}
                      onClick={() => setEditing(product)}
                      type="button"
                    >
                      <Pencil size={13} />
                      Edit
                    </button>
                    <button
                      className={dangerBtn}
                      onClick={() => handleDelete(product)}
                      type="button"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td
                  className="px-4 py-10 text-center text-sm text-neutral-500"
                  colSpan={4}
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------------------- Announcement bar ---------------------------- */

function AnnouncementPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const { control, register, handleSubmit } = useForm({
    defaultValues: {
      items: (content?.announcementBar || []).map((text) => ({ text })),
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const next = {
        ...content,
        announcementBar: values.items.map((i) => i.text.trim()).filter(Boolean),
      };
      await saveSiteContent(next);
      await refreshContent();
      setNotice({ message: "Announcement bar updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Notice message={notice.message} type={notice.type} />
      <div className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <div className="flex gap-2" key={field.id}>
            <input
              className={inputClass}
              placeholder="Announcement text"
              {...register(`items.${index}.text`)}
            />
            <button
              aria-label="Remove announcement"
              className={dangerBtn}
              onClick={() => remove(index)}
              type="button"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
        {!fields.length && (
          <p className="text-sm text-neutral-500">
            No announcements. The bar will be hidden.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          className={smallBtn}
          onClick={() => append({ text: "" })}
          type="button"
        >
          <Plus size={13} />
          Add Announcement
        </button>
        <button
          className="inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function HeroPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const hero = content?.hero || {};
  const { control, register, handleSubmit } = useForm({
    defaultValues: {
      title: hero.title || "",
      titleLine2: hero.titleLine2 || "",
      subtitle: hero.subtitle || "",
      primaryLabel: hero.primaryCta?.label || "Shop Diffusers",
      primaryTo: hero.primaryCta?.to || "/diffusers",
      secondaryLabel: hero.secondaryCta?.label || "Explore Fragrances",
      secondaryTo: hero.secondaryCta?.to || "/fragrance-oils",
      slides: (hero.slides || []).map((s) => ({ src: s.src, alt: s.alt })),
    },
  });
  const {
    fields: slideFields,
    append,
    remove,
  } = useFieldArray({ control, name: "slides" });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const next = {
        ...content,
        hero: {
          ...hero,
          title: values.title,
          titleLine2: values.titleLine2,
          subtitle: values.subtitle,
          primaryCta: { label: values.primaryLabel, to: values.primaryTo },
          secondaryCta: {
            label: values.secondaryLabel,
            to: values.secondaryTo,
          },
          slides: values.slides
            .map((s) => ({
              src: (s.src || "").trim(),
              alt: (s.alt || "").trim(),
            }))
            .filter((s) => s.src),
        },
      };
      await saveSiteContent(next);
      await refreshContent();
      setNotice({ message: "Hero banner updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Notice message={notice.message} type={notice.type} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Heading Line 1</label>
          <input className={inputClass} {...register("title")} />
        </div>
        <div>
          <label className={labelClass}>Heading Line 2</label>
          <input className={inputClass} {...register("titleLine2")} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Subtitle</label>
          <textarea
            className={`${inputClass} min-h-20`}
            {...register("subtitle")}
          />
        </div>
        <div>
          <label className={labelClass}>Primary Button Label</label>
          <input className={inputClass} {...register("primaryLabel")} />
        </div>
        <div>
          <label className={labelClass}>Primary Button Link</label>
          <input className={inputClass} {...register("primaryTo")} />
        </div>
        <div>
          <label className={labelClass}>Secondary Button Label</label>
          <input className={inputClass} {...register("secondaryLabel")} />
        </div>
        <div>
          <label className={labelClass}>Secondary Button Link</label>
          <input className={inputClass} {...register("secondaryTo")} />
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <p className={labelClass}>Hero Slides</p>
          <button
            className={smallBtn}
            onClick={() => append({ src: "", alt: "" })}
            type="button"
          >
            <Plus size={13} />
            Add Slide
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {slideFields.map((field, index) => (
            <div
              className="grid gap-2 border border-neutral-200 p-3 sm:grid-cols-[100px_1fr_1fr_auto]"
              key={field.id}
            >
              <div className="h-16 w-full overflow-hidden rounded border border-neutral-200 bg-neutral-100 sm:h-16">
                <img
                  alt=""
                  className="h-full w-full object-cover"
                  src={hero.slides?.[index]?.src || undefined}
                />
              </div>
              <input
                className={inputClass}
                placeholder="Image URL"
                {...register(`slides.${index}.src`)}
              />
              <input
                className={inputClass}
                placeholder="Alt text"
                {...register(`slides.${index}.alt`)}
              />
              <button
                className={dangerBtn}
                onClick={() => remove(index)}
                type="button"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        className="mt-5 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
        disabled={saving}
        type="submit"
      >
        <Save size={14} />
        {saving ? "Saving..." : "Save Hero"}
      </button>
    </form>
  );
}

/* ------------------------------ Link list panel --------------------------- */

function LinkListPanel({ field, title, description, minItems = 0 }) {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const { control, register, handleSubmit } = useForm({
    defaultValues: { items: content?.[field] || [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  async function onSubmit(values) {
    const items = values.items
      .map((i) => ({ label: (i.label || "").trim(), to: (i.to || "").trim() }))
      .filter((i) => i.label && i.to);
    if (items.length < minItems) {
      setNotice({
        message: `Please keep at least ${minItems} item(s).`,
        type: "error",
      });
      return;
    }
    setSaving(true);
    try {
      await saveSiteContent({ ...content, [field]: items });
      await refreshContent();
      setNotice({ message: `${title} updated.`, type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      description={description}
      title={title}
      action={
        <button
          className={smallBtn}
          onClick={() => append({ label: "", to: "" })}
          type="button"
        >
          <Plus size={13} />
          Add Item
        </button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Notice message={notice.message} type={notice.type} />
        <div className="flex flex-col gap-3">
          {fields.map((item, index) => (
            <div
              className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
              key={item.id}
            >
              <input
                className={inputClass}
                placeholder="Label"
                {...register(`items.${index}.label`)}
              />
              <input
                className={inputClass}
                placeholder="/link"
                {...register(`items.${index}.to`)}
              />
              <button
                className={dangerBtn}
                onClick={() => remove(index)}
                type="button"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {!fields.length && (
            <p className="text-sm text-neutral-500">No items yet.</p>
          )}
        </div>
        <button
          className="mt-4 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </SectionCard>
  );
}

/* ------------------------------ Category cards ---------------------------- */

function CategoryCardsPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const { control, register, handleSubmit } = useForm({
    defaultValues: { items: content?.categoryCards || [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const items = values.items
        .map((i) => ({
          title: (i.title || "").trim(),
          tag: (i.tag || "").trim(),
          to: (i.to || "").trim() || "/shop",
          image: (i.image || "").trim(),
          alt: (i.alt || i.title || "").trim(),
        }))
        .filter((i) => i.title);
      await saveSiteContent({ ...content, categoryCards: items });
      await refreshContent();
      setNotice({ message: "Category cards updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      description="The 'Explore The Lineup' tiles on the homepage."
      title="Homepage Category Cards"
      action={
        <button
          className={smallBtn}
          onClick={() =>
            append({ title: "", tag: "", to: "/shop", image: "", alt: "" })
          }
          type="button"
        >
          <Plus size={13} />
          Add Card
        </button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Notice message={notice.message} type={notice.type} />
        <div className="flex flex-col gap-4">
          {fields.map((item, index) => (
            <div className="border border-neutral-200 p-4" key={item.id}>
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                  <img
                    alt=""
                    className="h-full w-full object-cover"
                    src={content?.categoryCards?.[index]?.image || undefined}
                  />
                </div>
                <button
                  className={dangerBtn}
                  onClick={() => remove(index)}
                  type="button"
                >
                  <Trash2 size={13} />
                  Remove
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Title</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.title`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Tag</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.tag`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Link</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.to`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Alt text</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.alt`)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Image URL</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.image`)}
                  />
                </div>
              </div>
            </div>
          ))}
          {!fields.length && (
            <p className="text-sm text-neutral-500">No category cards.</p>
          )}
        </div>
        <button
          className="mt-4 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </SectionCard>
  );
}

/* ------------------------------- Diffuser options ------------------------- */

function DiffuserOptionsPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const { control, register, handleSubmit } = useForm({
    defaultValues: { items: content?.diffuserOptions || [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const items = values.items
        .map((i) => ({
          name: (i.name || "").trim(),
          coverage: (i.coverage || "").trim(),
          use: (i.use || "").trim(),
          price: (i.price || "").trim(),
          slug: (i.slug || "").trim(),
          image: (i.image || "").trim(),
        }))
        .filter((i) => i.name);
      await saveSiteContent({ ...content, diffuserOptions: items });
      await refreshContent();
      setNotice({ message: "Diffuser selector updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      description="The 'Choose Your Cold-Air Diffuser' selector on the homepage."
      title="Homepage Diffuser Selector"
      action={
        <button
          className={smallBtn}
          onClick={() =>
            append({
              name: "",
              coverage: "",
              use: "",
              price: "",
              slug: "",
              image: "",
            })
          }
          type="button"
        >
          <Plus size={13} />
          Add Diffuser
        </button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Notice message={notice.message} type={notice.type} />
        <div className="flex flex-col gap-4">
          {fields.map((item, index) => (
            <div className="border border-neutral-200 p-4" key={item.id}>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-500">
                  Option {index + 1}
                </p>
                <button
                  className={dangerBtn}
                  onClick={() => remove(index)}
                  type="button"
                >
                  <Trash2 size={13} />
                  Remove
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className={labelClass}>Name</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.name`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Use (Room)</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.use`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Coverage</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.coverage`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Price Label</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.price`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Product Slug</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.slug`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Image URL</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.image`)}
                  />
                </div>
              </div>
            </div>
          ))}
          {!fields.length && (
            <p className="text-sm text-neutral-500">No diffuser options.</p>
          )}
        </div>
        <button
          className="mt-4 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </SectionCard>
  );
}

/* -------------------------------- Testimonials ---------------------------- */

function TestimonialsPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const { control, register, handleSubmit } = useForm({
    defaultValues: { items: content?.testimonials || [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const items = values.items
        .map((i) => ({
          quote: (i.quote || "").trim(),
          name: (i.name || "").trim(),
          location: (i.location || "").trim(),
        }))
        .filter((i) => i.quote && i.name);
      await saveSiteContent({ ...content, testimonials: items });
      await refreshContent();
      setNotice({ message: "Testimonials updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      description="Customer reviews shown in 'Stories From Our Community'."
      title="Testimonials"
      action={
        <button
          className={smallBtn}
          onClick={() => append({ quote: "", name: "", location: "" })}
          type="button"
        >
          <Plus size={13} />
          Add Testimonial
        </button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Notice message={notice.message} type={notice.type} />
        <div className="flex flex-col gap-4">
          {fields.map((item, index) => (
            <div className="border border-neutral-200 p-4" key={item.id}>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-500">
                  Testimonial {index + 1}
                </p>
                <button
                  className={dangerBtn}
                  onClick={() => remove(index)}
                  type="button"
                >
                  <Trash2 size={13} />
                  Remove
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Quote</label>
                  <textarea
                    className={`${inputClass} min-h-20`}
                    {...register(`items.${index}.quote`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Name</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.name`)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    {...register(`items.${index}.location`)}
                  />
                </div>
              </div>
            </div>
          ))}
          {!fields.length && (
            <p className="text-sm text-neutral-500">No testimonials.</p>
          )}
        </div>
        <button
          className="mt-4 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </SectionCard>
  );
}

/* ---------------------------------- Footer -------------------------------- */

function FooterPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const footer = content?.footer || {};
  const { control, register, handleSubmit } = useForm({
    defaultValues: {
      brandName: content?.brandName || "AROMAPRO",
      tagline: footer.tagline || "",
      copyright: footer.copyright || "",
      footnote: footer.footnote || "",
      socials: footer.socials || [],
    },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "socials",
  });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const next = {
        ...content,
        brandName: values.brandName,
        footer: {
          ...footer,
          tagline: values.tagline,
          copyright: values.copyright,
          footnote: values.footnote,
          socials: values.socials
            .map((s) => ({
              label: (s.label || "").trim(),
              href: (s.href || "").trim(),
            }))
            .filter((s) => s.label && s.href),
        },
      };
      await saveSiteContent(next);
      await refreshContent();
      setNotice({ message: "Footer updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      description="Brand name, tagline, socials and legal line."
      title="Footer & Brand"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Notice message={notice.message} type={notice.type} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Brand Name</label>
            <input className={inputClass} {...register("brandName")} />
          </div>
          <div>
            <label className={labelClass}>Copyright Line</label>
            <input className={inputClass} {...register("copyright")} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Tagline</label>
            <textarea
              className={`${inputClass} min-h-20`}
              {...register("tagline")}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Footnote</label>
            <input className={inputClass} {...register("footnote")} />
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <p className={labelClass}>Social Links</p>
            <button
              className={smallBtn}
              onClick={() => append({ label: "", href: "" })}
              type="button"
            >
              <Plus size={13} />
              Add Social
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {fields.map((item, index) => (
              <div
                className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                key={item.id}
              >
                <input
                  className={inputClass}
                  placeholder="Label"
                  {...register(`socials.${index}.label`)}
                />
                <input
                  className={inputClass}
                  placeholder="https://..."
                  {...register(`socials.${index}.href`)}
                />
                <button
                  className={dangerBtn}
                  onClick={() => remove(index)}
                  type="button"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          className="mt-5 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Footer"}
        </button>
      </form>
    </SectionCard>
  );
}

/* -------------------------------- Trust items ----------------------------- */

const iconOptions = ["sparkles", "truck", "shield", "refresh"];

function TrustItemsPanel() {
  const { content, refreshContent } = useSiteData();
  const [notice, setNotice] = useState({ message: "", type: "success" });
  const [saving, setSaving] = useState(false);

  const { control, register, handleSubmit } = useForm({
    defaultValues: { items: content?.trustItems || [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  async function onSubmit(values) {
    setSaving(true);
    try {
      const items = values.items
        .map((i) => ({
          icon: i.icon || "sparkles",
          title: (i.title || "").trim(),
          desc: (i.desc || "").trim(),
        }))
        .filter((i) => i.title);
      await saveSiteContent({ ...content, trustItems: items });
      await refreshContent();
      setNotice({ message: "Trust items updated.", type: "success" });
    } catch (error) {
      setNotice({ message: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      description="The four value badges at the bottom of the homepage."
      title="Homepage Trust Badges"
      action={
        <button
          className={smallBtn}
          onClick={() => append({ icon: "sparkles", title: "", desc: "" })}
          type="button"
        >
          <Plus size={13} />
          Add Badge
        </button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Notice message={notice.message} type={notice.type} />
        <div className="flex flex-col gap-3">
          {fields.map((item, index) => (
            <div
              className="grid gap-2 border border-neutral-200 p-3 sm:grid-cols-[140px_1fr_1fr_auto]"
              key={item.id}
            >
              <select
                className={inputClass}
                {...register(`items.${index}.icon`)}
              >
                {iconOptions.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
              <input
                className={inputClass}
                placeholder="Title"
                {...register(`items.${index}.title`)}
              />
              <input
                className={inputClass}
                placeholder="Description"
                {...register(`items.${index}.desc`)}
              />
              <button
                className={dangerBtn}
                onClick={() => remove(index)}
                type="button"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {!fields.length && (
            <p className="text-sm text-neutral-500">No badges.</p>
          )}
        </div>
        <button
          className="mt-4 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </SectionCard>
  );
}

/* ---------------------------------- Tabs ---------------------------------- */

const tabs = [
  { id: "products", label: "Products", icon: Package },
  { id: "announcement", label: "Announcement Bar", icon: Megaphone },
  { id: "hero", label: "Hero Banner", icon: Settings },
  { id: "navigation", label: "Navigation", icon: Settings },
  { id: "categories", label: "Category Cards", icon: Settings },
  { id: "diffusers", label: "Diffuser Selector", icon: Settings },
  { id: "testimonials", label: "Testimonials", icon: Settings },
  { id: "trust", label: "Trust Badges", icon: Settings },
  { id: "footer", label: "Footer", icon: Settings },
];

function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("products");
  const { products, content, loading } = useSiteData();
  const topRef = useRef(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "auto" });
  }, [activeTab]);

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500">
        Loading dashboard data...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8" ref={topRef}>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="border border-neutral-200 bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Total Products
          </p>
          <p className="mt-1 font-display text-3xl font-bold text-black">
            {products.length}
          </p>
        </div>
        <div className="border border-neutral-200 bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Announcements
          </p>
          <p className="mt-1 font-display text-3xl font-bold text-black">
            {content?.announcementBar?.length ?? 0}
          </p>
        </div>
        <div className="border border-neutral-200 bg-white p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Testimonials
          </p>
          <p className="mt-1 font-display text-3xl font-bold text-black">
            {content?.testimonials?.length ?? 0}
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
                activeTab === tab.id
                  ? "bg-black text-white"
                  : "border border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
              }`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "products" && <ProductsPanel />}
      {activeTab === "announcement" && (
        <SectionCard
          description="Scrolling ticker text at the very top of every page."
          title="Announcement Bar"
        >
          <AnnouncementPanel />
        </SectionCard>
      )}
      {activeTab === "hero" && (
        <SectionCard
          description="Homepage hero heading, buttons and slideshow images."
          title="Hero Banner"
        >
          <HeroPanel />
        </SectionCard>
      )}
      {activeTab === "navigation" && (
        <>
          <LinkListPanel
            description="Top navigation links in the header."
            field="navLinks"
            minItems={1}
            title="Header Navigation"
          />
          <LinkListPanel
            description="Dropdown links shown under the 'Collection' menu."
            field="collectionLinks"
            title="Collection Dropdown"
          />
        </>
      )}
      {activeTab === "categories" && <CategoryCardsPanel />}
      {activeTab === "diffusers" && <DiffuserOptionsPanel />}
      {activeTab === "testimonials" && <TestimonialsPanel />}
      {activeTab === "trust" && <TrustItemsPanel />}
      {activeTab === "footer" && <FooterPanel />}
    </main>
  );
}

export default AdminDashboardPage;
