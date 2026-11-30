function slugifyText(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function generateUniqueSlug(Model, title) {
  const base = slugifyText(title) || "item";
  const existing = await Model.findOne({ slug: base }).select("_id").lean();
  if (!existing) return base;
  return `${base}-${Date.now().toString(36).slice(-4)}`;
}

module.exports = { slugifyText, generateUniqueSlug };
