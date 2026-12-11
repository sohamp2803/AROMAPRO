import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { images } from '../../data/products.js'

const roomProducts = [
  {
    id: 'car-pro',
    room: 'Vehicles',
    productName: 'Car-Pro',
    image: images.carPro,
    to: '/products/car-pro',
    positionClass: 'bottom-[14%] left-[4%] sm:bottom-[18%] sm:left-[12%] md:bottom-[20%] md:left-[17%]',
  },
  {
    id: 'x60',
    room: 'Small rooms',
    productName: 'X60 Diffuser',
    image: images.x60,
    to: '/products/x60',
    positionClass: 'left-[4%] top-[18%] sm:left-[14%] sm:top-[22%] md:left-[20%] md:top-[26%]',
  },
  {
    id: 'x100pro',
    room: 'Medium rooms',
    productName: 'X100Pro',
    image: images.x100pro,
    to: '/products/x100pro',
    positionClass: 'right-[2%] top-[18%] sm:right-[4%] sm:top-[22%] md:right-[5%] md:top-[24%]',
  },
  {
    id: 'a300',
    room: 'Large rooms',
    productName: 'A300 Tower',
    image: images.a300,
    to: '/products/a300',
    positionClass: 'bottom-[10%] right-[3%] sm:bottom-[14%] sm:right-[5%] md:bottom-[16%] md:right-[6%]',
  },
]

function RoomDiffusersSection() {
  return (
    <section
      aria-label="Diffusers that fit every room"
      className="relative overflow-hidden border-b border-neutral-200 bg-white py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#f4e8e6]/60 via-[#f8f3ef]/40 to-transparent"
      />

      <div className="relative mx-auto grid max-w-360 items-center gap-10 px-4 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12 lg:px-12">
        <div className="max-w-md">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            Room-By-Room Scenting
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-black sm:text-5xl">
            Diffusers that fit every room
          </h2>
          <p className="mt-4 text-sm leading-6 text-neutral-600 sm:text-base">
            Thoughtfully designed cold-air diffusers that deliver just the right fragrance to any space—from daily drives to open-plan living.
          </p>
          <Link
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
            to="/diffusers"
          >
            Get Started <ArrowRight size={14} />
          </Link>
        </div>

        <div>
          <div className="relative mx-auto max-w-[780px]">
            <img
              alt="Modern two-story home and vehicle showing AromaPro diffuser placement by room size"
              className="w-full object-contain"
              loading="lazy"
              src="/images/home-cutaway.jpg"
            />

            {/* OVERLAY HOTSPOTS (MOBILE & DESKTOP) */}
            {roomProducts.map((item) => (
              <Link
                className={`group absolute flex items-center gap-2 rounded-lg border border-white/25 bg-black/75 p-1.5 pr-2.5 text-white shadow-lg backdrop-blur-md transition hover:scale-[1.03] hover:bg-black sm:gap-2.5 sm:rounded-xl sm:p-2 sm:pr-3.5 md:p-2.5 md:pr-4 ${item.positionClass}`}
                key={item.id}
                to={item.to}
              >
                <div className="h-7 w-7 shrink-0 overflow-hidden rounded-md bg-white p-0.5 sm:h-9 sm:w-9 sm:rounded-lg md:h-11 md:w-11 md:p-1">
                  <img
                    alt={item.productName}
                    className="h-full w-full object-contain"
                    src={item.image}
                  />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold leading-tight text-white sm:text-[11px] md:text-xs">
                    {item.room}
                  </p>
                  <p className="text-[9px] leading-tight text-neutral-300 sm:mt-0.5 sm:text-[10px] md:text-[11px]">
                    {item.productName}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 text-center">
            <Link
              className="inline-block border-b border-black pb-0.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:text-neutral-600"
              to="/diffusers"
            >
              Compare all diffusers
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RoomDiffusersSection
