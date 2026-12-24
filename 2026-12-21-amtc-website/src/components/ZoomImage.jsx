/* A photo that enlarges slightly inside its frame on hover. className sets the size and corners of the frame. phoneSrc is an optional crop for phones. */
export default function ZoomImage({ src, phoneSrc, alt, className = '', children, ...props }) {
  return (
    <div className={`group relative isolate overflow-hidden ${className}`} {...props}>
      <picture>
        {phoneSrc && <source media="(width < 533px)" srcSet={phoneSrc} />}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-[scale] duration-[600ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </picture>
      {children}
    </div>
  )
}
