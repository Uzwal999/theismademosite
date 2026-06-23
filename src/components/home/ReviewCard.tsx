import { Sparkles } from "lucide-react";

type ReviewCardProps = {
  name: string;
  text: string;
  product: string;
};

export function ReviewCard({ name, product, text }: ReviewCardProps) {
  return (
    <article className="min-w-[280px] rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white p-6 shadow-[0_18px_45px_rgba(47,74,61,0.08)] md:min-w-0">
      <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F4EC] px-3 py-1 text-xs font-semibold text-[#A46F4D]">
        <Sparkles size={14} />
        Routine note
      </div>
      <p className="mt-5 text-base leading-8 text-[#222222]/72">{text}</p>
      <div className="mt-5 border-t border-[#2F4A3D]/10 pt-4">
        <p className="text-sm font-semibold text-[#222222]">{name}</p>
        <p className="text-xs text-[#222222]/52">{product}</p>
      </div>
    </article>
  );
}
