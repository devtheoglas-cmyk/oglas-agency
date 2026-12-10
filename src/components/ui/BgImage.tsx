import { type CSSProperties, type DragEvent, type MouseEvent } from "react";
import { cn } from "../../lib/cn";

type BgImageProps = {
  src: string;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
  aspectRatio?: string | number;
  fill?: boolean;
  style?: CSSProperties;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  width?: number;
  height?: number;
};

const preventDefault = (e: MouseEvent | DragEvent) => e.preventDefault();

export function BgImage({
  src,
  alt,
  className,
  fit = "cover",
  aspectRatio,
  fill,
  style,
  loading = "lazy",
  fetchPriority = "auto",
  width = 1200,
  height = 800,
}: BgImageProps) {
  const image = (
    <img
      alt={alt}
      decoding="async"
      fetchPriority={fetchPriority}
      height={height}
      loading={loading}
      src={src}
      width={width}
      className={fill ? "absolute inset-0 size-full" : className}
      style={{
        objectFit: fit,
        objectPosition: "center",
        userSelect: "none",
        WebkitUserSelect: "none",
        ...(aspectRatio ? { aspectRatio } : {}),
        ...(fill ? undefined : style),
      }}
      onContextMenu={preventDefault}
      onDragStart={preventDefault}
    />
  );

  if (!fill) return image;

  return (
    <div className={cn("relative", className)} style={{ position: "absolute", inset: 0, ...style }}>
      {image}
    </div>
  );
}
