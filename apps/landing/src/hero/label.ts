import { CanvasTexture, SRGBColorSpace, Sprite, SpriteMaterial } from "three";

// A name tag that always faces the camera.
export function label(text: string, see: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.font = '600 56px "Inter Variable", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = see ? "#3ECF8E" : "rgba(255,255,255,0.86)";
  ctx.fillText(text, 256, 64);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const sprite = new Sprite(new SpriteMaterial({ map, transparent: true, depthWrite: false }));
  sprite.scale.set(1.5, 0.375, 1);
  return sprite;
}
