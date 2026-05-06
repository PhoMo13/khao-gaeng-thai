import Image from 'next/image'

const PHOTOS = [
  {
    src: '/images/pad_thai.jpg',
    alt: 'Pad Thai Boran at Khao Gaeng Thai Leeds',
  },
  {
    src: '/images/fried_rice.jpg',
    alt: 'Thai fried rice at Khao Gaeng Thai Leeds',
  },
  {
    src: '/images/milktea.jpg',
    alt: 'Cha Thai bubble tea milk tea Leeds Market',
  },
  {
    src: '/images/selection_of_food.jpg',
    alt: 'Selection of Thai dishes Khao Gaeng Thai',
  },
] as const

export function PhotoStrip() {
  return (
    <div className="grid h-[220px] w-full overflow-hidden md:h-[320px] md:grid-cols-4 md:grid-rows-1 grid-cols-2 grid-rows-2 gap-0">
      {PHOTOS.map((photo) => (
        <div
          key={photo.src}
          className="relative min-h-0 cursor-pointer overflow-hidden"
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
