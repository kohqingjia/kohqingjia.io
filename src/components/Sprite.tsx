export default function Sprite({
  slug,
  file,
  size = 64,
  eager = false,
}: {
  slug: string;
  file?: string;
  size?: 64 | 128 | 256;
  eager?: boolean;
}) {
  const src = file?.startsWith('/') ? file : `/sprites/${file || `${slug}.svg`}`;
  return (
    <img
      className="sprite"
      src={src}
      alt=""
      width={size}
      height={size}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
