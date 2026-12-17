import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (query.length === 0) {
      setError('Введите название товара')
      return
    }
    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }
    setError(null)
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Название товара"
          aria-label="Название товара"
          className="w-full flex-1 rounded-lg border border-slate-300 px-4 py-2 focus:border-sky-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-6 py-2 font-medium text-white hover:bg-sky-700"
        >
          Найти
        </button>
      </div>
      {error !== null && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  )
}
