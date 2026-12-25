"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Partner {
  name: string;
  image: string;
}

const partners: Partner[] = [
  {
    name: "Bảo hiểm TCB",
    image: "/images/partners/logo-techcombank.jpg",
  },
  {
    name: "Bảo hiểm Bảo Minh",
    image: "/images/partners/logo-bao-minh.jpg",
  },
  {
    name: "Bảo hiểm AAA",
    image: "/images/partners/logo-aaa.png",
  },
  {
    name: "Bảo hiểm DBV",
    image: "/images/partners/logo-dbv.png",
  },
  {
    name: "Bảo hiểm Liberty",
    image: "/images/partners/logo-liberty.webp",
  },
  {
    name: "Bảo hiểm MIC",
    image: "/images/partners/logo-mic.png",
  },
  {
    name: "PTI",
    image: "/images/partners/logo-pti.png",
  },
  {
    name: "VBI",
    image: "/images/partners/logo-vbi.png",
  },
  {
    name: "PJICO",
    image: "/images/partners/logo-pjico.jpeg",
  },
];

export function PartnersSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
    dragFree: true,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const onInitOrReInit = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const frameId = requestAnimationFrame(onInitOrReInit);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onInitOrReInit);
    return () => {
      cancelAnimationFrame(frameId);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onInitOrReInit);
    };
  }, [emblaApi, onSelect, onInitOrReInit]);

  return (
    <section id="partners" className="py-20 lg:py-32 bg-card scroll-mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-teal mb-3">
            Mạng lưới liên kết
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance text-foreground">
            Đối tác của chúng tôi
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            TrustCo là đối tác với tất cả công ty Bảo hiểm lớn tại Việt Nam
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-2 lg:gap-0 select-none cursor-grab active:cursor-grabbing">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex-[0_0_auto] min-w-0 w-[calc(50%-0.25rem)] sm:w-[calc(33.333%-0.33rem)] lg:w-[16.666%]"
                >
                  <div className="rounded-xl p-4 lg:p-6 flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-3 group">
                      <div className="w-[6.5rem] h-[6.5rem] lg:w-32 lg:h-32 rounded-xl bg-white flex items-center justify-center border border-border p-2.5 overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                        <img
                          src={partner.image}
                          alt={partner.name}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="text-xs lg:text-sm text-muted-foreground text-center font-medium group-hover:text-foreground transition-colors">
                        {partner.name}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Đối tác trước"
            className="hidden lg:flex absolute -left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card border border-border shadow-sm items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Đối tác tiếp theo"
            className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card border border-border shadow-sm items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>

          {scrollSnaps.length > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {scrollSnaps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollTo(idx)}
                  aria-label={`Đi tới trang ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === selectedIndex
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50 w-2"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
