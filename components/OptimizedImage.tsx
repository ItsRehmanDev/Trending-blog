"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface OptimizedImageProps extends ImageProps {
  containerClassName?: string;
}

export default function OptimizedImage({
  containerClassName = "",
  className = "",
  onLoadingComplete,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={containerClassName}>
      <Image
        {...props}
        alt={props.alt || "Image"}
        className={`${className} ${isLoading ? "blur-lg" : "blur-0"} transition-all duration-500`}
        loading="lazy"
        onLoadingComplete={(result) => {
          setIsLoading(false);
          onLoadingComplete?.(result);
        }}
        unoptimized={process.env.NODE_ENV === "development"}
      />
    </div>
  );
}
