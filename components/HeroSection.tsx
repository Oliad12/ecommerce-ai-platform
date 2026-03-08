'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, ChevronRight } from 'lucide-react'
 
const slides = [
  {
    id: 1,
    title: "AI-Powered Smart Furniture",
    subtitle: "Discover intelligent designs that adapt to your lifestyle",
    image: "/images/hero1.jpg",
    cta: "/shop",
  },
  {
    id: 2,
    title: "Next-Gen Smart Home Gadgets",
    subtitle: "Transform your home with AI-driven technology",
    image: "/images/hero2.jpg",
    cta: "/shop",
  },
  {
    id: 3,
    title: "Ergonomic & Stylish Designs",
    subtitle: "Comfort meets modern AI-assisted design",
    image: "/images/hero3.jpg",
    cta: "/shop",
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const length = slides.length

  const nextSlide = () => setCurrent(current === length - 1 ? 0 : current + 1)
  const prevSlide = () => setCurrent(current === 0 ? length - 1 : current - 1)

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [current])

  return (
    <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4">
            <Badge className="mb-4 bg-indigo-500 text-white">{`New`}</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {slide.title}
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 mb-6">{slide.subtitle}</p>
            <Button
              asChild
              size="lg"
              variant="default"
            >
              <a href={slide.cta}>Shop Now</a>
            </Button>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <Button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 rounded-full p-2"
      >
        <ChevronLeft className="w-6 h-6 text-black" />
      </Button>
      <Button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 rounded-full p-2"
      >
        <ChevronRight className="w-6 h-6 text-black" />
      </Button>
    </section>
  )
}
