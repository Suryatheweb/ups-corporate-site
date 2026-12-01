import { useEffect, useState } from 'react'

export default function Slideshow({ images, alt, interval = 3000 }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!images || images.length < 2) return undefined
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images, interval])

  return (
    <div className="slideshow">
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={index === active ? alt : ''}
          className={index === active ? 'is-active' : ''}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
    </div>
  )
}
