// The tooth logo, served as AVIF (4.6 KB) with a WebP fallback (7.9 KB).
// Size it with CSS; width/height here just reserve the right aspect ratio.
export default function Logo({
  className,
  alt = "",
  priority = false,
}: {
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet="/images/logo.avif" />
      <img
        className={className}
        src="/images/logo.webp"
        alt={alt}
        width={143}
        height={112}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
