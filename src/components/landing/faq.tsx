"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";

const FAQS = [
  {
    q: "Can I change my itinerary after it's generated?",
    a: "Yes. You can regenerate individual days, switch hotels, update flights, or modify activities without rebuilding your entire trip.",
  },
  {
    q: "Can I book flights and hotels through Tripweave?",
    a: "Tripweave helps you compare ideas and organize your options. Check current prices, availability, and booking terms with each provider before you book.",
  },
  {
    q: "Can I use any currency?",
    a: "Yes. You can plan with different currencies and convert budgets where exchange-rate data is available.",
  },
  {
    q: "Is visa information always accurate?",
    a: "Tripweave can point you toward official resources, but entry rules change. Confirm the latest requirements with the relevant government before you travel.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="overflow-hidden rounded-[7px]">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-4 border-b border-[#e5edf9] bg-[#f6f9ff] px-3.5 py-2 text-left text-[0.83rem] font-bold text-navy last:border-b-0"
            >
              {item.q}
              <Icon
                name={isOpen ? "remove" : "add"}
                className="shrink-0 text-[17px] text-blue"
              />
            </button>
            {isOpen && (
              <p className="border-x border-[#edf2fb] bg-white px-3.5 pb-3 pt-2.5 text-[0.8rem] text-[#45556f]">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
