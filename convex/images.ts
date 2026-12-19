"use node";

import sharp from "sharp";

const IMAGE_SIZE = 800;
const MAX_IMAGE_BYTES = 512 * 1024;

export const compressMemecoinImage = async (input: Uint8Array) => {
  const image = sharp(input)
    .autoOrient()
    .resize(IMAGE_SIZE, IMAGE_SIZE, { fit: "cover" });
  const compressed = await image
    .clone()
    .webp({ quality: 50, alphaQuality: 60, effort: 6, smartSubsample: true })
    .toBuffer();

  if (compressed.length <= MAX_IMAGE_BYTES) {
    return compressed.toString("base64");
  }

  const smaller = await image
    .webp({ quality: 20, alphaQuality: 20, effort: 6, smartSubsample: true })
    .toBuffer();
  if (smaller.length > MAX_IMAGE_BYTES) {
    throw new Error("Compressed memecoin image exceeds the size limit.");
  }
  return smaller.toString("base64");
};
