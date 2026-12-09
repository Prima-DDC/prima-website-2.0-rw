import Image from "next/image";
import { isChristmasSeason } from "./config";
import { SantaHat } from "./SantaHat";

/**
 * The company logo, wearing a santa hat through the Christmas window. The
 * hat is positioned as a share of the image box rather than in pixels, so
 * it follows the logo to whatever height each surface renders it at. The
 * figures come from the shield's apex inside logo.png (500x483).
 */
export function FestiveLogo({
  alt,
  width,
  height,
  className,
  priority = false,
}: {
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className="relative inline-block">
      <Image
        src="/logo.png"
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={className}
      />
      {isChristmasSeason() ? (
        <SantaHat className="pointer-events-none absolute left-[13.3%] top-[12.6%] w-[36%]" />
      ) : null}
    </span>
  );
}
