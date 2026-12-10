import Image from "next/image";
import { PrototypePreview } from "@/components/prototype-preview";

type GalleryImage = {
  src: string;
  alt: string;
  href?: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
  mobilePosterSrc?: string;
};

/** Static screens for case studies outside the two Affina projects. */
export function CaseStudyImageGallery({ images, label = "Project screens", device = "web", className = "", linkPreviewLabel }: {
  images: readonly GalleryImage[];
  label?: string;
  device?: "mobile" | "web";
  className?: string;
  linkPreviewLabel?: string;
}) {
  if (!images.length) return null;
  return <div aria-label={label} data-static-screen-gallery
    className={`grid items-start gap-8 sm:gap-10 ${device === "mobile"
      ? images.length === 1 ? "mx-auto w-full max-w-[320px] grid-cols-1"
        : images.length === 2 ? "mx-auto w-full max-w-[680px] grid-cols-2"
          : "grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1"} ${className}`}>
    {images.map(image => {
      const preview = <Image src={/\.gif(?:\?|$)/i.test(image.src) && image.src.startsWith("/")
        ? image.mobilePosterSrc || image.src.replace(/\.gif(?=\?|$)/i, ".poster.webp") : image.src}
        alt={image.alt} width={image.width ?? 1440} height={image.height ?? 900}
        unoptimized className="block h-auto w-full"
        style={{ borderRadius: "var(--cs-media-radius, 20px)" }}
        sizes={device === "mobile" ? "(max-width: 1024px) 45vw, 320px" : "(max-width: 768px) 90vw, 1100px"} />;
      return <figure key={image.src} className="min-w-0">
      {image.href ? linkPreviewLabel
        ? <PrototypePreview href={image.href} label={linkPreviewLabel}>{preview}</PrototypePreview>
        : <a href={image.href} target="_blank" rel="noopener noreferrer"
          className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ borderRadius: "var(--cs-media-radius, 20px)" }}>{preview}</a> : preview}
      {(image.title || image.description) && <figcaption className="mt-5 space-y-2 text-base leading-relaxed">
        {image.title && (image.href && !linkPreviewLabel
          ? <a href={image.href} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">{image.title}</a>
          : linkPreviewLabel
            ? <h3 className="font-[var(--font-heading)] text-xl font-normal leading-snug sm:text-2xl">{image.title}</h3>
            : <p className="font-medium">{image.title}</p>)}
        {image.description && <p className="text-[#737373]">{image.description}</p>}
      </figcaption>}
    </figure>;
    })}
  </div>;
}

export function StaticScreenGallery({ screens, label }: {
  screens: readonly { src: string; title: string; description: string; width: number; height: number }[];
  label: string;
}) {
  return <CaseStudyImageGallery device="mobile" label={label}
    images={screens.map(screen => ({ ...screen, alt: screen.title }))} />;
}
