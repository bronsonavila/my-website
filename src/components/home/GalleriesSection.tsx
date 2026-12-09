'use client'

import { galleries } from '@/content/galleries'
import { GalleryDialog } from '@/components/GalleryDialog'
import { GalleryListItem } from '@/components/GalleryListItem'
import { useGalleryUrlSync } from '@/hooks/useGalleryUrlSync'
import { SectionHeading } from './SectionHeading'

export function GalleriesSection() {
  const { active, openGallery, closeGallery, setPhotoIndex } = useGalleryUrlSync(galleries)

  return (
    <section aria-labelledby="photos-heading" className="scroll-mt-12" id="photos">
      <SectionHeading id="photos-heading">Photo Galleries</SectionHeading>

      <ul className="space-y-9">
        {galleries.map((gallery) => {
          const isOpen = active?.slug === gallery.slug

          return (
            <li key={gallery.slug}>
              <GalleryDialog
                gallery={gallery}
                onOpenChange={(nextOpen) => {
                  if (nextOpen) {
                    openGallery(gallery.slug)
                  } else if (isOpen) {
                    closeGallery()
                  }
                }}
                onPhotoIndexChange={(nextIndex) => setPhotoIndex(gallery.slug, nextIndex)}
                open={isOpen}
                photoIndex={isOpen ? active.index : 0}
              >
                <GalleryListItem title={gallery.title} caption={gallery.year} cover={gallery.cover} />
              </GalleryDialog>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
