import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: 'loading' | 'error' | 'success'
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const visibleProducts =
    query === ''
      ? products
      : products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="flex flex-col gap-6">
      <SearchForm onSearch={setQuery} />
      {status === 'loading' && <RequestState message="Загрузка товаров…" />}
      {status === 'error' && <RequestState message="Не удалось загрузить товары" isError />}
      {status === 'success' && visibleProducts.length === 0 && (
        <RequestState message="Ничего не найдено" />
      )}
      {status === 'success' && visibleProducts.length > 0 && (
        <ProductList
          products={visibleProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
