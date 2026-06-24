import Image from "next/image";
import type { LucideIcon } from "lucide-react";

import { publicAsset } from "@/lib/utils";

type IngredientCardProps = {
  name: string;
  text: string;
  icon: LucideIcon;
  image: string;
  alt: string;
};

export function IngredientCard({
  alt,
  icon: Icon,
  image,
  name,
  text,
}: IngredientCardProps) {
  return (
    <article className="group min-w-[250px] overflow-hidden rounded-[1.7rem] border border-white/70 bg-white/78 shadow-[0_18px_45px_rgba(47,74,61,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white">
      <div className="relative h-36 bg-[#F8F4EC]">
        <Image
          src={publicAsset(image)}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 75vw"
          className="object-contain p-4 transition duration-500 group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-6">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#2F4A3D] text-white transition group-hover:bg-[#A46F4D]">
          <Icon size={21} />
        </span>
        <h3 className="mt-7 font-serif text-2xl text-[#222222]">{name}</h3>
        <p className="mt-3 text-sm leading-7 text-[#222222]/65">{text}</p>
      </div>
    </article>
  );
}
