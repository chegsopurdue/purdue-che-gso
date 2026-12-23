// Runs after `next build`. Shrinks the photos copied into out/images so pages
// load quickly. The originals in public/images are never touched.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { cpus } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = 'out/images'
const MAX_SIDE = 1600
const QUALITY = 74

const files = (await readdir(ROOT, { recursive: true, withFileTypes: true }))
  .filter((f) => f.isFile() && /\.jpe?g$/i.test(f.name))
  .map((f) => path.join(f.parentPath ?? f.path, f.name))

let before = 0
let after = 0

async function shrink(file) {
  const original = await readFile(file)
  const smaller = await sharp(original)
    .rotate() // apply the camera's rotation before the metadata is dropped
    .resize(MAX_SIDE, MAX_SIDE, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: QUALITY, progressive: true })
    .toBuffer()
  const result = smaller.length < original.length ? smaller : original
  if (result !== original) await writeFile(file, result)
  before += original.length
  after += result.length
}

const queue = [...files]
const workers = Math.max(1, Math.min(4, cpus().length - 1))
await Promise.all(
  Array.from({ length: workers }, async () => {
    while (queue.length) await shrink(queue.pop())
  }),
)

const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`
console.log(`Optimized ${files.length} photos: ${mb(before)} -> ${mb(after)}`)
