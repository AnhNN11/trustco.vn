import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Đăng ký Cộng tác viên",
  description: `Đăng ký miễn phí trở thành Cộng tác viên bảo hiểm cùng ${siteConfig.companyName}. Cấp đơn 24/7, nhận hoa hồng tức thì.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
