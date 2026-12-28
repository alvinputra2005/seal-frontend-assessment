import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'

const categories = [
  'Beranda',
  'Terbaru',
  'Hiburan',
  'Gaya Hidup',
  'Olahraga',
  'Nasional',
  'Internasional',
] as const

export type Category = (typeof categories)[number]

interface NavbarProps {
  activeCategory: Category
  onCategoryChange: (category: Category) => void
}

export default function Navbar({
  activeCategory,
  onCategoryChange,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const selectCategory = (category: Category) => {
    onCategoryChange(category)
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b
        transition-colors duration-300 ${
          isScrolled
            ? 'border-transparent bg-[#0099FF]'
            : 'border-[#F2F2F2] bg-white'
        }`}
    >
      <div
        className="mx-auto flex h-[72px] max-w-[1440px]
        items-center justify-between px-5 md:px-8
        xl:h-[106px] xl:px-[72px]"
      >
        <button
          type="button"
          onClick={() => selectCategory('Beranda')}
          aria-label="Kembali ke beranda"
        >
          <img
            src={logo}
            alt="Berita Kini"
            className={`h-[42px] w-auto ${
              isScrolled ? 'brightness-0 invert' : ''
            }`}
          />
        </button>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 lg:flex"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => selectCategory(category)}
              className={`whitespace-nowrap text-base
                transition-colors ${
                  activeCategory === category
                    ? isScrolled
                      ? 'font-semibold text-white'
                      : 'font-semibold text-[#0099FF]'
                    : isScrolled
                      ? 'text-white/80 hover:text-white'
                      : 'text-[#777777] hover:text-[#0099FF]'
                }`}
            >
              {category}
            </button>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`lg:hidden ${
            isScrolled ? 'text-white' : 'text-gray-800'
          }`}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="flex flex-col gap-4 border-t
          border-gray-200 bg-white px-5 py-5 lg:hidden"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              aria-pressed={activeCategory === category}
              className={`text-left text-sm ${
                activeCategory === category
                  ? 'font-semibold text-[#0099FF]'
                  : 'text-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}