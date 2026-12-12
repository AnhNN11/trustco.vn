import { CheckCircle, CreditCard, FileCheck2, UserPlus } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Đăng ký & eKYC miễn phí",
    description:
      "Tạo tài khoản Cộng tác viên chỉ với số điện thoại và xác thực CCCD gắn chip nhanh chóng trong 1 phút.",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "Chọn sản phẩm & báo giá AI",
    description:
      "So sánh quyền lợi và nhận báo giá tự động từ các công ty bảo hiểm hàng đầu theo nhu cầu khách hàng.",
  },
  {
    step: "03",
    icon: CreditCard,
    title: "Thanh toán & cấp đơn 24/7",
    description:
      "Thanh toán trực tuyến an toàn và nhận Giấy chứng nhận bảo hiểm điện tử hợp lệ ngay sau 1–3 phút.",
  },
  {
    step: "04",
    icon: CheckCircle,
    title: "Nhận hoa hồng tức thì",
    description:
      "Hoa hồng tự động cộng về ví thu nhập và rút trực tiếp về tài khoản ngân hàng bất cứ lúc nào.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-background scroll-mt-20 border-t border-border/60"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            Bắt đầu dễ dàng
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance text-foreground">
            Quy trình cấp đơn tự động chỉ với{" "}
            <span className="text-primary">4 bước</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Tối giản mọi thủ tục giấy tờ — hoàn tất từ đăng ký đối tác đến nhận
            hoa hồng ngay trên điện thoại hoặc máy tính
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-card rounded-2xl border-2 border-border p-6 lg:p-7 hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="size-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-primary/15 group-hover:text-primary/25 transition-colors">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
