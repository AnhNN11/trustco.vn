import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: "h-9 w-auto",
  md: "h-10 lg:h-12 w-auto",
  lg: "h-14 lg:h-16 w-auto",
};

export function BrandLogo({
  size = "md",
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src="/images/trustco-logo.png"
        alt={`${siteConfig.brandName} — Trust Cover | ${siteConfig.companyName}`}
        className={cn(sizeStyles[size], "object-contain shrink-0")}
      />
    </span>
  );
}

export function TrustCoWhiteMark({ className }: { className?: string }) {
  return (
    <img
      src="/images/trustco-logo-icon.png"
      alt=""
      aria-hidden="true"
      className={cn("w-11 h-11 object-contain", className)}
    />
  );
}
