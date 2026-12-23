/* A photo that enlarges slightly inside its frame on hover. className sets the size and corners of the frame. */
export default function ZoomImage({ src, alt, className = '', children, ...props }) {
  return (
    <div className={`group relative isolate overflow-hidden ${className}`} {...props}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-[scale] duration-[600ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      {children}
    </div>
  )
}
