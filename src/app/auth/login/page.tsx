"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/lib/site-config";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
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
                <div className="w-14 h-14 mx-auto rounded-full bg-brand-teal/15 text-brand-teal flex items-center justify-center">
                  <CheckCircle2 className="size-8" />
                </div>
                <h1 className="text-xl font-bold text-foreground">
                  Yêu cầu đăng nhập đã được ghi nhận
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Tài khoản <strong>{phone}</strong> sẵn sàng kết nối với cổng
                  API hệ thống đại lý của {siteConfig.companyName}.
                </p>
                <div className="flex flex-col gap-2 pt-2">
                  <Button asChild className="w-full">
                    <Link href="/">Quay về trang chủ</Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => setSubmitted(false)}
                  >
                    Thử tài khoản khác
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    Đăng nhập Đối tác
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    Truy cập hệ thống cấp đơn &amp; quản lý hoa hồng{" "}
                    {siteConfig.brandName}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="login-phone"
                    className="block text-sm font-medium text-foreground"
                  >
                    Số điện thoại
                  </label>
                  <div className="relative">
                    <Phone className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-phone"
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
                    htmlFor="login-password"
                    className="block text-sm font-medium text-foreground"
                  >
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <Lock className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Nhập mật khẩu"
                      className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-10 text-base">
                  Đăng nhập
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Chưa có tài khoản Đối tác?{" "}
                  <Link
                    href="/auth/register"
                    className="text-primary font-medium hover:underline"
                  >
                    Tham gia ngay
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
