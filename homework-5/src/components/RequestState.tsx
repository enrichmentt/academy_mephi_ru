interface RequestStateProps {
  message: string
  isError?: boolean
}

export default function RequestState({ message, isError = false }: RequestStateProps) {
  return (
    <p
      role={isError ? 'alert' : 'status'}
      className={
        isError
          ? 'rounded-lg border border-red-300 bg-red-50 p-4 text-red-700'
          : 'rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-600'
      }
    >
      {message}
    </p>
  )
}
