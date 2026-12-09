#!/usr/bin/env node
// Run after a full export: node scripts/verify-galleries.mjs
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import ts from 'typescript'

const root = fileURLToPath(new URL('../', import.meta.url))
const expectedCounts = { kyiv: 18, chernobyl: 35, 'appalachian-trail': 30 }
const projectSlugs = ['tldr-newsletter-filter', 'gptodo', 'hawaii-attorney-database', 'hi-lane-ai', 'myhui-ai']
const failures = []

// Read literal data only. Do not execute the generated module or depend on its types file.
function literal(node) {
  if (ts.isStringLiteral(node)) return node.text
  if (ts.isNumericLiteral(node)) return Number(node.text)
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal)
  if (ts.isObjectLiteralExpression(node)) {
    return Object.fromEntries(
      node.properties.map((property) => {
        if (
          !ts.isPropertyAssignment(property) ||
          !(ts.isStringLiteral(property.name) || ts.isIdentifier(property.name))
        ) {
          throw new Error('Manifest must contain literal objects.')
        }
        return [property.name.text, literal(property.initializer)]
      })
    )
  }
  throw new Error('Manifest must contain literal data.')
}

async function readManifest() {
  const filename = 'src/content/galleries.generated.ts'
  const source = ts.createSourceFile(
    filename,
    await readFile(path.join(root, filename), 'utf8'),
    ts.ScriptTarget.Latest,
    true
  )
  if (source.parseDiagnostics.length) throw new Error('Manifest has invalid TypeScript syntax.')
  const manifest = {}
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name) && ['galleryPhotos', 'projectImages'].includes(declaration.name.text)) {
        manifest[declaration.name.text] = literal(declaration.initializer)
      }
    }
  }
  if (!manifest.galleryPhotos || !manifest.projectImages) throw new Error('Manifest exports are missing.')
  return manifest
}

async function verifyVariant(variant, label) {
  if (
    !variant ||
    typeof variant.src !== 'string' ||
    !/^\/(galleries|projects)\/[a-zA-Z0-9/_-]+\.webp$/.test(variant.src) ||
    !Number.isInteger(variant.width) ||
    !Number.isInteger(variant.height) ||
    variant.width <= 0 ||
    variant.height <= 0
  ) {
    failures.push(`${label}: invalid file reference or dimensions.`)
    return
  }
  try {
    const metadata = await sharp(await readFile(path.join(root, 'public', variant.src))).metadata()
    if (metadata.format !== 'webp' || metadata.width !== variant.width || metadata.height !== variant.height) {
      failures.push(
        `public${variant.src}: expected WebP ${variant.width}x${variant.height}, found ${metadata.format} ${metadata.width}x${metadata.height}.`
      )
    }
  } catch {
    failures.push(`public${variant.src}: missing or unreadable image.`)
  }
}

async function verifyBlur(image, label) {
  try {
    if (!/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(image.blurDataURL)) throw new Error()
    const metadata = await sharp(Buffer.from(image.blurDataURL.split(',')[1], 'base64')).metadata()
    if (metadata.format !== 'webp' || !metadata.width || metadata.width > 16) throw new Error()
  } catch {
    failures.push(`${label}: invalid WebP blur placeholder.`)
  }
}

async function verifyPhoto(photo, label) {
  if (!photo || typeof photo.id !== 'string' || typeof photo.caption !== 'string' || typeof photo.alt !== 'string') {
    failures.push(`${label}: invalid photo fields.`)
    return
  }
  if (!Array.isArray(photo.variants) || photo.variants.length === 0) {
    failures.push(`${label}: no image variants.`)
    return
  }
  let previousWidth = 0
  for (const variant of photo.variants) {
    await verifyVariant(variant, label)
    if (variant.width <= previousWidth || variant.width > 1920)
      failures.push(`${label}: invalid variant width ordering.`)
    previousWidth = variant.width
  }
  await verifyBlur(photo, label)
}

async function verifyGallery(slug, gallery, expected) {
  const label = `public/galleries/${slug}/`
  const photos = Array.isArray(gallery?.photos) ? gallery.photos : []
  if (!gallery || !Array.isArray(gallery.photos)) failures.push(`${label}: missing gallery photos.`)
  if (photos.length !== expected) failures.push(`${label}: manifest count ${photos.length}, expected ${expected}.`)
  try {
    const response = await fetch(`https://bronsonavila.dev/api/galleries/${slug}`, {
      signal: AbortSignal.timeout(60_000)
    })
    if (!response.ok) throw new Error()
    const { images } = await response.json()
    if (!Array.isArray(images)) throw new Error()
    console.log(`${label}: expected ${expected}, manifest ${photos.length}, live ${images.length}`)
    if (images.length !== expected) failures.push(`${label}: live count ${images.length}, expected ${expected}.`)
    if (photos.length !== images.length) failures.push(`${label}: manifest and live counts differ.`)
    for (let index = 0; index < Math.max(photos.length, images.length); index++) {
      const local = photos[index]
      const live = images[index]
      if (!local || !live || local.id !== live.id) failures.push(`${label}: photo ${index + 1} ID/order mismatch.`)
      if (local && live && local.caption !== live.description)
        failures.push(`${label}: photo ${index + 1} caption mismatch.`)
    }
  } catch {
    failures.push(`${label}: live API request failed or returned an invalid response; manifest count ${photos.length}.`)
  }
  await verifyPhoto(gallery?.cover, `${label} cover`)
  for (const [index, photo] of photos.entries()) await verifyPhoto(photo, `${label} photo ${index + 1}`)
}

async function main() {
  const { galleryPhotos, projectImages } = await readManifest()
  if (Object.keys(galleryPhotos).some((slug) => !Object.hasOwn(expectedCounts, slug))) {
    failures.push('Manifest contains an unexpected gallery slug.')
  }
  for (const [slug, expected] of Object.entries(expectedCounts))
    await verifyGallery(slug, galleryPhotos[slug], expected)
  for (const slug of projectSlugs) {
    if (!projectImages[slug]) failures.push(`public/projects/${slug}-*.webp: missing thumbnail.`)
  }
  for (const image of Object.values(projectImages)) {
    await verifyVariant(image, 'public/projects/')
    await verifyBlur(image, 'public/projects/')
    if (image.width > 1600) failures.push('public/projects/: thumbnail exceeds 1600 pixels wide.')
  }
  if (failures.length) {
    console.error(`${failures.length} verification failures:\n${failures.map((failure) => `- ${failure}`).join('\n')}`)
    process.exitCode = 1
  } else {
    console.log('Verified 3 galleries and 5 project thumbnails.')
  }
}

main().catch(() => {
  console.error('Could not read or validate src/content/galleries.generated.ts. Run the full export first.')
  process.exitCode = 1
})
