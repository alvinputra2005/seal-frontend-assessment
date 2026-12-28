import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <div
      className="flex h-[62px] w-full max-w-[492px]
      items-center gap-2.5 rounded-lg border
      border-[#E0E0E0] bg-white px-4 py-3
      transition-colors focus-within:border-[#0090FF]"
    >
      <input
        type="search"
        aria-label="Cari berita"
        placeholder="Cari disini..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent
        text-sm text-[#333333] outline-none
        placeholder:text-[#A0A0A0]"
      />

      <Search
        size={20}
        aria-hidden="true"
        className="shrink-0 text-[#526071]"
      />
    </div>
  )
}