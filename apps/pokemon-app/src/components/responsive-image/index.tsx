import type { HTMLAttributes, ImgHTMLAttributes, ReactNode, SourceHTMLAttributes } from 'react';

export interface PictureProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export interface SourceProps extends SourceHTMLAttributes<HTMLSourceElement> {
  srcSet: string;
}

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export function Picture({ children, className, ...props }: Readonly<PictureProps>) {
  return <picture className={className} {...props}>{children}</picture>;
}

export function Source({ srcSet, media, type, sizes, ...props }: Readonly<SourceProps>) {
  return <source srcSet={srcSet} media={media} type={type} sizes={sizes} {...props} />;
}

export function Image({
  src,
  alt,
  className = "w-full h-auto",
  loading = 'lazy',
  decoding = 'async',
  ...props
}: Readonly<ImageProps>) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      {...props}
    />
  );
}

const ResponsiveImage = {
  Picture,
  Source,
  Image,
};

export default ResponsiveImage;
