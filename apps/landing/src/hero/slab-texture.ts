import { CanvasTexture, SRGBColorSpace } from "three";
import type { Tool } from "@/content";

const W = 768;
const H = 464;

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > max && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

export function slabTexture(tool: Tool) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const green = "#3ECF8E";

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, tool.see ? "#0b2318" : "#111111");
  bg.addColorStop(1, tool.see ? "#04100a" : "#080808");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // faint grid, like a drawing sheet
  ctx.strokeStyle = tool.see ? "rgba(62,207,142,0.10)" : "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let x = 48; x < W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 48; y < H; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  ctx.fillStyle = tool.see ? green : "rgba(255,255,255,0.5)";
  ctx.font = '500 30px "Geist Mono Variable", monospace';
  ctx.fillText(tool.role, 52, 92);

  ctx.fillStyle = "#fff";
  ctx.font = '600 76px "Inter Variable", sans-serif';
  ctx.fillText(tool.name, 48, 250);

  ctx.fillStyle = tool.see ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.5)";
  ctx.font = '400 30px "Inter Variable", sans-serif';
  wrap(ctx, tool.line, W - 104).forEach((l, i) => ctx.fillText(l, 52, 330 + i * 42));

  if (tool.see) {
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.arc(W - 64, 82, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
