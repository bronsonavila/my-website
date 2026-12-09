import { cn } from '@/lib/utils'
import { site } from '@/content/site'

// 'https://www.bronsonavila.com' → 'bronsonavila.com'
function displayHost(url: string) {
  return new URL(url).hostname.replace(/^www\./, '')
}

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    { href: site.links.github, label: 'GitHub' },
    { href: site.links.linkedin, label: 'LinkedIn' },
    { href: site.links.consultancy, label: `Consulting: ${displayHost(site.links.consultancy)}` }
  ]

  return (
    <ul className={cn('flex flex-wrap gap-x-6 gap-y-1 font-medium', className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a className="inline-block py-1 underline decoration-1 underline-offset-4" href={link.href}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
