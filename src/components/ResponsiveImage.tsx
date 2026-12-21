import { forwardRef, useState, type ImgHTMLAttributes } from 'react';
import { IMAGE_MANIFEST } from '../lib/imageManifest.ts';

export function getOptimizedImageData(rawSrc: string) {
  const cleanSrc = rawSrc.split('?')[0];
  const entry = IMAGE_MANIFEST[cleanSrc];
  if (!entry) {
    return {
      src: rawSrc,
      srcSet: undefined as string | undefined,
      width: undefined as number | undefined,
      height: undefined as number | undefined,
      fallbackSrc: rawSrc,
    };
  }
  const srcSet =
    entry.variants.length > 1
      ? entry.variants.map(([w, url]) => `${url} ${w}w`).join(', ')
      : undefined;
  return {
    src: entry.src,
    srcSet,
    width: entry.w,
    height: entry.h,
    fallbackSrc: rawSrc,
  };
}

export interface ResponsiveImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  src: string;
  sizes?: string;
  priority?: boolean;
}

export const ResponsiveImage = forwardRef<HTMLImageElement, ResponsiveImageProps>(
  function ResponsiveImage(
    {
      src,
      sizes = '100vw',
      priority = false,
      loading,
      decoding = 'async',
      fetchPriority,
      width,
      height,
      onError,
      referrerPolicy = 'no-referrer',
      ...rest
    },
    ref
  ) {
    const [useFallback, setUseFallback] = useState(false);
    const data = getOptimizedImageData(src);

    const resolvedSrc = useFallback ? data.fallbackSrc : data.src;
    const resolvedSrcSet = useFallback ? undefined : data.srcSet;

    return (
      <img
        ref={ref}
        src={resolvedSrc}
        srcSet={resolvedSrcSet}
        sizes={resolvedSrcSet ? sizes : undefined}
        width={width ?? data.width}
        height={height ?? data.height}
        loading={priority ? 'eager' : loading ?? 'lazy'}
        decoding={priority ? 'sync' : decoding}
        fetchPriority={priority ? 'high' : fetchPriority}
        referrerPolicy={referrerPolicy}
        onError={(e) => {
          if (!useFallback && resolvedSrc !== data.fallbackSrc) {
            setUseFallback(true);
          }
          onError?.(e);
        }}
        {...rest}
      />
    );
  }
);
