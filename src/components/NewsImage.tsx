import type { ImgHTMLAttributes } from 'react'
import fallbackImage from '../assets/news-placeholder.png'

interface NewsImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string
}

export default function NewsImage({ src, alt, ...props }: NewsImageProps) {
  return (
    <img
      {...props}
      src={src || fallbackImage}
      alt={src ? alt : 'Gambar berita tidak tersedia'}
      onError={(event) => {
        const image = event.currentTarget
        if (image.getAttribute('src') !== fallbackImage) {
          image.src = fallbackImage
          image.alt = 'Gambar berita tidak tersedia'
        }
      }}
    />
  )
}
