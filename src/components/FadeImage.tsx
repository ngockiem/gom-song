'use client';

import Image, { type ImageProps } from 'next/image';
import { useCallback, useState } from 'react';
import { cn } from '@/lib/utils';

type FadeImageProps = ImageProps & {
  fadeClassName?: string;
};

export function FadeImage({
  className,
  fadeClassName,
  onLoad,
  priority,
  decoding = 'async',
  ...props
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(Boolean(priority));

  // If a cached image completes before hydration attaches onLoad, reveal it right away.
  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <Image
      {...props}
      ref={imgRef}
      priority={priority}
      decoding={decoding}
      onLoad={(e) => {
        setLoaded(true);
        if (onLoad) onLoad(e);
      }}
      onError={() => setLoaded(true)}
      className={cn(
        'transition-opacity duration-500 ease-out',
        loaded ? 'opacity-100' : 'opacity-0',
        fadeClassName,
        className
      )}
    />
  );
}
