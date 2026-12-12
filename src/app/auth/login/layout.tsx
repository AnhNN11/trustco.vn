import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Đăng nhập Đối tác",
  description: `Đăng nhập tài khoản đại lý và cộng tác viên bảo hiểm trên nền tảng ${siteConfig.companyName}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
