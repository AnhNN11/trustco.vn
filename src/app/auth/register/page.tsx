"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, Phone, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/lib/site-config";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [accepted, setAccepted] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-background subtle-pattern flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex justify-center">
            <BrandLogo size="lg" showSubtitle />
          </Link>
          <p className="text-sm text-muted-foreground">
            {siteConfig.companyName}
          </p>
        </div>

        <Card className="border-2 shadow-lg py-0">
          <CardContent className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle2 className="size-8" />
                </div>
                <h1 className="text-xl font-bold text-foreground">
                  Đăng ký Cộng tác viên thành công!
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Chào mừng <strong>{fullName}</strong> gia nhập hệ sinh thái{" "}
                  <strong>{siteConfig.companyName}</strong>. Chúng tôi sẽ gửi
                  hướng dẫn xác thực eKYC và kích hoạt tài khoản tới số{" "}
                  <strong>{phone}</strong>.
                </p>
                <div className="flex flex-col gap-2 pt-2">
                  <Button asChild className="w-full">
                    <Link href="/">Quay về trang chủ</Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/auth/login">Đi tới trang đăng nhập</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    Đăng ký Cộng tác viên
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    Miễn phí 100% — Cấp đơn tự động 24/7, nhận hoa hồng tức thì
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-name"
                    className="block text-sm font-medium text-foreground"
                  >
                    Họ và tên <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <User className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-phone"
                    className="block text-sm font-medium text-foreground"
                  >
                    Số điện thoại <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@domain.vn"
                      className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-ref"
                    className="block text-sm font-medium text-foreground"
                  >
                    Mã giới thiệu (nếu có)
                  </label>
                  <div className="relative">
                    <Users className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-ref"
                      type="text"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      placeholder="Nhập mã giới thiệu"
                      className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={accepted}
                    onChange={(e) => setAccepted(e.target.checked)}
                    className="mt-0.5 rounded border-input accent-primary"
                  />
                  <span>
                    Tôi xác nhận đủ 18 tuổi và đồng ý với{" "}
                    <Link
                      href="/terms"
                      className="text-primary hover:underline font-medium"
                    >
                      Điều khoản &amp; Điều kiện
                    </Link>{" "}
                    cùng{" "}
                    <Link
                      href="/privacy"
                      className="text-primary hover:underline font-medium"
                    >
                      Chính sách bảo mật
                    </Link>{" "}
                    của {siteConfig.companyName}.
                  </span>
                </label>

                <Button type="submit" className="w-full h-10 text-base">
                  Tham gia ngay
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Đã có tài khoản?{" "}
                  <Link
                    href="/auth/login"
                    className="text-primary font-medium hover:underline"
                  >
                    Đăng nhập
                  </Link>
                </p>
              </form>
            )}
          </CardContent>
        </Card>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="size-4" />
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}
