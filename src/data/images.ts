import type { ImageMetadata } from 'astro';

// site.ts only has file names, this turns them into real images
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/{projects,photos}/*.{jpg,png}', { eager: true });

export function image(folder: 'projects' | 'photos', file: string): ImageMetadata {
  const found = files[`../assets/${folder}/${file}`];
  if (!found) throw new Error(`no image at src/assets/${folder}/${file}`);
  return found.default;
}
