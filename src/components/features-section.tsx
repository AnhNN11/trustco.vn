import {
  FileText,
  History,
  QrCode,
  Shield,
  UserCheck,
  Wallet,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: FileText,
    title: "Miễn phí đăng ký",
    description:
      "Chỉ cần là công dân Việt Nam từ 18 tuổi trở lên, có CCCD gắn chip, có mong muốn tham gia BÁN HÀNG và PHÁT TRIỂN HỆ THỐNG để gia tăng thu nhập cùng TrustCo.",
  },
  {
    icon: Shield,
    title: "Cấp đơn tự động",
    description:
      "Hệ thống cấp đơn và trả đơn TỰ ĐỘNG 24/7 giúp cho Cộng tác viên cấp đơn bảo hiểm chỉ với vài thao tác đơn giản trong 1-3 phút.",
  },
  {
    icon: UserCheck,
    title: "Nhận hoa hồng tức thì",
    description:
      "Cộng tác viên được ghi nhận hoa hồng tức thì và có thể RÚT TIỀN NGAY về tài khoản ngân hàng của mình hoặc dùng số dư thu nhập để thanh toán cho đơn bảo hiểm tiếp theo.",
  },
  {
    icon: QrCode,
    title: "Tuyển dụng nhanh",
    description:
      "Rất dễ dàng để bạn giới thiệu và tuyển dụng thêm người khác tham gia vào hệ thống của mình thông qua mã QRcode. Điều này giúp bạn có thể ngồi ở nhà nhưng vẫn có thể chiêu mộ được những Cộng tác viên tuyến dưới trên khắp mọi miền.",
  },
  {
    icon: Wallet,
    title: "Quản lý thông minh",
    description:
      "TrustCo giúp bạn quản lý chi tiết từng đơn hàng, từng khách hàng, từng đơn tái tục bảo hiểm cho đến các thông số chi tiết của từng Cộng tác viên tuyến dưới hay đội nhóm của bạn theo thời gian thực, mọi lúc, mọi nơi qua app hay website.",
  },
  {
    icon: History,
    title: "Chi trả thu nhập trọn đời",
    description:
      "TrustCo dành ra 10% hoa hồng của mỗi đơn hàng để chia đều cho tất cả các Cộng tác viên trong hệ thống (Thưởng Cộng Đồng). Đặc biệt, TrustCo còn chi trả VĨNH VIỄN 12% tổng hoa hồng của Nhóm con cho người đồng cấp Founder (Thưởng Đồng Cấp).",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-card scroll-mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            Ưu điểm nổi bật
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance text-foreground">
            Hệ sinh thái số ưu việt,
            <span className="text-primary"> toàn diện</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Phục vụ Cộng tác viên Bảo hiểm trên toàn quốc cùng Công Ty TNHH
            TrustCo Việt Nam
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group bg-card py-0"
              >
                <CardContent className="p-6 lg:p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Icon className="size-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
