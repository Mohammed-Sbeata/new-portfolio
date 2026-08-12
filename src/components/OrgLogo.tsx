import Image from "next/image";
import { asset } from "@/lib/asset";

type OrgLogoProps = {
  src: string;
  alt: string;
  size?: number;
};

export function OrgLogo({ src, alt, size = 56 }: OrgLogoProps) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_8px_24px_-16px_rgba(12,20,36,0.45)]"
      style={{ width: size, height: size }}
    >
      <Image
        src={asset(src)}
        alt={alt}
        fill
        sizes={`${size}px`}
        className="object-contain p-2"
      />
    </div>
  );
}
