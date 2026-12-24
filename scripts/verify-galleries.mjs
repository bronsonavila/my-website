#!/usr/bin/env node
// Checks the local photo manifest against the WebP files after photo edits.
// Run with: node scripts/verify-galleries.mjs
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import ts from 'typescript'

const root = fileURLToPath(new URL('../', import.meta.url))
const expectedCounts = { kyiv: 18, chernobyl: 35, 'appalachian-trail': 30 }
const projectSlugs = ['gptodo', 'hawaii-attorney-database', 'hi-lane-ai', 'myhui-ai']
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

async function verifyImage(image, label) {
  if (!image || !Array.isArray(image.variants) || image.variants.length === 0) {
    failures.push(`${label}: no image variants.`)
    return
  }
  let previousWidth = 0
  for (const variant of image.variants) {
    await verifyVariant(variant, label)
    if (variant.width <= previousWidth || variant.width > 1920)
      failures.push(`${label}: invalid variant width ordering.`)
    previousWidth = variant.width
  }
  await verifyBlur(image, label)
}

async function verifyPhoto(photo, label) {
  if (!photo || typeof photo.id !== 'string' || !photo.id.trim() || typeof photo.caption !== 'string') {
    failures.push(`${label}: invalid photo fields.`)
    return
  }
  if (photo.alt !== undefined && typeof photo.alt !== 'string') {
    failures.push(`${label}: invalid alt text.`)
    return
  }
  if (photo.caption === '' && !photo.alt?.trim()) {
    failures.push(`${label}: missing alt text for uncaptioned photo.`)
    return
  }
  await verifyImage(photo, label)
}

async function verifyGallery(slug, gallery, expected) {
  const label = `public/galleries/${slug}/`
  const photos = Array.isArray(gallery?.photos) ? gallery.photos : []
  if (!gallery || !Array.isArray(gallery.photos)) failures.push(`${label}: missing gallery photos.`)
  if (photos.length !== expected) failures.push(`${label}: manifest count ${photos.length}, expected ${expected}.`)
  console.log(`${label}: expected ${expected}, manifest ${photos.length}`)
  await verifyImage(gallery?.cover, `${label} cover`)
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
    if (image.width > 1600) failures.push('public/projects/: thumbnail exceeds 1600 pixels wide.')
  }
  if (failures.length) {
    console.error(`${failures.length} verification failures:\n${failures.map((failure) => `- ${failure}`).join('\n')}`)
    process.exitCode = 1
  } else {
    const galleries = Object.keys(galleryPhotos).length
    const photos = Object.values(galleryPhotos).reduce((total, gallery) => total + gallery.photos.length, 0)
    console.log(
      `Verified ${galleries} galleries (${photos} photos) and ${Object.keys(projectImages).length} project thumbnails.`
    )
  }
}

main().catch(() => {
  console.error(
    'Could not read or validate src/content/galleries.generated.ts. After editing local photos, update the manifest and rerun this check.'
  )
  process.exitCode = 1
})
