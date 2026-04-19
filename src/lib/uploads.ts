import "server-only";

import { randomBytes } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

const uploadDirectory = path.join(process.cwd(), "public", "uploads");
const uploadUrlPrefix = "/uploads";
const allowedMimeTypes = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);
const maxUploadSize = 5 * 1024 * 1024;

function sanitizeFileName(fileName: string) {
  return fileName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isLocalUploadPath(imageUrl: string | null) {
  return Boolean(imageUrl?.startsWith(`${uploadUrlPrefix}/`));
}

export async function saveProductImage(file: File) {
  if (!allowedMimeTypes.has(file.type)) {
    throw new Error("Formato de imagem inválido.");
  }

  if (file.size > maxUploadSize) {
    throw new Error("A imagem precisa ter no máximo 5 MB.");
  }

  const extension = allowedMimeTypes.get(file.type) ?? "jpg";
  const sanitizedName = sanitizeFileName(file.name.replace(/\.[^.]+$/, ""));
  const fileName = `${Date.now()}-${randomBytes(4).toString("hex")}-${
    sanitizedName || "produto"
  }.${extension}`;

  await mkdir(uploadDirectory, { recursive: true });
  const fileBuffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(uploadDirectory, fileName), fileBuffer);

  return `${uploadUrlPrefix}/${fileName}`;
}

export async function deleteProductImage(imageUrl: string | null) {
  if (!isLocalUploadPath(imageUrl)) {
    return;
  }

  const safeImageUrl = imageUrl ?? "";
  const filePath = path.join(
    process.cwd(),
    "public",
    safeImageUrl.replace(/^\//, ""),
  );

  try {
    await unlink(filePath);
  } catch {
    // Ignore missing files to keep delete/update idempotent.
  }
}
