import { profile } from '@/data/profile'
import { navItems } from '@/constants/navigation'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.06] bg-bg-secondary py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-8">
        <p className="text-sm text-text-secondary">
          © {year} {profile.name}. Crafted with precision.
        </p>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-4">
            {navItems.slice(0, 5).map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-sm text-text-secondary transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
