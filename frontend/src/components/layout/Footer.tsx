import { Link } from 'react-router-dom'

export interface FooterLink {
  label: string
  href: string
}

export interface FooterProps {
  links?: FooterLink[]
  className?: string
}

const DEFAULT_LINKS: FooterLink[] = [
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Contact Us', href: '/contact' },
]

/**
 * Page footer with legal links. Used in the auth layout and on public pages.
 */
export function Footer({ links = DEFAULT_LINKS, className = '' }: FooterProps) {
  return (
    <footer className={`py-6 ${className}`} data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
        {links.map((link) => (
          <Link key={link.label} to={link.href} className="hover:text-sherwood-green-700">
            {link.label}
          </Link>
        ))}
      </div>
    </footer>
  )
}
