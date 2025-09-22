'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { name: 'Dashboard', path: '/' },
  { name: 'Users', path: '/users' },
  { name: 'Settings', path: '/settings' },
]

const Sidebar = () => {
  const path = usePathname()

  return (
    <aside className="w-64 bg-white shadow h-full hidden md:block">
      <div className="p-6 text-2xl font-bold text-blue-600">AdminPanel</div>
      <nav className="flex flex-col gap-2 px-4">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.path}
            className={`px-4 py-2 rounded hover:bg-blue-50 ${
              path === link.path ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
