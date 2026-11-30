import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = "",
  caption,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#5C403C]/10 text-[#5C403C] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed
          className="w-7 h-7 mb-2 opacity-60"
          aria-hidden="true"
        />
        <p className="text-sm font-medium max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <figure className="relative w-full h-full m-0 overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
      {caption ? (
        <figcaption className="mt-2 text-xs text-[#6E5B56] leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
