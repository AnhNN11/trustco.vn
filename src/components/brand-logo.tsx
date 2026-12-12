import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: {
    icon: "w-9 h-9",
    text: "text-xl",
    subtitle: "text-[9px]",
  },
  md: {
    icon: "w-10 h-10 lg:w-11 lg:h-11",
    text: "text-2xl",
    subtitle: "text-[10px]",
  },
  lg: {
    icon: "w-14 h-14",
    text: "text-3xl lg:text-4xl",
    subtitle: "text-xs",
  },
};

export function BrandLogo({
  size = "md",
  showSubtitle = false,
  className,
}: BrandLogoProps) {
  const styles = sizeStyles[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/images/trustco-logo-icon.jpg"
        alt={`Logo ${siteConfig.companyName}`}
        className={cn(
          styles.icon,
          "object-contain rounded-lg mix-blend-multiply shrink-0"
        )}
      />
      <span className="flex flex-col leading-none">
        <span className={cn(styles.text, "font-bold tracking-tight text-primary")}>
          {siteConfig.brandPrefix}
          <span style={{ color: "#FF6B35" }}>{siteConfig.brandSuffix}</span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              styles.subtitle,
              "font-semibold tracking-[0.18em] text-muted-foreground uppercase mt-1"
            )}
          >
            Digital Insurance
          </span>
        )}
      </span>
    </span>
  );
}

export function TrustCoWhiteMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={cn("w-10 h-10", className)}
      aria-hidden="true"
    >
      <path
        d="M32 6L12 14V30.5C12 43.8 20.4 53.6 32 58C43.6 53.6 52 43.8 52 30.5V14L32 6Z"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M21 22H43M32 22V39"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M23 39L31 46.5L46 31"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
