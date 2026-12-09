import { useEffect } from 'react'

// Adds Left/Right arrow keyboard navigation when the dialog is open.
export function useKeyboardNavigation(open: boolean, goToPreviousImage: () => void, goToNextImage: () => void) {
  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest('input, textarea, select'))
      )
        return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

      event.preventDefault()

      if (event.key === 'ArrowLeft') goToPreviousImage()
      if (event.key === 'ArrowRight') goToNextImage()
    }

    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [open, goToPreviousImage, goToNextImage])
}
