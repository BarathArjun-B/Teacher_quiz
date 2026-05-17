import validator from "validator";

export function normalizeDocumentLink(inputUrl) {
  if (!inputUrl) return null;
  const trimmed = inputUrl.trim();
  if (!validator.isURL(trimmed, { require_protocol: true })) {
    return { status: "invalid", message: "URL must include http:// or https://", originalUrl: trimmed };
  }

  const driveMatch = trimmed.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([^/&?]+)/);
  if (driveMatch) {
    const id = driveMatch[1];
    return {
      status: "unchecked",
      message: "Google Drive link converted for preview",
      originalUrl: trimmed,
      url: trimmed,
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      downloadUrl: `https://drive.google.com/uc?export=download&id=${id}`,
      mimeType: "application/pdf"
    };
  }

  const isPdf = trimmed.toLowerCase().split("?")[0].endsWith(".pdf");
  return {
    status: "unchecked",
    message: "External document link added",
    originalUrl: trimmed,
    url: trimmed,
    embedUrl: isPdf ? trimmed : null,
    downloadUrl: trimmed,
    mimeType: isPdf ? "application/pdf" : "text/html"
  };
}

export async function validateExternalLink(inputUrl) {
  const normalized = normalizeDocumentLink(inputUrl);
  if (!normalized || normalized.status === "invalid") return normalized;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(normalized.url, { method: "HEAD", signal: controller.signal });
    clearTimeout(timeout);
    return {
      ...normalized,
      status: response.ok ? "valid" : "invalid",
      message: response.ok ? "Document is reachable" : `Document returned HTTP ${response.status}`
    };
  } catch {
    return {
      ...normalized,
      status: "invalid",
      message: "Document could not be reached. It may be private, expired, or blocking previews."
    };
  }
}

export function localUploadDocument(file, req) {
  const baseUrl = process.env.PUBLIC_API_URL || `${req.protocol}://${req.get("host")}`;
  const url = `${baseUrl}/uploads/${file.filename}`;
  return {
    title: file.originalname,
    type: "upload",
    originalUrl: url,
    url,
    embedUrl: url,
    downloadUrl: url,
    mimeType: file.mimetype,
    status: "valid",
    message: "Uploaded successfully"
  };
}
