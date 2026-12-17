import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav aria-label="Главная навигация" className="flex flex-wrap items-center gap-4">
      <Link to="/" className="font-medium text-sky-600 underline hover:text-sky-800">
        Каталог
      </Link>
      <Link to="/favorites" className="font-medium text-sky-600 underline hover:text-sky-800">
        Избранное ({favoritesCount})
      </Link>
    </nav>
  )
}
