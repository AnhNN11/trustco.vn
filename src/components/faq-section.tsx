"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-muted/30 scroll-mt-20 border-t border-border/60"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-teal mb-3">
            Sổ tay cộng đồng
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance text-foreground">
            Câu hỏi <span className="text-primary">thường gặp</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Giải đáp nhanh những thắc mắc phổ biến dành cho Cộng tác viên và
            khách hàng của {siteConfig.companyName}
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {siteConfig.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={cn(
                  "bg-card rounded-xl border-2 transition-all duration-200",
                  isOpen ? "border-primary/50 shadow-sm" : "border-border"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="w-full flex items-center justify-between gap-4 p-5 lg:p-6 text-left cursor-pointer"
                >
                  <span className="font-semibold text-base lg:text-lg text-foreground leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-5 text-brand-teal shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="px-5 lg:px-6 pb-5 lg:pb-6 pt-0 text-muted-foreground leading-relaxed text-sm lg:text-base border-t border-border/60"
                  >
                    <p className="pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
