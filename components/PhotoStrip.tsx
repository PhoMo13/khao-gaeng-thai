import Image from 'next/image'

const PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80',
    alt: 'Thai food dish',
  },
  {
    src: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80',
    alt: 'Thai curry and rice',
  },
  {
    src: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
    alt: 'Colourful Thai street food spread',
  },
  {
    src: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    alt: 'Fresh Asian cuisine',
  },
] as const

export function PhotoStrip() {
  return (
    <div className="grid h-[280px] w-full grid-cols-2 grid-rows-2 gap-0 md:grid-cols-4 md:grid-rows-1">
      {PHOTOS.map((photo) => (
        <div
          key={photo.src}
          className="relative min-h-0 overflow-hidden"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-in-out hover:scale-105"
          />
        </div>
      ))}
    </div>
  )
}
