#!/usr/bin/env node
// Run with Node 24: node --env-file=<path> scripts/export-contentful.mjs [--limit N] [--dry-run]
import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createClient } from 'contentful'
import prettier from 'prettier'
import sharp from 'sharp'

const root = fileURLToPath(new URL('../', import.meta.url))
const archiveRoot = path.join(homedir(), 'Projects/my-website-archive')
const gallerySlugs = ['kyiv', 'chernobyl', 'appalachian-trail']
const projectSlugs = ['tldr-newsletter-filter', 'gptodo', 'hawaii-attorney-database', 'hi-lane-ai', 'myhui-ai']
const manifestFile = path.join(root, 'src/content/galleries.generated.ts')

class ExportError extends Error {}

// Never print upstream errors: SDK and fetch errors can contain credentials or URLs.
async function checked(message, action) {
  try {
    return await action()
  } catch (error) {
    if (error instanceof ExportError) throw error
    throw new ExportError(message)
  }
}

function options(args) {
  let limit = Infinity
  let dryRun = false
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--dry-run') dryRun = true
    else if (args[i] === '--limit' && /^[1-9]\d*$/.test(args[i + 1] ?? '')) {
      limit = Number(args[++i])
      if (!Number.isSafeInteger(limit)) throw new ExportError('--limit must be a positive safe integer.')
    } else {
      throw new ExportError('Usage: scripts/export-contentful.mjs [--limit N] [--dry-run]')
    }
  }
  return { limit, dryRun }
}

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 8)
const assetUrl = (asset) => asset?.fields?.file?.url
const originalUrl = (asset) => new URL(`https:${assetUrl(asset)}`).toString()
const sameAsset = (a, b) => a?.sys?.id === b?.sys?.id || assetUrl(a) === assetUrl(b)

async function atomicWrite(filename, bytes) {
  await mkdir(path.dirname(filename), { recursive: true })
  const temporary = `${filename}.${randomUUID()}.tmp`
  try {
    await writeFile(temporary, bytes, { flag: 'wx' })
    await rename(temporary, filename)
  } finally {
    await rm(temporary, { force: true })
  }
}

async function originalBytes(asset, folder) {
  const url = originalUrl(asset)
  // A URL fingerprint distinguishes revised originals without persisting their URL.
  const basename = path.basename(asset.fields.file.fileName || 'original').replace(/[^a-zA-Z0-9._-]/g, '_')
  const id = asset.sys.id.replace(/[^a-zA-Z0-9_-]/g, '_')
  const filename = path.join(archiveRoot, folder, `${id}-${hash(url)}-${basename}`)
  try {
    return await readFile(filename)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(120_000) })
  if (!response.ok) throw new ExportError(`Original download failed (HTTP ${response.status}).`)
  const bytes = Buffer.from(await response.arrayBuffer())
  // Reject invalid downloads before caching them. No metadata is kept in derived files.
  await sharp(bytes).metadata()
  await atomicWrite(filename, bytes)
  console.log(path.relative(archiveRoot, filename))
  return bytes
}

async function render(asset, archiveFolder, prefix, widths, project = false) {
  const bytes = await originalBytes(asset, archiveFolder)
  const digest = hash(bytes)
  const variants = []
  for (const width of widths) {
    const { data, info } = await sharp(bytes)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer({ resolveWithObject: true })
    // Small originals can produce the same size for both requested widths.
    if (variants.some((variant) => variant.width === info.width)) continue
    const src = `${prefix}-${digest}${project ? '' : `-${info.width}`}.webp`
    await atomicWrite(path.join(root, 'public', src), data)
    console.log(`public${src}`)
    variants.push({ src, width: info.width, height: info.height })
  }
  const blur = await sharp(bytes)
    .rotate()
    .resize({ width: 16, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer()
  return { variants, blurDataURL: `data:image/webp;base64,${blur.toString('base64')}` }
}

async function fetchSource(client, limit) {
  // Keep these queries aligned with GalleriesSection, the gallery API, and ProjectsSection.
  // In particular, do not add pagination, limits, or an order to the galleryImage query.
  const list = await client.getEntries({ content_type: 'gallery', order: ['fields.title'] })
  const galleries = []
  for (const entry of list.items) {
    const featured = entry.fields.featured_image
    if (!assetUrl(featured)) continue
    const slug = entry.fields.slug
    if (!gallerySlugs.includes(slug)) throw new ExportError('Gallery list contains an unsupported slug.')
    if (galleries.some((gallery) => gallery.slug === slug))
      throw new ExportError('Gallery list contains a duplicate slug.')
    const matches = await client.getEntries({ content_type: 'gallery', 'fields.slug': slug })
    if (!matches.items.length) throw new ExportError('Gallery lookup returned no entries.')
    const images = await client.getEntries({ content_type: 'galleryImage', links_to_entry: matches.items[0].sys.id })
    const allPhotos = images.items
      .slice()
      .reverse()
      .filter((image) => assetUrl(image.fields.image))
    galleries.push({ slug, title: entry.fields.title, featured, allPhotos, photos: allPhotos.slice(0, limit) })
    console.log(`public/galleries/${slug}/: ${allPhotos.length} photos, ${Math.min(allPhotos.length, limit)} selected`)
  }
  if (galleries.length !== gallerySlugs.length) throw new ExportError('Expected 3 galleries with featured images.')
  const assets = await client.getAssets({ 'fields.title[in]': projectSlugs })
  const projects = {}
  for (const asset of assets.items) {
    const title = asset.fields?.title?.toLowerCase()
    if (title && assetUrl(asset)) projects[title] = asset
  }
  for (const slug of projectSlugs) {
    if (!projects[slug]) throw new ExportError(`Missing thumbnail for public/projects/${slug}-*.webp.`)
  }
  console.log(`public/projects/: ${projectSlugs.length} thumbnails`)
  return { galleries, projects }
}

async function exportGallery(gallery) {
  const { slug, title, featured, allPhotos, photos } = gallery
  const exported = new Map()
  async function photo(entry, index) {
    if (exported.has(entry.sys.id)) return exported.get(entry.sys.id)
    const caption = entry.fields.description ?? ''
    const result = {
      id: entry.sys.id,
      caption,
      alt: caption || `${title} photo ${index + 1}`,
      ...(await render(
        entry.fields.image,
        slug,
        `/galleries/${slug}/${String(index + 1).padStart(2, '0')}`,
        [960, 1920]
      ))
    }
    exported.set(entry.sys.id, result)
    return result
  }
  const output = []
  for (const [index, entry] of photos.entries()) output.push(await photo(entry, index))
  const coverIndex = allPhotos.findIndex((entry) => sameAsset(entry.fields.image, featured))
  // featured_image is independent of the first API photo, including during --limit runs.
  const cover =
    coverIndex >= 0
      ? { ...(await photo(allPhotos[coverIndex], coverIndex)) }
      : {
          id: featured.sys.id,
          caption: featured.fields.description ?? '',
          ...(await render(featured, slug, `/galleries/${slug}/cover`, [960, 1920]))
        }
  cover.alt = featured.fields.description || featured.fields.title || ''
  return { cover, photos: output }
}

async function prune(folder, referenced) {
  const directory = path.join(root, 'public', folder)
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const src = `/${folder}/${entry.name}`
    if (entry.isFile() && entry.name.endsWith('.webp') && !referenced.has(src)) {
      await rm(path.join(directory, entry.name))
      console.log(`Removed public${src}`)
    }
  }
}

async function main() {
  const { limit, dryRun } = options(process.argv.slice(2))
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN || ''
  const space = process.env.CONTENTFUL_SPACE_ID || ''
  if (!accessToken || !space) throw new ExportError('Required Contentful environment variables are missing.')
  const client = createClient({ accessToken, space, logHandler: () => {} })
  const source = await checked('Contentful query failed.', () => fetchSource(client, limit))
  if (dryRun) return
  const galleryPhotos = {}
  const projectImages = {}
  for (const gallery of source.galleries) {
    galleryPhotos[gallery.slug] = await checked(`Export failed for public/galleries/${gallery.slug}/.`, () =>
      exportGallery(gallery)
    )
  }
  for (const slug of projectSlugs) {
    const rendered = await checked(`Export failed for public/projects/${slug}-*.webp.`, () =>
      render(source.projects[slug], 'projects', `/projects/${slug}`, [1600], true)
    )
    projectImages[slug] = { ...rendered.variants[0], blurDataURL: rendered.blurDataURL }
  }
  const sourceText = `// Generated by scripts/export-contentful.mjs. Do not edit.\nimport type { GalleryPhoto, GallerySlug, ImageVariant } from './types'\n\nexport const galleryPhotos: Record<GallerySlug, { cover: GalleryPhoto; photos: GalleryPhoto[] }> = ${JSON.stringify(galleryPhotos)}\n\nexport const projectImages: Record<string, ImageVariant & { blurDataURL: string }> = ${JSON.stringify(projectImages)}\n`
  const config = (await prettier.resolveConfig(manifestFile)) ?? {}
  const formatted = await prettier.format(sourceText, { ...config, filepath: manifestFile })
  await atomicWrite(manifestFile, formatted)
  console.log('src/content/galleries.generated.ts')
  const referenced = new Set(Object.values(projectImages).map((image) => image.src))
  for (const gallery of Object.values(galleryPhotos)) {
    for (const photo of [gallery.cover, ...gallery.photos]) {
      for (const variant of photo.variants) referenced.add(variant.src)
    }
  }
  // Prune only after all downloads, transforms, and manifest publication succeeded.
  for (const slug of gallerySlugs) await prune(`galleries/${slug}`, referenced)
  await prune('projects', referenced)
}

main().catch((error) => {
  console.error(error instanceof ExportError ? error.message : 'Export failed while processing local files.')
  process.exitCode = 1
})
