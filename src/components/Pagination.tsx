import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize),
  )

  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * pageSize + 1

  const endItem = Math.min(
    currentPage * pageSize,
    totalItems,
  )

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  )

  return (
    <div
      className="flex min-h-[68px] flex-col items-center
      justify-between gap-4 border-b border-[#F2F2F2]
      px-4 py-3 md:flex-row"
    >
      <p className="text-sm text-[#526071]">
        Showing {startItem} to {endItem} of {totalItems} results
      </p>

      <nav
        aria-label="Halaman berita"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex cursor-pointer items-center gap-1
          px-2 py-2 text-sm text-[#526071]
          disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        {pages.map((page) => {
          if (
            page !== 1 &&
            page !== totalPages &&
            Math.abs(page - currentPage) > 1
          ) {
            if (Math.abs(page - currentPage) === 2) {
              return (
                <span
                  key={page}
                  className="px-1 text-[#526071]"
                >
                  ...
                </span>
              )
            }

            return null
          }

          return (
            <button
              key={page}
              type="button"
              aria-current={
                currentPage === page ? 'page' : undefined
              }
              onClick={() => onPageChange(page)}
              className={`flex size-10 cursor-pointer
                items-center justify-center rounded-lg
                text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-[#0090FF] text-white'
                    : 'text-[#526071] hover:bg-gray-100'
                }`}
            >
              {page}
            </button>
          )
        })}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex cursor-pointer items-center gap-1
          px-2 py-2 text-sm text-[#526071]
          disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </nav>
    </div>
  )
}