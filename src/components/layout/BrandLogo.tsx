import Image from "next/image";
import Link from "next/link";

import { cn, publicAsset } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
  variant?: "dark" | "light";
};

export function BrandLogo({
  className,
  imageClassName,
  onClick,
  variant = "dark",
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A3D]",
        className,
      )}
      aria-label="THE ISMA home"
    >
      <Image
        src={publicAsset("/brand/the-isma-logo.png")}
        alt="THE ISMA"
        width={100}
        height={60}
        priority
        className={cn(
          "h-auto w-24",
          variant === "light" && "brightness-0 invert",
          imageClassName,
        )}
      />
    </Link>
  );
}
