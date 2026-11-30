// Makes the site's images light enough to serve. Run after adding images:
//
//   npm run optimize:images
//
// Blog images (public/blogs/<slug>/):
//   - PNG, JPEG and GIF files are converted to WebP, at most 1480px wide (twice the
//     740px text column), and the Markdown in src/content/blog/ is updated to point at
//     the .webp file. The original is deleted only when the WebP replaces it.
//   - Images wider than 900px also get a 740px copy (<name>-740.webp) for phones; the
//     build adds it as a srcset (see src/lib/image-attributes.ts).
//   - Each post's cover image gets a 320px thumbnail (<name>-thumb.webp) for /blogs.
//
// Site images (public/images/): originals are kept, because other sites and link
// previews use their URLs. Smaller copies are written next to them; see SITE_VARIANTS.
//
// The script is idempotent: files that are already optimised are left alone.
import { readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp, { type Metadata } from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const blogImages = join(root, 'public', 'blogs');
const blogContent = join(root, 'src', 'content', 'blog');

export const MAX_WIDTH = 1480;
export const PHONE_WIDTH = 740;
export const THUMB_WIDTH = 320;
const VARIANT = /-(740|thumb)\.webp$/;

/** Copies of site images: [source, output, width, format]. */
export const SITE_VARIANTS: [string, string, number, 'webp' | 'jpeg'][] = [
  ['images/me_pic.jpeg', 'images/me_pic-400.webp', 400, 'webp'], // home page, 190px
  ['images/me_pic.jpeg', 'images/me_pic-1200.jpg', 1200, 'jpeg'], // link previews
  ...[
    'wtd-berlin-2026/main.jpg',
    'susecon-prague-2026/main.jpeg',
    'git-meetup-mumbai-2025/main.jpg',
    'asyncapi-bangalore-2024/main.jpg'
  ].flatMap((file): [string, string, number, 'webp'][] => {
    const base = `images/talks/${file}`.replace(/\.(jpe?g)$/, '');
    return [
      [`images/talks/${file}`, `${base}-760.webp`, 760, 'webp'],
      [`images/talks/${file}`, `${base}-1520.webp`, 1520, 'webp']
    ];
  }),
  // The Daily Grind gallery: 640px cards; the architecture diagram also gets a copy for the viewer
  ...[
    'app.jpg',
    'architecture.png',
    'jaeger.jpg',
    'opensearch.jpg',
    'perses.jpg',
    'prometheus.jpg',
    'pyroscope.jpg'
  ].map((file): [string, string, number, 'webp'] => {
    const path = `projects/daily-grind/images/${file}`;
    return [path, path.replace(/\.(jpe?g|png)$/, '-640.webp'), 640, 'webp'];
  }),
  [
    'projects/daily-grind/images/architecture.png',
    'projects/daily-grind/images/architecture-1600.webp',
    1600,
    'webp'
  ]
];

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const exists = (path: string) =>
  stat(path).then(
    () => true,
    () => false
  );

/** Encodes an image as WebP no wider than width. Animated GIFs stay animated. */
async function toWebp(input: Buffer | string, width: number, sourceExt: string) {
  const animated = sourceExt === '.gif' || sourceExt === '.webp';
  const image = sharp(input, { animated, limitInputPixels: false });
  const meta = await image.metadata();
  const quality = sourceExt === '.png' ? 85 : 80;
  const resized =
    (meta.width ?? 0) > width ? image.resize({ width, withoutEnlargement: true }) : image;
  return resized.webp({ quality, effort: 5, smartSubsample: true }).toBuffer();
}

/** Points every Markdown reference to a renamed image at its new name. */
async function rewriteReferences(renames: Map<string, string>) {
  if (renames.size === 0) return 0;
  let files = 0;
  for (const name of await readdir(blogContent)) {
    if (!name.endsWith('.md')) continue;
    const path = join(blogContent, name);
    const before = await readFile(path, 'utf8');
    let after = before;
    for (const [from, to] of renames) after = after.split(from).join(to);
    if (after !== before) {
      await writeFile(path, after);
      files++;
    }
  }
  return files;
}

async function coverImages(): Promise<string[]> {
  const covers: string[] = [];
  for (const name of await readdir(blogContent)) {
    if (!name.endsWith('.md')) continue;
    const text = await readFile(join(blogContent, name), 'utf8');
    const m = text.match(/^image:\s*"?([^"\n]+)"?\s*$/m);
    if (m && m[1].startsWith('/blogs/')) covers.push(m[1].trim());
  }
  return covers;
}

export async function optimizeImages() {
  let before = 0;
  let after = 0;
  let converted = 0;
  let variants = 0;
  const renames = new Map<string, string>();

  const skipped: string[] = [];
  const name = (file: string) => relative(root, file);

  // 1. blog images: convert to WebP and cap the width
  const files = (await exists(blogImages)) ? await walk(blogImages) : [];
  try {
    for (const file of files) {
      const ext = extname(file).toLowerCase();
      if (!['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.avif'].includes(ext)) continue;
      if (VARIANT.test(file)) continue;
      const original = await readFile(file);
      before += original.length;
      let meta: Metadata;
      try {
        meta = await sharp(original, { animated: true }).metadata();
      } catch {
        skipped.push(name(file)); // not an image sharp can read: leave it as it is
        after += original.length;
        continue;
      }

      if (ext === '.webp' && (meta.width ?? 0) <= MAX_WIDTH) {
        after += original.length;
        continue;
      }
      const webp = await toWebp(original, MAX_WIDTH, ext);
      const target = ext === '.webp' ? file : file.slice(0, -ext.length) + '.webp';
      // keep the original when it is already smaller and needs no resizing
      if (webp.length >= original.length && (meta.width ?? 0) <= MAX_WIDTH) {
        after += original.length;
        continue;
      }
      if (target !== file && (await exists(target))) {
        after += original.length; // a different image already has that name
        continue;
      }
      await writeFile(target, webp);
      if (target !== file) {
        await rm(file);
        const from = `/${relative(join(root, 'public'), file).split('\\').join('/')}`;
        renames.set(from, from.slice(0, -ext.length) + '.webp');
      }
      after += webp.length;
      converted++;
    }
  } finally {
    // originals are deleted as they are converted, so references must always be updated
    await rewriteReferences(renames);
  }
  const rewritten = renames.size;

  // 2. phone-sized copies
  for (const file of (await walk(blogImages)).filter(
    (f) => f.endsWith('.webp') && !VARIANT.test(f)
  )) {
    const phone = file.replace(/\.webp$/, `-${PHONE_WIDTH}.webp`);
    if (await exists(phone)) continue;
    try {
      const meta = await sharp(file, { animated: true }).metadata();
      if ((meta.width ?? 0) <= 900) continue;
      await writeFile(phone, await toWebp(file, PHONE_WIDTH, '.webp'));
      variants++;
    } catch {
      skipped.push(name(file));
    }
  }

  // 3. listing thumbnails for cover images
  for (const cover of await coverImages()) {
    const file = join(root, 'public', cover);
    const thumb = file.replace(/\.[a-z0-9]+$/i, '-thumb.webp');
    if (!(await exists(file)) || (await exists(thumb))) continue;
    const buffer = await sharp(file)
      .resize({ width: THUMB_WIDTH, height: 180, fit: 'cover' })
      .webp({ quality: 78 })
      .toBuffer();
    await writeFile(thumb, buffer);
    variants++;
  }

  // 4. site images
  for (const [source, output, width, format] of SITE_VARIANTS) {
    const from = join(root, 'public', source);
    const to = join(root, 'public', output);
    if (!(await exists(from)) || (await exists(to))) continue;
    const image = sharp(from).rotate().resize({ width, withoutEnlargement: true });
    await writeFile(
      to,
      await (
        format === 'jpeg' ? image.jpeg({ quality: 82, mozjpeg: true }) : image.webp({ quality: 80 })
      ).toBuffer()
    );
    variants++;
  }

  // 5. sizes for the build (src/lib/image-attributes.ts), so pages get width and height
  const sizes: Record<string, [number, number, 0 | 1]> = {};
  const all = await walk(blogImages);
  const present = new Set(all.map((f) => f));
  for (const file of all.sort()) {
    if (VARIANT.test(file)) continue;
    try {
      const meta = await sharp(file, { animated: true }).metadata();
      if (!meta.width || !meta.height) continue;
      const src = `/${relative(join(root, 'public'), file).split('\\').join('/')}`;
      const phone = present.has(file.replace(/\.webp$/, `-${PHONE_WIDTH}.webp`)) ? 1 : 0;
      sizes[src] = [meta.width, meta.pageHeight ?? meta.height, file.endsWith('.webp') ? phone : 0];
    } catch {
      /* unreadable: no size */
    }
  }
  await writeFile(
    join(root, 'src', 'data', 'image-sizes.json'),
    `${JSON.stringify(sizes, null, 0).replace(/\],"/g, '],\n"')}\n`
  );

  const mb = (n: number) => (n / 1e6).toFixed(1);
  const note = skipped.length
    ? `\nSkipped (not readable as images): ${[...new Set(skipped)].join(', ')}`
    : '';
  return `Blog images: ${mb(before)} MB → ${mb(after)} MB (${converted} converted, ${rewritten} renamed). ${variants} smaller copies written.${note}`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.stdout.write(`${await optimizeImages()}\n`);
  } catch (error) {
    console.error('Image optimisation failed.', error);
    process.exitCode = 1;
  }
}
