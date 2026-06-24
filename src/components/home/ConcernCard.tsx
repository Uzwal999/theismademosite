import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { publicAsset } from "@/lib/utils";

type ConcernCardProps = {
  title: string;
  text: string;
  recommended: string;
  image: string;
  alt: string;
};

export function ConcernCard({
  alt,
  image,
  recommended,
  text,
  title,
}: ConcernCardProps) {
  return (
    <Link
      href={`/shop?concern=${encodeURIComponent(title)}`}
      className="group flex min-h-[320px] flex-col overflow-hidden rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white shadow-[0_18px_45px_rgba(47,74,61,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(47,74,61,0.14)]"
    >
      <div className="relative p-6 pb-5">
        <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-[#F8F4EC] text-[#2F4A3D] transition group-hover:bg-[#2F4A3D] group-hover:text-white">
          <ArrowUpRight size={18} />
        </span>
        <h3 className="max-w-[12rem] font-serif text-3xl leading-tight text-[#222222]">
          {title}
        </h3>
        <p className="mt-4 max-w-xs text-sm leading-6 text-[#222222]/64">
          {text}
        </p>
      </div>

      <div className="relative mt-auto h-44 overflow-hidden bg-[#F8F4EC]">
        <Image
          src={publicAsset(image)}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-contain p-4 transition duration-500 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-x-5 bottom-5 translate-y-3 rounded-2xl bg-white/92 px-4 py-3 opacity-0 shadow-sm backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-xs text-[#222222]/56">Recommended</p>
          <p className="text-sm font-semibold text-[#2F4A3D]">{recommended}</p>
        </div>
      </div>
    </Link>
  );
}
