import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Điều khoản & Điều kiện",
  description: `Điều khoản và điều kiện sử dụng nền tảng bảo hiểm số dành cho Đối tác của ${siteConfig.companyName}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-24 lg:pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto bg-card rounded-xl shadow-sm border border-border p-6 sm:p-8 lg:p-12 space-y-6">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              ĐIỀU KHOẢN VÀ ĐIỀU KIỆN DÀNH CHO ĐỐI TÁC
            </h1>

            <p className="text-muted-foreground leading-relaxed">
              Bằng cách tải xuống, cài đặt và/hoặc sử dụng Ứng dụng do{" "}
              <strong className="font-semibold text-foreground">
                {siteConfig.companyName} ({siteConfig.brandName})
              </strong>{" "}
              quản lý (“<strong className="font-semibold text-foreground">Ứng dụng</strong>”)
              và/hoặc sử dụng trang web (“
              <strong className="font-semibold text-foreground">Web</strong>”) và/hoặc sử dụng
              các sản phẩm, dịch vụ do {siteConfig.brandName} cung cấp (“
              <strong className="font-semibold text-foreground">Dịch vụ</strong>”), bạn đồng ý
              rằng bạn đã đọc, hiểu, chấp nhận và đồng ý bị ràng buộc bởi các
              Điều khoản và Điều kiện này cũng như Chính sách Bảo mật của Chúng
              tôi.
            </p>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                1. TỔNG QUÁT
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                a. Ứng dụng và Web là nền tảng trực tuyến đóng vai trò là phương
                tiện tìm kiếm dịch vụ và thông tin liên quan đến các sản phẩm
                bảo hiểm và các sản phẩm/dịch vụ khác mà Đối tác có thể sử dụng
                để hỗ trợ giới thiệu khách hàng có nhu cầu mua và sử dụng các
                sản phẩm/dịch vụ do các công ty bảo hiểm đối tác cung cấp.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                b. Chúng tôi có quyền bổ sung, thay đổi hoặc nâng cấp một phần
                hoặc toàn bộ hệ thống trong Ứng dụng và Web nhằm nâng cao trải
                nghiệm người dùng và chất lượng dịch vụ.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                c. Khi đăng ký làm Đối tác thông qua Web và/hoặc Ứng dụng, Bạn
                hoạt động với tư cách là Đối tác/Cộng tác viên độc lập, không
                phải là nhân viên chính thức của {siteConfig.companyName} trừ
                khi có hợp đồng lao động bằng văn bản riêng biệt.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                2. ĐIỀU KHOẢN SỬ DỤNG ỨNG DỤNG
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                a. Bạn tuyên bố và bảo đảm rằng Bạn là công dân Việt Nam từ đủ
                18 tuổi trở lên, có đầy đủ năng lực hành vi dân sự theo quy định
                của pháp luật Việt Nam để ký kết và thực hiện thỏa thuận này.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                b. Bạn cam kết cung cấp thông tin cá nhân, giấy tờ định danh
                (CCCD gắn chip), thông tin tài khoản ngân hàng và mã số thuế
                chính xác, đầy đủ và cập nhật kịp thời khi có thay đổi.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                c. Bạn chịu hoàn toàn trách nhiệm bảo mật thông tin đăng nhập,
                mật khẩu và mã OTP của tài khoản cá nhân, không chuyển nhượng
                hoặc ủy quyền trái phép cho bên thứ ba.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                3. TRÁCH NHIỆM CỦA ĐỐI TÁC
              </h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 leading-relaxed">
                <li>
                  Tuân thủ đầy đủ quy định pháp luật hiện hành về kinh doanh bảo
                  hiểm, phòng chống rửa tiền và quy tắc ứng xử đối tác của{" "}
                  {siteConfig.brandName}.
                </li>
                <li>
                  Tư vấn trung thực, rõ ràng, chính xác về quyền lợi, điều khoản
                  loại trừ và phí bảo hiểm cho khách hàng.
                </li>
                <li>
                  Đảm bảo đã nhận được sự đồng ý hợp pháp của khách hàng trước
                  khi cung cấp thông tin cá nhân của khách hàng lên hệ thống để
                  cấp đơn bảo hiểm.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                4. THANH TOÁN VÀ CHI TRẢ THU NHẬP
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                a. Việc cấp đơn bảo hiểm qua hệ thống chỉ được coi là hoàn tất
                sau khi phí bảo hiểm được thanh toán thành công thông qua các
                kênh thanh toán hợp lệ tích hợp trên nền tảng{" "}
                {siteConfig.brandName}.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                b. Hoa hồng và các khoản thưởng hệ thống được ghi nhận tự động
                minh bạch trên tài khoản Đối tác. Sau khi hoàn tất xác minh định
                danh (eKYC) và thông tin ngân hàng chính chủ, Đối tác có thể rút
                thu nhập trực tiếp về tài khoản ngân hàng theo chính sách hiện
                hành của {siteConfig.companyName}.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                5. LIÊN HỆ VÀ GIẢI QUYẾT TRANH CHẤP
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Điều khoản và Điều kiện này được điều chỉnh bởi pháp luật nước
                Cộng hòa Xã hội Chủ nghĩa Việt Nam. Mọi thắc mắc hoặc yêu cầu hỗ
                trợ vui lòng liên hệ{" "}
                <strong className="font-semibold text-foreground">
                  {siteConfig.companyName}
                </strong>{" "}
                qua email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary hover:underline"
                >
                  {siteConfig.email}
                </a>{" "}
                hoặc số điện thoại{" "}
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-primary hover:underline"
                >
                  {siteConfig.phone}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
