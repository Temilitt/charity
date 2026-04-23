import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const communityWebp = path.join(publicDir, "community.webp");
  const communityJpg = path.join(publicDir, "community.jpg");

  if (await exists(communityWebp)) {
    await sharp(communityWebp)
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(communityJpg);
    console.log("Created:", path.relative(root, communityJpg));
  } else {
    console.log("Skip: public/community.webp not found");
  }

  const clothesJpeg = path.join(publicDir, "clothes.jpeg");
  const clothesJpg = path.join(publicDir, "clothes.jpg");

  if (await exists(clothesJpeg)) {
    await fs.copyFile(clothesJpeg, clothesJpg);
    console.log("Created:", path.relative(root, clothesJpg));
  } else {
    console.log("Skip: public/clothes.jpeg not found");
  }
}

await main();
