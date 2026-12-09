'use client'

import { cn } from '@/lib/utils'
import { DialogTrigger } from '@/components/ui/dialog'
import { ButtonHTMLAttributes, forwardRef } from 'react'
import type { GalleryPhoto } from '@/content/types'
import { getGalleryImageSources } from '@/hooks/useGalleryNavigation'
import styles from './components.module.css'

export type GalleryListItemProps = {
  caption?: string
  cover: GalleryPhoto
  title: string
} & ButtonHTMLAttributes<HTMLButtonElement>

const GalleryListItem = forwardRef<HTMLButtonElement, GalleryListItemProps>(
  ({ className, caption, cover, title, ...props }, ref) => (
    <DialogTrigger asChild>
      <button
        {...props}
        aria-label={`Open ${title} gallery`}
        className={cn(
          'relative flex h-auto w-full cursor-pointer justify-start gap-4 border-0 bg-transparent p-0 text-left sm:grid sm:grid-cols-8 sm:gap-4',
          styles.galleryListItem,
          className
        )}
        ref={ref}
        type="button"
      >
        <span className="border-border relative order-1 h-14 w-20 shrink-0 overflow-hidden rounded border shadow-md sm:col-span-2 sm:aspect-[3/2] sm:h-auto sm:w-auto">
          {/* Exported WebP variants already supply responsive image optimization. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...getGalleryImageSources(cover)}
            alt={cover.caption || title}
            className="absolute inset-0 h-full w-full object-cover brightness-90 transition-all"
            loading="lazy"
            decoding="async"
            sizes="(min-width: 640px) 150px, 80px"
            style={{
              backgroundImage: `url(${cover.blurDataURL})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat'
            }}
          />
        </span>

        <span className="z-10 order-2 flex flex-col justify-center text-left sm:col-span-6">
          <span
            className={cn(
              'text-foreground w-fit text-left text-base leading-tight font-semibold hover:underline',
              styles.title
            )}
          >
            {title}
          </span>

          {caption && <span className="text-muted-foreground mt-2 text-left text-sm leading-normal">{caption}</span>}
        </span>
      </button>
    </DialogTrigger>
  )
)

GalleryListItem.displayName = 'GalleryListItem'

export { GalleryListItem }
