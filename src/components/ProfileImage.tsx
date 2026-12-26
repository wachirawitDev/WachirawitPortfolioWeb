"use client";

import { useState } from "react";
import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
  initials: string;
}

export function ProfileImage({ src, alt, initials }: ProfileImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-square w-full max-w-[260px] sm:max-w-[280px] overflow-hidden rounded-2xl border border-border bg-muted">
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 260px, 280px"
          className="object-cover object-top"
          onError={() => setHasError(true)}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted px-4 text-center"
        >
          <span className="font-mono text-3xl font-semibold tracking-tight text-foreground">
            {initials}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            public/profile.jpg
          </span>
        </div>
      )}
    </div>
  );
}
