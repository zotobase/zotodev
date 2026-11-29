/**
 * Zoto mark: two mirrored triangles. Traced from the brand image (227px artboard,
 * mark cropped to its bounds). Uses currentColor, so it follows the theme.
 */
export function LogoMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * (84 / 144)}
      viewBox="41 71.5 144 84"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M41.5 108 132 72v36z" />
      <path d="M95 119h89.5L95 155z" />
    </svg>
  );
}
