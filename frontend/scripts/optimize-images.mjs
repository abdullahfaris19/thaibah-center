import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const imageFolder = "src/assets/images";

const images = [
  {
    name: "hamper",
    width: 1200,
    quality: 82,
  },
  {
    name: "chocolate",
    width: 220,
    quality: 80,
  },
  {
    name: "petal",
    width: 180,
    quality: 80,
  },
  {
    name: "collection-chocolate",
    width: 900,
    quality: 80,
  },
  {
    name: "collection-candy",
    width: 900,
    quality: 80,
  },
  {
    name: "collection-islamic",
    width: 900,
    quality: 80,
  },
];

async function optimizeImages() {
  let totalBefore = 0;
  let totalAfter = 0;

  for (const image of images) {
    const input = path.join(
      imageFolder,
      `${image.name}.png`
    );

    const output = path.join(
      imageFolder,
      `${image.name}.webp`
    );

    const original = await fs.stat(input);

    const optimized = await sharp(input)
      .resize({
        width: image.width,
        withoutEnlargement: true,
      })
      .webp({
        quality: image.quality,
      })
      .toFile(output);

    totalBefore += original.size;
    totalAfter += optimized.size;

    console.log(
      `${image.name}: ` +
      `${(original.size / 1024).toFixed(1)} KB -> ` +
      `${(optimized.size / 1024).toFixed(1)} KB`
    );
  }

  const saved =
    ((totalBefore - totalAfter) / totalBefore) * 100;

  console.log("Optimisation completed!");
  console.log(`Space saved: ${saved.toFixed(1)}%`);
}

optimizeImages().catch((error) => {
  console.error("Image optimisation failed:", error);
  process.exitCode = 1;
});