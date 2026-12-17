import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-slate-900">Избранное</h2>
      {favoriteProducts.length === 0 ? (
        <RequestState message="В избранном пока ничего нет" />
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
