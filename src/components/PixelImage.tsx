export function PixelImage({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div className={`nl-pixel-frame ${className}`}>
      <img src={src} alt={alt} className="nl-pixel-img" loading="lazy" />
    </div>
  )
}
