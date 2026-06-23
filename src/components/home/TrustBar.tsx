import { trustPoints } from "@/data/content";

export function TrustBar() {
  return (
    <section className="border-y border-[#2F4A3D]/10 bg-white">
      <div className="mx-auto flex max-w-7xl gap-4 overflow-x-auto px-4 py-5 sm:px-6 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-8">
        {trustPoints.map((point) => {
          const Icon = point.icon;

          return (
            <div
              key={point.title}
              className="min-w-[230px] rounded-2xl bg-[#F8F4EC]/75 p-4 lg:min-w-0"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#2F4A3D] shadow-sm">
                  <Icon size={19} />
                </span>
                <div>
                  <h3 className="font-semibold text-[#222222]">{point.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#222222]/60">
                    {point.text}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
