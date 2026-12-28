import { useState } from 'react'
import Navbar from '../components/Navbar'
import type { Category } from '../components/Navbar'

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('Beranda')

  return (
    <>
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="min-h-[200vh]">
        {/* News sections will be added here */}
      </main>
    </>
  )
}