import { galleries } from '@/content/galleries'
import { GalleryDialog } from '@/components/GalleryDialog'
import { GalleryListItem } from '@/components/GalleryListItem'
import { SectionHeading } from './SectionHeading'

export function GalleriesSection() {
  return (
    <section id="photos">
      <SectionHeading>Photo Galleries</SectionHeading>

      <ul className="space-y-9">
        {galleries.map((gallery) => (
          <li key={gallery.slug}>
            <GalleryDialog gallery={gallery}>
              <GalleryListItem title={gallery.title} caption={gallery.year} cover={gallery.cover} />
            </GalleryDialog>
          </li>
        ))}
      </ul>
    </section>
  )
}
