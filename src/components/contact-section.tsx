"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const trustBadges = [
  "Không phí tham gia",
  "Nhận hoa hồng tức thời",
  "Hỗ trợ 24/7",
];

export function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const resetAndClose = useCallback(() => {
    setModalOpen(false);
    setSubmitted(false);
    setFullName("");
    setPhone("");
    setNote("");
  }, []);

  useEffect(() => {
    if (!modalOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        resetAndClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen, resetAndClose]);

  return (
    <section id="contact" className="py-20 lg:py-32 bg-background scroll-mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8 bg-gradient-to-br from-primary/5 via-brand-teal/10 to-brand-ocean/10 rounded-3xl p-8 sm:p-12 lg:p-16 border-2 border-primary/15">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance leading-tight text-foreground">
            Sẵn sàng chuyển đổi số cùng{" "}
            <span className="text-primary">{siteConfig.brandName}</span>?
          </h2>

          <p className="text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
            Tham gia cộng đồng hàng ngàn đại lý bảo hiểm đang phát triển mạnh mẽ
            cùng {siteConfig.companyName} với công nghệ hiện đại nhất
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              className="text-lg h-12 px-6 hover:bg-primary-hover"
              asChild
            >
              <Link href="/auth/register">
                Tham gia ngay
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="text-lg h-12 px-6 bg-transparent"
              onClick={() => setModalOpen(true)}
            >
              Liên hệ tư vấn
            </Button>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-center gap-4 sm:gap-6 text-sm text-muted-foreground">
            {trustBadges.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-border/70 grid sm:grid-cols-3 gap-4 text-left sm:text-center text-sm">
            <div className="flex sm:flex-col items-start sm:items-center gap-2.5 sm:gap-1.5">
              <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="size-4" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Địa chỉ công ty</p>
                <p className="text-muted-foreground leading-snug">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="flex sm:flex-col items-start sm:items-center gap-2.5 sm:gap-1.5">
              <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Phone className="size-4" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Số điện thoại</p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="flex sm:flex-col items-start sm:items-center gap-2.5 sm:gap-1.5">
              <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mail className="size-4" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
        >
          <div className="relative w-full max-w-md bg-card rounded-2xl border border-border shadow-2xl p-6 sm:p-8">
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Đóng hộp thoại"
              className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-brand-teal/15 text-brand-teal flex items-center justify-center">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Đã nhận thông tin tư vấn!
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Cảm ơn <strong>{fullName}</strong>. Đội ngũ chuyên viên của{" "}
                  <strong>{siteConfig.companyName}</strong> sẽ liên hệ qua số{" "}
                  <strong>{phone}</strong> trong thời gian sớm nhất.
                </p>
                <Button className="w-full" onClick={resetAndClose}>
                  Đóng
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3
                    id="consult-modal-title"
                    className="text-xl font-bold text-foreground"
                  >
                    Đăng ký tư vấn hợp tác
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {siteConfig.companyName} hỗ trợ 24/7 dành cho Đối tác &amp;
                    Cộng tác viên.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="consult-name"
                    className="block text-sm font-medium text-foreground"
                  >
                    Họ và tên <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="consult-phone"
                    className="block text-sm font-medium text-foreground"
                  >
                    Số điện thoại / Zalo{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="consult-note"
                    className="block text-sm font-medium text-foreground"
                  >
                    Nội dung cần tư vấn
                  </label>
                  <textarea
                    id="consult-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Đăng ký Cộng tác viên, sản phẩm bảo hiểm, chính sách hoa hồng..."
                    className="w-full p-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <Button type="submit" className="w-full h-10">
                  Gửi yêu cầu tư vấn
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
