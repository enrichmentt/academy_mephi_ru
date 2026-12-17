import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{product.title}</h3>
      <p className="text-sm text-slate-500">{product.category}</p>
      <p className="text-xl font-bold text-slate-900">{product.price}</p>
      <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Link to={`/products/${product.id}`} className="text-sky-600 underline hover:text-sky-800">
          Подробнее
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={
            isFavorite
              ? 'rounded-lg border border-amber-400 bg-amber-50 px-3 py-1 text-amber-700 hover:bg-amber-100'
              : 'rounded-lg border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-100'
          }
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}
