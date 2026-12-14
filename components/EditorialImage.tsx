"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface EditorialImageProps extends Omit<ImageProps, "referrerPolicy"> {
  fallbackSrc?: string;
  disableFade?: boolean;
}

export default function EditorialImage({
  src,
  alt,
  className,
  priority,
  loading,
  fallbackSrc = "/images/static/collection_timeless_heritage.webp",
  disableFade = false,
  onLoad,
  onError,
  ...rest
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(Boolean(priority || disableFade));
  const [errored, setErrored] = useState(false);

  const effectiveSrc = errored ? fallbackSrc : src;

  return (
    <Image
      {...rest}
      src={effectiveSrc}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : loading ?? "lazy"}
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        if (!errored) {
          setErrored(true);
        }
        setLoaded(true);
        onError?.(e);
      }}
      className={cn(
        !disableFade && "transition-[opacity,transform] duration-500 ease-out",
        !disableFade && (loaded ? "opacity-100" : "opacity-0"),
        className
      )}
    />
  );
}
