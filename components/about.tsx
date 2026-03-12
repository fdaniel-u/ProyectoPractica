"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-cream py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Images */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80&fit=crop"
                  alt="Construction site with workers"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Geometric Accents */}
              <div className="absolute -left-4 -top-4 h-8 w-8 bg-teal" />
              <div className="absolute -bottom-4 -right-4 h-12 w-12 bg-terracotta" />
              
              {/* Secondary Image */}
              <div className="absolute -bottom-8 -left-8 hidden aspect-square w-48 overflow-hidden rounded-lg border-4 border-cream shadow-xl md:block">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80&fit=crop"
                  alt="Construction worker at sunset"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`flex flex-col justify-center transition-all delay-200 duration-700 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              QUIÉNES SOMOS
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-dark md:text-4xl lg:text-5xl">
              20 Años Construyendo el Futuro de Nuestra Región
            </h2>
            <p className="mt-6 text-dark/70 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <p className="mt-4 text-dark/70 leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa.
            </p>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-dark px-8 py-3.5 text-sm font-medium text-cream transition-all hover:bg-dark/90"
            >
              Saber Más
            </button>
          </div>
        </div>


      </div>
    </section>
  )
}
