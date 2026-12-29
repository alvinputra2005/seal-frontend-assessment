import { Send } from 'lucide-react'

import BannerPhoto from './BannerPhoto'

// Banner assets
import bannerImage1 from '../assets/banner-1.webp'
import bannerImage2 from '../assets/banner-2.webp'
import bannerImage3 from '../assets/banner-3.webp'

export default function PromotionalBanner() {
  return (
    <section
      aria-label="Banner promosi"
      className="flex w-full flex-col
      items-center gap-6 py-6 lg:py-11"
    >
      {/* Banner container */}
      <div
        className="relative flex w-full flex-col
        items-center justify-between gap-8
        overflow-hidden rounded-3xl
        bg-[#00CAA3] px-6 py-8
        font-montserrat
        md:flex-row md:px-[7.1%]
        xl:min-h-[350px]
        min-[1440px]:h-[407px]
        min-[1440px]:py-0"
      >
        {/* Left content */}
        <div
          className="relative z-10 flex w-full
          max-w-[426.69px] flex-col
          gap-[8.28px] md:w-[42%]"
        >
          <h2
            className="text-[28px] font-semibold
            leading-[1.23] text-white
            md:text-[32px]
            xl:text-[46.39px]"
          >
            Petualangan Edukatif bersama Malang
            Mbois City Tour!
          </h2>

          <p
            className="text-sm font-medium
            leading-[1.2] text-white
            md:text-base
            xl:text-[19.88px]"
          >
            Petualangan Edukatif bersama Malang
            Mbois City Tour!
          </p>
        </div>

        {/* Right content / Photo collage */}
        <div
          className="relative aspect-[583.85/378.76]
          w-full max-w-[583.85px]
          shrink-0 md:w-[52.5%]
          lg:translate-y-[16px]
          min-[1440px]:translate-y-[24.55px]"
        >
          {/* Decorative dashed path 1 */}
          <div
            aria-hidden="true"
            className="absolute left-[2%] top-[2%]
            h-[34%] w-[45%] -rotate-12
            rounded-[50%] border border-dashed
            border-white/60"
          />

          {/* Decorative dashed path 2 */}
          <div
            aria-hidden="true"
            className="absolute bottom-[12%]
            right-[7%] h-[34%] w-[25%]
            rotate-12 rounded-[50%]
            border border-dashed border-white/60"
          />

          {/* Paper plane decoration */}
          <Send
            aria-hidden="true"
            strokeWidth={0.8}
            className="absolute left-[46%] top-[6%]
            size-[8.3%] -rotate-12 text-white/80"
          />

          {/* Decorative white shape */}
          <span
            aria-hidden="true"
            className="absolute left-[15.3%]
            top-[71%] size-[2.6%]
            -rotate-[16deg] rounded-[4.71px]
            bg-[#F1F5FC]"
          />

          {/* Decorative yellow shape */}
          <span
            aria-hidden="true"
            className="absolute left-[35.6%]
            top-[84.6%] size-[1.7%]
            rotate-12 rounded-[3.14px]
            bg-[#F5BF17]"
          />

          {/* Decorative white shape */}
          <span
            aria-hidden="true"
            className="absolute right-[1%]
            top-[6%] size-[3.4%]
            rotate-[16.69deg] rounded-[4.71px]
            bg-[#F1F5FC]"
          />

          {/* Museum Brawijaya photo */}
          <BannerPhoto
            image={bannerImage1}
            label="Musium Brawijaya"
            className="left-[6.1%] top-[20.3%]
            z-10 w-[33.6%] rotate-[4.45deg]"
          />

          {/* Kayoetangan photo */}
          <BannerPhoto
            image={bannerImage2}
            label="Kayoetangan"
            className="left-[31%] top-[38%]
            z-20 w-[33.6%]"
          />

          {/* Kebun Binatang photo */}
          <BannerPhoto
            image={bannerImage3}
            label="Kebun Binatang"
            className="left-[55.7%] top-[2.4%]
            z-30 w-[38%] -rotate-[6.22deg]"
          />
        </div>
      </div>

      {/* Carousel indicator */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-4"
      >
        <span
          className="size-[9.29px]
          rounded-full bg-[#ADB5BD]"
        />

        <span
          className="size-[9.29px]
          rounded-full bg-[#136EF0]"
        />

        <span
          className="size-[9.29px]
          rounded-full bg-[#ADB5BD]"
        />
      </div>
    </section>
  )
}