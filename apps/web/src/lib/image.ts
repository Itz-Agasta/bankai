const MAX_EDGE = 2560;

/**
 * Redraws a photo as a JPEG no larger than 2560px on its long edge. Keeps six phone photos under
 * the API's 64 MB request limit, turns any format the browser can open into one the API reads, and
 * drops EXIF (GPS included) on the way.
 */
export async function preparePhoto(file: Blob): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This photo format can't be opened here. Use a JPEG or PNG.");
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const out = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.9),
  );
  if (!out) throw new Error("Couldn't prepare this photo. Try another one.");
  return out;
}
