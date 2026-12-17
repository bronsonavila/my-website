'use client'

import { DialogTrigger } from '@/components/ui/dialog'
import { GalleryDialog } from '@/components/GalleryDialog'
import { galleries } from '@/content/galleries'
import { getGalleryImageSources, preloadGalleryImage } from '@/hooks/useGalleryNavigation'
import { useGalleryUrlSync } from '@/hooks/useGalleryUrlSync'
import { Section } from './Section'
import type { CSSProperties } from 'react'

export function GalleriesSection() {
  const { active, openGallery, closeGallery, setPhotoIndex } = useGalleryUrlSync(galleries)

  return (
    <Section id="photographs" label="Photographs">
      <ul className="peer-dim grid gap-x-6 gap-y-5 sm:grid-cols-3">
        {galleries.map((gallery, index) => {
          const isOpen = active?.slug === gallery.slug

          return (
            <li className="peer-row reveal-item" key={gallery.slug} style={{ '--stagger': index } as CSSProperties}>
              <GalleryDialog
                gallery={gallery}
                onOpenChange={(nextOpen) => {
                  if (nextOpen) openGallery(gallery.slug)
                  else if (isOpen) closeGallery()
                }}
                onPhotoIndexChange={(nextIndex) => setPhotoIndex(gallery.slug, nextIndex)}
                open={isOpen}
                photoIndex={isOpen ? active.index : 0}
              >
                <DialogTrigger asChild>
                  <button
                    aria-label={`Open ${gallery.title} gallery`}
                    onFocus={() => preloadGalleryImage(gallery.photos[0], 'auto')}
                    onPointerEnter={() => preloadGalleryImage(gallery.photos[0], 'auto')}
                    className="photo-link group grid w-full grid-cols-[6rem_1fr] items-center gap-5 text-left sm:block"
                    style={{ '--photo-order': index } as CSSProperties}
                    type="button"
                  >
                    <span className="photo-print">
                      <span
                        className="photo-crop bg-muted relative block aspect-[3/2] overflow-clip sm:aspect-[3/2]"
                        data-gallery-print={gallery.slug}
                      >
                        {/* Exported WebP variants already supply responsive images. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          {...getGalleryImageSources(gallery.cover)}
                          alt=""
                          className="photo-cover absolute inset-0 h-full w-full object-cover brightness-[0.97] saturate-[0.92] transition-[filter] duration-[800ms] ease-[var(--ease-quiet)] group-hover:brightness-100 group-hover:saturate-100 group-focus-visible:brightness-100 motion-reduce:transition-none"
                          decoding="async"
                          fetchPriority="low"
                          loading="eager"
                          sizes="(min-width: 1344px) 300px, (min-width: 768px) 22vw, (min-width: 640px) 30vw, 96px"
                          style={{ backgroundImage: `url(${gallery.cover.blurDataURL})`, backgroundSize: 'cover' }}
                        />
                        <span aria-hidden="true" className="photo-glint" />
                      </span>
                    </span>

                    <span className="flex items-baseline justify-between gap-3 text-[0.8125rem] sm:mt-3 sm:text-[0.875rem]">
                      <span className="quiet-link-in">{gallery.title}</span>

                      <span className="text-faint font-mono text-[0.75rem] tabular-nums">{gallery.year}</span>
                    </span>
                  </button>
                </DialogTrigger>
              </GalleryDialog>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
