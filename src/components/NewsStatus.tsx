interface NewsStatusProps {
  loading?: boolean
  error?: string | null
  emptyMessage?: string
  onRetry?: () => void
}

export default function NewsStatus({
  loading,
  error,
  emptyMessage = 'Belum ada berita yang tersedia.',
  onRetry,
}: NewsStatusProps) {
  return (
    <div
      role={error ? 'alert' : 'status'}
      aria-live="polite"
      className="flex min-h-40 flex-col items-center justify-center gap-4
        rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-10 text-center text-[#526071]"
    >
      {loading ? (
        <>
          <span aria-hidden="true" className="size-8 animate-spin rounded-full border-4 border-[#DCEFFF] border-t-[#0090FF]" />
          <p>Memuat berita...</p>
        </>
      ) : (
        <>
          <p>{error ?? emptyMessage}</p>
          {onRetry && (
            <button type="button" onClick={onRetry}
              className="rounded-lg bg-[#0090FF] px-5 py-2.5 font-medium text-white hover:bg-[#007ACC]">
              Coba lagi
            </button>
          )}
        </>
      )}
    </div>
  )
}
