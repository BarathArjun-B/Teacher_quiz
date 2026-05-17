export function documentActions(doc) {
  const preview = doc.embedUrl || doc.url;
  return {
    preview,
    download: doc.downloadUrl || doc.url,
    canPreview: Boolean(preview),
    isImage: doc.mimeType?.startsWith("image/")
  };
}

export function statusTone(status) {
  if (status === "valid") return "text-emerald-700 bg-emerald-50 border-emerald-200";
  if (status === "invalid") return "text-rose-700 bg-rose-50 border-rose-200";
  return "text-amber-700 bg-amber-50 border-amber-200";
}
