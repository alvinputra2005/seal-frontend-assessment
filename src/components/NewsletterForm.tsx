import { useState } from 'react'
import type { FormEvent } from 'react'

import planeIcon from '../assets/icon-plane.png'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email.trim()) {
      setMessage('Silakan masukkan email terlebih dahulu.')
      return
    }

    setMessage(
      'Email valid. Layanan berlangganan belum terhubung.',
    )
  }

  return (
    <div className="flex w-full flex-col gap-[22px]">
      <h2
        className="font-nunito text-[22px]
        font-semibold leading-[1.6] text-white"
      >
        Berlangganan Berita Terbaru
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex h-16 w-full items-center
        gap-2 rounded-lg border border-[#E5E7EB]
        bg-white p-2"
      >
        <input
          type="email"
          aria-label="Alamat email"
          placeholder="Masukan email"
          value={email}
          required
          onChange={(event) => {
            setEmail(event.target.value)
            setMessage('')
          }}
          className="min-w-0 flex-1 bg-transparent
          px-1 text-base text-[#333333]
          outline-none
          placeholder:text-[#ADB5BD]"
        />

        <button
          type="submit"
          aria-label="Berlangganan berita"
          className="flex size-12 shrink-0
          cursor-pointer items-center justify-center
          rounded-lg bg-[#0095FF]
          transition-colors hover:bg-[#0084E0]
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-[#0095FF]"
        >
          <img
            src={planeIcon}
            alt=""
            className="size-6 object-contain"
          />
        </button>
      </form>

      {message && (
        <p
          role="status"
          className="text-sm leading-6 text-[#F2F2F2]"
        >
          {message}
        </p>
      )}
    </div>
  )
}