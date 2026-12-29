import NewsletterForm from './NewsletterForm'

import type { Category } from './Navbar'

// Footer assets
import footerLogo from '../assets/logo-footer.png'
import youtubeIcon from '../assets/icon-youtube.png'
import instagramIcon from '../assets/icon-instagram.png'
import facebookIcon from '../assets/icon-facebook.png'

// Navigation menus
const navigationLinks: Category[] = [
  'Beranda',
  'Terbaru',
  'Hiburan',
  'Gaya Hidup',
  'Olahraga',
  'Nasional',
  'Internasional',
]

// Help menus
const helpLinks = [
  'Kontak Kami',
  'Laporan Pembajakan',
  'Kebijakan',
]

// Social media assets
const socialMedia = [
  {
    name: 'YouTube',
    icon: youtubeIcon,
  },
  {
    name: 'Instagram',
    icon: instagramIcon,
  },
  {
    name: 'Facebook',
    icon: facebookIcon,
  },
]

interface FooterProps {
  onCategoryChange?: (category: Category) => void
}

export default function Footer({
  onCategoryChange,
}: FooterProps) {
  return (
    <footer
      className="w-full border-t border-white/10
      bg-[#2C3C4D] text-white"
    >
      {/* Footer container */}
      <div
        className="mx-auto grid max-w-[1440px]
        grid-cols-1 items-start
        gap-11 px-5 py-12
        sm:grid-cols-2 md:px-8
        xl:grid-cols-[minmax(0,1fr)_127px_189px_339px]
        xl:gap-[72px] xl:px-[72px] xl:py-16"
      >
        {/* Brand and social media */}
        <div className="flex min-w-0 flex-col gap-11">
          {/* Logo and copyright */}
          <div className="flex flex-col gap-[22px]">
            <div className="flex items-center gap-[18px]">
              <img
                src={footerLogo}
                alt="Logo Berita Kini"
                className="size-[68.17px]
                shrink-0 object-contain"
              />

              <span
                className="font-nunito text-[32px]
                font-bold leading-tight text-white"
              >
                Berita Kini
              </span>
            </div>

            <p
              className="font-nunito text-lg
              font-normal leading-[1.6]
              text-[#F2F2F2]"
            >
              © 2023 Berita Kini. All Rights Reserved.
            </p>
          </div>

          {/* Social media section */}
          <div className="flex flex-col gap-[22px]">
            <h2
              className="font-nunito text-[22px]
              font-semibold leading-[1.6]"
            >
              Ikuti Kami
            </h2>

            <ul
              className="flex items-center gap-6"
              aria-label="Media sosial"
            >
              {socialMedia.map((social) => (
                <li
                  key={social.name}
                  className="flex size-10 items-center
                  justify-center rounded-xl
                  bg-[#E5E5E5]"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="size-6 object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation section */}
        <nav
          aria-label="Navigasi footer"
          className="flex flex-col gap-[22px]"
        >
          <h2
            className="font-nunito text-[22px]
            font-semibold leading-[1.6]"
          >
            Telusuri
          </h2>

          <ul className="flex flex-col gap-4">
            {navigationLinks.map((category) => (
              <li key={category}>
                {onCategoryChange ? (
                  <button
                    type="button"
                    onClick={() => {
                      onCategoryChange(category)
                      window.scrollTo({
                        top: 0,
                        behavior: 'smooth',
                      })
                    }}
                    className="cursor-pointer text-left
                    text-base font-medium leading-6
                    text-[#F2F2F2]
                    transition-colors
                    hover:text-[#0095FF]"
                  >
                    {category}
                  </button>
                ) : (
                  <span
                    className="text-base font-medium
                    leading-6 text-[#F2F2F2]"
                  >
                    {category}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Help section */}
        <div className="flex flex-col gap-[22px]">
          <h2
            className="font-nunito text-[22px]
            font-semibold leading-[1.6]"
          >
            Bantuan
          </h2>

          <ul className="flex flex-col gap-4">
            {helpLinks.map((link) => (
              <li
                key={link}
                className="text-base font-medium
                leading-6 text-[#F2F2F2]"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter section */}
        <NewsletterForm />
      </div>
    </footer>
  )
}