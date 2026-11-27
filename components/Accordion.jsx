'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function Accordion({ items, defaultOpen = -1 }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="divide-y divide-ink-200 overflow-hidden rounded-2xl border border-ink-200 bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-ink-50 sm:px-6"
            >
              <span className="text-[15px] font-semibold leading-snug text-ink-950 sm:text-base">
                {item.q}
              </span>
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                  isOpen ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-300 text-ink-500'
                }`}
              >
                <Icon name={isOpen ? 'minus' : 'plus'} className="h-3.5 w-3.5" strokeWidth={2.4} />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-[15px] leading-relaxed text-ink-600 sm:px-6 sm:pr-16">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
