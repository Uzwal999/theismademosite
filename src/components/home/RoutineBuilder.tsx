"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { routineSteps } from "@/data/content";
import { cn } from "@/lib/utils";

export function RoutineBuilder() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-8">
        <div className="scroll-reveal">
          <p className="mb-3 text-sm font-semibold uppercase text-[#A46F4D]">
            Routine Builder
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#222222] md:text-5xl">
            Build Your Simple Beauty Routine
          </h2>
          <p className="mt-5 text-base leading-8 text-[#222222]/68">
            Create a calm, repeatable routine with targeted skincare, nourishing
            oils, and everyday creams.
          </p>
          <ButtonLink href="/shop" className="mt-7">
            Explore Routine Essentials
            <ArrowRight size={18} />
          </ButtonLink>
        </div>

        <div className="grid gap-4">
          {routineSteps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <button
                key={step.title}
                type="button"
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                className={cn(
                  "scroll-reveal grid rounded-[1.7rem] border p-5 text-left transition-all duration-300 md:grid-cols-[4.5rem_1fr] md:items-center",
                  isActive
                    ? "border-[#2F4A3D] bg-[#F8F4EC] shadow-[0_24px_60px_rgba(47,74,61,0.12)]"
                    : "border-[#2F4A3D]/10 bg-white hover:border-[#2F4A3D]/30",
                )}
              >
                <span
                  className={cn(
                    "mb-4 grid h-14 w-14 place-items-center rounded-full font-serif text-2xl md:mb-0",
                    isActive ? "bg-[#2F4A3D] text-white" : "bg-[#F8F4EC] text-[#2F4A3D]",
                  )}
                >
                  {step.step}
                </span>
                <span>
                  <span className="block font-serif text-3xl text-[#222222]">
                    {step.title}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-[#222222]/64">
                    {step.text}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
