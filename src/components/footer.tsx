import Link from "next/link";
import { BrandLogo, TrustCoWhiteMark } from "@/components/brand-logo";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,100 Q100,50 200,100 T400,100"
            stroke="#60A5FA"
            strokeWidth="2"
            fill="none"
            className="opacity-30"
          />
          <path
            d="M0,150 Q100,100 200,150 T400,150"
            stroke="#60A5FA"
            strokeWidth="2"
            fill="none"
            className="opacity-30"
          />
          <path
            d="M0,200 Q100,150 200,200 T400,200"
            stroke="#60A5FA"
            strokeWidth="2"
            fill="none"
            className="opacity-30"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 justify-between">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-16 flex-1">
            <div className="space-y-6">
              <Link href="/" className="inline-block">
                <BrandLogo size="lg" showSubtitle />
              </Link>

              <ul className="space-y-4 text-muted-foreground">
                <li>
                  <Link
                    href="/#faq"
                    className="hover:text-primary transition-colors"
                  >
                    Sổ tay cộng đồng &amp; Hỏi đáp
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-primary transition-colors"
                  >
                    Điều khoản &amp; Điều kiện
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-primary transition-colors"
                  >
                    Chính sách bảo mật
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth/register"
                    className="hover:text-primary transition-colors"
                  >
                    Tuyển dụng Cộng tác viên
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-foreground font-medium text-2xl">
                Kết nối với chúng tôi qua
              </h2>

              <div className="flex items-center gap-4">
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground hover:text-primary"
                >
                  <span className="sr-only">Facebook</span>
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground hover:text-primary"
                >
                  <span className="sr-only">YouTube</span>
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>

              <div className="space-y-2 text-muted-foreground text-sm">
                <p className="font-bold text-foreground">
                  {siteConfig.companyName}
                </p>
                <p>Địa chỉ: {siteConfig.address}</p>
                <p>
                  Điện thoại:{" "}
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="hover:text-primary transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-primary transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p>{siteConfig.workingHours}</p>
                <p className="pt-2 text-xs text-muted-foreground/80">
                  © {new Date().getFullYear()} {siteConfig.companyName}. All
                  rights reserved.
                </p>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block pr-4">
            <div className="relative flex items-center gap-4">
              <div className="relative transform rotate-[-8deg]">
                <div className="w-32 h-56 bg-primary rounded-[20px] p-4 flex flex-col items-center justify-center gap-2.5 shadow-2xl border border-white/20 text-white">
                  <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-md flex items-center justify-center">
                    <TrustCoWhiteMark className="w-full h-full" />
                  </div>
                  <span className="font-bold text-xl tracking-tight">
                    {siteConfig.brandName}
                  </span>
                  <span className="text-white/75 text-xs">Trust Cover</span>
                </div>
              </div>
              <div className="relative transform rotate-[8deg] translate-y-8">
                <div
                  className="w-32 h-56 rounded-[20px] p-4 flex flex-col items-center justify-center gap-2.5 shadow-2xl border-2 border-blue-400 text-white"
                  style={{ backgroundColor: "#FF6B35" }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-md flex items-center justify-center">
                    <TrustCoWhiteMark className="w-full h-full" />
                  </div>
                  <span className="font-bold text-xl tracking-tight">
                    {siteConfig.brandName}
                  </span>
                  <span className="text-white/90 text-sm font-medium">Pro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
