export async function cutoutProduct(dataUrl: string) {
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  const max = 1000;
  const scale = Math.min(1, max / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Couldn’t cut out the product photo.");
  context.drawImage(image, 0, 0, width, height);
  const frame = context.getImageData(0, 0, width, height);
  const pixels = frame.data;
  const corner = (x: number, y: number) => {
    const index = (y * width + x) * 4;
    return [pixels[index], pixels[index + 1], pixels[index + 2]] as const;
  };
  const corners = [corner(1, 1), corner(width - 2, 1), corner(1, height - 2), corner(width - 2, height - 2)];
  const background = [
    average(corners.map((point) => point[0])),
    average(corners.map((point) => point[1])),
    average(corners.map((point) => point[2])),
  ];
  const spread = Math.max(...corners.map((point) => distance(point, background)));
  if (spread < 28) {
    for (let index = 0; index < pixels.length; index += 4) {
      const gap = distance([pixels[index], pixels[index + 1], pixels[index + 2]], background);
      if (gap < 18) pixels[index + 3] = 0;
      else if (gap < 42) pixels[index + 3] = Math.round(((gap - 18) / 24) * 255);
    }
    context.putImageData(frame, 0, 0);
  }
  const bounds = opaqueBounds(pixels, width, height);
  const pad = 16;
  const left = Math.max(0, bounds.left - pad);
  const top = Math.max(0, bounds.top - pad);
  const right = Math.min(width, bounds.right + pad);
  const bottom = Math.min(height, bounds.bottom + pad);
  const cut = document.createElement("canvas");
  cut.width = Math.max(1, right - left);
  cut.height = Math.max(1, bottom - top);
  cut.getContext("2d")?.drawImage(canvas, left, top, cut.width, cut.height, 0, 0, cut.width, cut.height);
  const blob = await new Promise<Blob | null>((resolve) => cut.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Couldn’t cut out the product photo.");
  return blob;
}

function average(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function distance(point: readonly number[], other: number[]) {
  const red = point[0] - other[0];
  const green = point[1] - other[1];
  const blue = point[2] - other[2];
  return Math.sqrt(red * red + green * green + blue * blue);
}

function opaqueBounds(pixels: Uint8ClampedArray, width: number, height: number) {
  let left = width;
  let top = height;
  let right = 0;
  let bottom = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (pixels[(y * width + x) * 4 + 3] < 12) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + 1);
      bottom = Math.max(bottom, y + 1);
    }
  }
  if (right <= left || bottom <= top) return { left: 0, top: 0, right: width, bottom: height };
  return { left, top, right, bottom };
}
