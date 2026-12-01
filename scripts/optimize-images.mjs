/**
 * Converte as fotos de produto (PNG) para WebP otimizado.
 * Os PNGs originais ficam no repo como fonte; os componentes importam o .webp.
 *
 * Uso: npm run images
 */
import { readdir, stat } from 'node:fs/promises'
import { join, parse } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import sharp from 'sharp'

const FOTOS_DIR = fileURLToPath(new URL('../src/assets/fotos', import.meta.url))
const MAX_WIDTH = 1600
const QUALITY = 80

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`

const files = (await readdir(FOTOS_DIR)).filter((f) => /\.png$/i.test(f))

if (files.length === 0) {
  console.log('Nenhum PNG encontrado em src/assets/fotos.')
  process.exit(0)
}

for (const file of files) {
  const input = join(FOTOS_DIR, file)
  const output = join(FOTOS_DIR, `${parse(file).name}.webp`)

  const before = (await stat(input)).size
  await sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(output)
  const after = (await stat(output)).size

  const saved = (((before - after) / before) * 100).toFixed(0)
  console.log(`${file}: ${kb(before)} -> ${kb(after)} (-${saved}%)`)
}
