
import { useEffect, useState } from 'react'
import { RiArrowLeftSLine, RiArrowRightSLine } from '@remixicon/react'
import slider1 from '../../assets/Slider1.webp'
import slider2 from '../../assets/Slider2.webp'
import slider3 from '../../assets/Slider3.webp'
import slider4 from '../../assets/Slider4.webp'

const SLIDES = [slider1, slider2, slider3, slider4]

const Slider = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrent((previous) => (previous + 1) % SLIDES.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  const showPrevious = () => {
    setCurrent((previous) => (previous - 1 + SLIDES.length) % SLIDES.length)
  }

  const showNext = () => {
    setCurrent((previous) => (previous + 1) % SLIDES.length)
  }

  return (
    <div className="pt-4">
      <div className="relative w-full overflow-hidden rounded-xl bg-slate-100">
        <img
          src={current === 0 ? slider1 : SLIDES[current]}
          alt={`Promotional banner ${current + 1}`}
          width="1920"
          height="550"
          fetchPriority={current === 0 ? 'high' : 'auto'}
          loading="eager"
          decoding="async"
          className="h-[220px] w-full object-cover object-center sm:h-[300px] lg:h-[550px]"
        />

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-900 shadow-md transition hover:bg-white"
        >
          <RiArrowLeftSLine size={24} />
        </button>

        <button
          type="button"
          onClick={showNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-900 shadow-md transition hover:bg-white"
        >
          <RiArrowRightSLine size={24} />
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {SLIDES.map((slide, index) => (
            <button
              type="button"
              key={slide}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={current === index}
              className={`h-2.5 rounded-full shadow-sm transition-all ${
                current === index ? 'w-7 bg-blue-600' : 'w-2.5 bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Slider
