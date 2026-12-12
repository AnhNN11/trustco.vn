import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    title: "Bảo hiểm TNDS bắt buộc Xe máy",
    image: "/images/bao-hiem-tnds-xe-may.jpg",
    featured: true,
    description:
      "Giấy chứng nhận điện tử hợp lệ toàn quốc theo Nghị định 67/2023/NĐ-CP, lưu trữ tiện lợi ngay trên điện thoại.",
    highlights: ["Cấp đơn trong 60 giây", "Hiệu lực điện tử tích hợp QR"],
  },
  {
    title: "Bảo hiểm TNDS bắt buộc Xe Ô tô",
    image: "/images/bao-hiem-tnds-oto.jpg",
    featured: true,
    description:
      "Báo giá tự động theo số chỗ ngồi và mục đích kinh doanh, cấp giấy chứng nhận tức thì 24/7.",
    highlights: ["Quyền lợi bồi thường cao", "Đa dạng hãng bảo hiểm uy tín"],
  },
  {
    title: "Bảo hiểm Vật chất Xe Ô tô",
    image: "/images/bao-hiem-vcx-oto.jpg",
    featured: false,
    description:
      "Bảo vệ toàn diện thân vỏ, thủy kích, mất cắp bộ phận cùng mạng lưới gara chính hãng liên kết toàn quốc.",
    highlights: ["Thẩm định ảnh trực tuyến", "Cứu hộ & sửa chữa chính hãng"],
  },
  {
    title: "Bảo hiểm tai nạn, sức khoẻ Con Người",
    image: "/images/bao-hiem-suc-khoe.jpg",
    featured: true,
    description:
      "Gói bảo vệ linh hoạt cho cá nhân và gia đình, hỗ trợ bảo lãnh viện phí tại hàng trăm bệnh viện lớn.",
    highlights: ["Bảo lãnh viện phí nhanh", "Quyền lợi nội & ngoại trú"],
  },
];

export function ProductsSection() {
  return (
    <section
      id="products"
      className="py-20 lg:py-32 bg-muted/30 scroll-mt-20"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            Danh mục giải pháp
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance text-foreground">
            Sản phẩm bảo hiểm
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Danh mục sản phẩm thiết yếu, minh bạch quyền lợi và cấp đơn điện tử
            tức thì trên nền tảng TrustCo Việt Nam
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <Link key={product.title} href="/auth/register" className="block">
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group bg-card overflow-hidden p-0 gap-0">
                <div className="relative">
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {product.featured && (
                    <div className="absolute top-3 right-3">
                      <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
                        Nổi bật
                      </span>
                    </div>
                  )}
                </div>
                <CardContent className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-foreground/85"
                        >
                          <Check className="size-3.5 text-primary shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-border/70 flex items-center justify-between text-sm font-semibold text-primary">
                    <span>Cấp đơn &amp; Báo giá</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
