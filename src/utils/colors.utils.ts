// color in hex format with opacity may or may not attached
export function getColorWithOpacity(
  color: string,
  opacity: number = 255,
): string {
  if (!color.includes("#")) return color;

  const solidColor = color.slice(0, 7);
  return `${solidColor}${opacity.toString(16).padStart(2, "0")}`;
}
