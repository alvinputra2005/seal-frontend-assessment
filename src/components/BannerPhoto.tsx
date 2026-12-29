interface BannerPhotoProps {
  image: string
  label: string
  className?: string
}

export default function BannerPhoto({
  image,
  label,
  className = '',
}: BannerPhotoProps) {
  return (
    <figure className={`absolute ${className}`}>
      <div
        className="overflow-hidden rounded-[12.67px]
        bg-white p-[6.34px]
        shadow-[0_3.14px_7.07px_1.57px_rgba(0,0,0,0.25)]"
      >
        <img
          src={image}
          alt={label}
          loading="lazy"
          className="aspect-[4/3] w-full
          rounded-[7px] object-cover"
        />
      </div>

      <figcaption
        className="absolute -bottom-3 left-1/2
        -translate-x-1/2 whitespace-nowrap
        rounded-[6.34px] bg-[#F1F5FC]
        px-2 py-1 text-[8px] font-semibold
        text-[#333333] lg:px-[9.5px]
        lg:py-2 lg:text-[12.67px]"
      >
        {label}
      </figcaption>
    </figure>
  )
}