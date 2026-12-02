const MAX_EDGE = 2560;
const UNREADABLE = "This photo format can't be opened here. Use a JPEG or PNG.";

type Decoded = { image: CanvasImageSource; width: number; height: number; done: () => void };

async function decode(file: Blob): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    try {
      const b = await createImageBitmap(file);
      return { image: b, width: b.width, height: b.height, done: () => b.close() };
    } catch {
      // fall through to the <img> path, which some formats decode better
    }
  }
  const url = URL.createObjectURL(file);
  const img = new Image();
  try {
    img.src = url;
    await img.decode();
  } catch {
    URL.revokeObjectURL(url);
    throw new Error(UNREADABLE);
  }
  return {
    image: img,
    width: img.naturalWidth,
    height: img.naturalHeight,
    done: () => URL.revokeObjectURL(url),
  };
}

/**
 * Redraws a photo as a JPEG no larger than 2560px on its long edge. Keeps six phone photos under
 * the API's 64 MB request limit, turns any format the browser can open into one the API reads, and
 * drops EXIF (GPS included) on the way.
 */
export async function preparePhoto(file: Blob): Promise<Blob> {
  const source = await decode(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(source.width, source.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(source.width * scale);
  canvas.height = Math.round(source.height * scale);
  try {
    canvas.getContext("2d")!.drawImage(source.image, 0, 0, canvas.width, canvas.height);
  } finally {
    source.done();
  }
  const out = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.9),
  );
  if (!out) throw new Error("Couldn't prepare this photo. Try another one.");
  return out;
}
