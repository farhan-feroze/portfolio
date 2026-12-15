import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'

const images = {
  porchlight: 'images/porchlight.jpg',
  atelier: 'images/atelier.jpg',
  oven: 'images/oven.jpg',
  farhan: 'images/farhan.jpg',
}

await mkdir('public/img', { recursive: true })
for (const [name, source] of Object.entries(images)) {
  const out = `public/img/${name}.webp`
  await sharp(source).webp({ quality: 82 }).toFile(out)
  console.log(out, `${Math.round((await stat(out)).size / 1024)} KB`)
}
