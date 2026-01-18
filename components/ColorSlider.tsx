'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

const scootyColors = [
  {
    name: 'Midnight Black',
    image: '/scooty/black.png',
  },
  {
    name: 'Electric Yellow',
    image: '/scooty/yellow.png',
  },
  {
    name: 'Racing Red',
    image: '/scooty/red.png',
  },
  {
    name: 'Pearl White',
    image: '/scooty/white.png',
  },
]

export default function ColorSlider() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Choose Your ZVEEE Color
        </h2>

        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {scootyColors.map((item) => (
            <SwiperSlide key={item.name}>
              <div className="bg-gray-900 rounded-xl p-6 text-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="mx-auto h-56 object-contain mb-4"
                />
                <p className="text-lg font-semibold">{item.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
