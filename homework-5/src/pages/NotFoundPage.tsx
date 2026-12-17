import { Link } from 'react-router-dom'
import RequestState from '../components/RequestState'

export default function NotFoundPage() {
  return (
    <section className="flex flex-col gap-4">
      <RequestState message="Маршрут не найден" isError />
      <Link to="/" className="font-medium text-sky-600 underline hover:text-sky-800">
        Перейти в каталог
      </Link>
    </section>
  )
}
