"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const COVER_RETRY_INTERVAL_MS = 30_000;

type BookCoverProps = {
  src?: string | null;
  title: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export default function BookCover(props: BookCoverProps) {
  return <BookCoverWithFallback key={`${props.src ?? ""}|${props.title}`} {...props} />;
}

function BookCoverWithFallback({
  src,
  title,
  className = "book-cover",
  priority = false,
  sizes = "(max-width: 640px) 45vw, (max-width: 1100px) 30vw, 265px",
}: BookCoverProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!src || !imageFailed) return;

    const timer = window.setTimeout(() => {
      setImageFailed(false);
      setImageLoaded(false);
      setRetryCount((count) => count + 1);
    }, COVER_RETRY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [imageFailed, src]);

  const imageSrc =
    src && retryCount > 0
      ? `${src}${src.includes("?") ? "&" : "?"}cover_retry=${retryCount}`
      : src;

  return (
    <>
      {imageSrc ? (
        <Image
          key={retryCount}
          src={imageSrc}
          alt={`Cover of ${title}`}
          width={224}
          height={324}
          className={className}
          sizes={sizes}
          priority={priority}
          unoptimized
          style={{ display: imageLoaded && !imageFailed ? undefined : "none" }}
          onLoad={() => {
            setImageLoaded(true);
            setImageFailed(false);
          }}
          onError={() => {
            setImageLoaded(false);
            setImageFailed(true);
          }}
        />
      ) : null}
      {!src || !imageLoaded || imageFailed ? (
        <div className={`cover-fallback ${className}`} aria-hidden>
          {title}
        </div>
      ) : null}
    </>
  );
}
