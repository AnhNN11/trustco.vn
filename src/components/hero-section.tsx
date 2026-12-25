import Link from "next/link";
import { ArrowRight, Smartphone, TabletSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const heroHighlights = [
  { value: "18.000+", label: "Đơn bảo hiểm đã cấp" },
  { value: "9+", label: "Hãng bảo hiểm lớn" },
  { value: "1–3 phút", label: "Cấp đơn điện tử 24/7" },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="pt-32 pb-20 lg:pt-40 lg:pb-28 relative overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 subtle-pattern opacity-50 pointer-events-none" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/8 border border-primary/15 rounded-full text-sm">
              <span className="w-2 h-2 bg-brand-teal rounded-full animate-pulse" />
              <span className="text-primary font-medium">
                {siteConfig.companyName} • Insurtech AI &amp; Big Data
              </span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight text-foreground">
              Hệ sinh thái{" "}
              <span className="bg-gradient-to-r from-primary via-brand-ocean to-brand-teal bg-clip-text text-transparent">
                Insurtech
              </span>{" "}
              tích hợp dữ liệu lớn và trí tuệ AI
            </h1>

            <p className="text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-base sm:text-lg h-12 px-6 hover:bg-primary-hover"
                asChild
              >
                <Link href="/auth/register">
                  Hướng dẫn đăng ký
                  <ArrowRight className="ml-2 size-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base sm:text-lg h-12 px-6 bg-card"
                asChild
              >
                <Link href="#products">Khám phá sản phẩm</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border/70">
              {heroHighlights.map((stat) => (
                <div key={stat.label} className="pt-4">
                  <p className="text-xl sm:text-2xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                href={siteConfig.appLinks.ios}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Smartphone className="size-5 text-primary" />
                <span className="text-sm font-medium">
                  Tải trên Apple Store
                </span>
              </Link>
              <Link
                href={siteConfig.appLinks.android}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <TabletSmartphone className="size-5 text-primary" />
                <span className="text-sm font-medium">
                  Tải trên Google Play
                </span>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 via-brand-teal/10 to-brand-ocean/10 p-6 sm:p-8 border border-border/60 shadow-sm">
              <img
                src="/images/trustco-insurtech.jpg"
                alt="Nền tảng Insurtech Công Ty TNHH TrustCo Việt Nam"
                fetchPriority="high"
                className="w-full h-full object-contain rounded-xl mix-blend-multiply"
              />

              <div className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-card/90 backdrop-blur-sm lg:bg-card p-2.5 sm:p-4 rounded-lg sm:rounded-xl shadow-lg border border-border animate-float">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span
                      className="text-base sm:text-2xl"
                      role="img"
                      aria-label="Xe máy"
                    >
                      🏍️
                    </span>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Bảo hiểm xe máy
                    </p>
                    <p className="font-bold text-base sm:text-lg text-foreground">
                      10.000+
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 bg-card/90 backdrop-blur-sm lg:bg-card p-2.5 sm:p-4 rounded-lg sm:rounded-xl shadow-lg border border-border animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span
                      className="text-base sm:text-2xl"
                      role="img"
                      aria-label="Ô tô"
                    >
                      🚗
                    </span>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Bảo hiểm ô tô
                    </p>
                    <p className="font-bold text-base sm:text-lg text-foreground">
                      5.000+
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 bg-card/90 backdrop-blur-sm lg:bg-card p-2.5 sm:p-4 rounded-lg sm:rounded-xl shadow-lg border border-border animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span
                      className="text-base sm:text-2xl"
                      role="img"
                      aria-label="Sức khỏe"
                    >
                      🌿
                    </span>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Bảo hiểm sức khỏe
                    </p>
                    <p className="font-bold text-base sm:text-lg text-foreground">
                      3.000+
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
