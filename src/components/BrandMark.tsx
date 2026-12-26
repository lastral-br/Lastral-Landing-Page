interface BrandMarkProps {
  height?: number;
}

export function BrandMark({ height = 25 }: BrandMarkProps) {
  return (
    <img
      src="/lastral-lockup-light.webp"
      alt="lastral"
      className="brand-lockup-img"
      style={{ height: `${height}px`, width: "auto" }}
      decoding="async"
    />
  );
}
