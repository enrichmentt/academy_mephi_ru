import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: 'loading' | 'error' | 'success'
}

export default function ProductPage({ products, status }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  if (status === 'loading') {
    return <RequestState message="Загрузка товаров…" />
  }
  if (status === 'error') {
    return <RequestState message="Не удалось загрузить товары" isError />
  }
  if (product === undefined) {
    return (
      <section className="flex flex-col gap-4">
        <RequestState message="Товар не найден" isError />
        <Link to="/" className="font-medium text-sky-600 underline hover:text-sky-800">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">{product.title}</h2>
      <p className="text-slate-500">{product.category}</p>
      <p className="text-3xl font-bold text-slate-900">{product.price}</p>
      <Link to="/" className="font-medium text-sky-600 underline hover:text-sky-800">
        Назад в каталог
      </Link>
    </section>
  )
}
