'use client'

import { DialogTrigger } from '@/components/ui/dialog'
import { GalleryDialog } from '@/components/GalleryDialog'
import { galleries } from '@/content/galleries'
import { getGalleryImageSources } from '@/hooks/useGalleryNavigation'
import { useGalleryUrlSync } from '@/hooks/useGalleryUrlSync'
import { Section } from './Section'

export function GalleriesSection() {
  const { active, openGallery, closeGallery, setPhotoIndex } = useGalleryUrlSync(galleries)

  return (
    <Section aside="2014 – 2016" id="photographs" label="Photographs">
      <ul className="grid gap-x-8 gap-y-14 pt-6 sm:grid-cols-3 md:pt-10">
        {galleries.map((gallery) => {
          const isOpen = active?.slug === gallery.slug

          return (
            <li className="reveal" key={gallery.slug}>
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
                    className="group block w-full text-left"
                    type="button"
                  >
                    <span className="bg-muted relative block aspect-[3/2] overflow-hidden sm:aspect-[4/5]">
                      {/* Exported WebP variants already supply responsive images. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        {...getGalleryImageSources(gallery.cover)}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover brightness-[0.82] saturate-[0.8] transition-[filter,transform] duration-[1400ms] ease-[var(--ease-quiet)] group-hover:scale-[1.035] group-hover:brightness-100 group-hover:saturate-100 group-focus-visible:brightness-100 motion-reduce:transition-none"
                        decoding="async"
                        loading="lazy"
                        sizes="(min-width: 1344px) 416px, (min-width: 640px) 31vw, 100vw"
                        style={{ backgroundImage: `url(${gallery.cover.blurDataURL})`, backgroundSize: 'cover' }}
                      />
                    </span>

                    <span className="mt-5 flex items-baseline justify-between gap-4">
                      <span className="quiet-link-in font-serif text-[1.75rem] leading-none">{gallery.title}</span>

                      <span className="text-faint font-mono text-[0.75rem] tabular-nums">
                        {gallery.year} · {gallery.photos.length} photos
                      </span>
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
