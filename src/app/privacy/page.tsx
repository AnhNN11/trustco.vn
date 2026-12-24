import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description: `Chính sách bảo mật và bảo vệ dữ liệu cá nhân của ${siteConfig.companyName}.`,
  alternates: {
    canonical: "/privacy",
  },
};

const collectedData = [
  {
    info: "Tên, địa chỉ và ngày sinh của Bạn",
    purpose:
      "Lưu giữ thông tin hồ sơ Đối tác nhằm phục vụ quản lý tài khoản, chi trả hoa hồng và hỗ trợ vận hành.",
  },
  {
    info: "Số điện thoại di động và địa chỉ email",
    purpose:
      "Phục vụ đăng ký tài khoản, gửi thông báo cấp đơn, chính sách, bồi thường và xác thực OTP bảo mật.",
  },
  {
    info: "Số Căn cước công dân và mã số thuế",
    purpose:
      "Thực hiện định danh điện tử (eKYC), xác minh danh tính và kê khai thuế thu nhập cá nhân theo quy định pháp luật.",
  },
  {
    info: "Thông tin tài khoản ngân hàng & thanh toán",
    purpose:
      "Xử lý thanh toán đơn bảo hiểm và thực hiện chi trả hoa hồng trực tiếp về tài khoản của Bạn.",
  },
  {
    info: "Dữ liệu thiết bị và thống kê sử dụng ứng dụng",
    purpose:
      "Phân tích ẩn danh nhằm tối ưu hiệu suất hệ thống, ngăn ngừa gian lận và nâng cao trải nghiệm người dùng.",
  },
  {
    info: "Hình ảnh hoặc video thẩm định",
    purpose:
      "Hỗ trợ thẩm định xe, hồ sơ cấp đơn vật chất xe ô tô hoặc hỗ trợ khách hàng xử lý bồi thường nhanh chóng.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-24 lg:pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto bg-card rounded-xl shadow-sm border border-border p-6 sm:p-8 lg:p-12 space-y-6">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              CHÍNH SÁCH BẢO MẬT
            </h1>

            <p className="text-muted-foreground leading-relaxed">
              Chúng tôi,{" "}
              <strong className="font-semibold text-foreground">
                {siteConfig.companyUpperName} ({siteConfig.brandName})
              </strong>
              , đánh giá cao và tôn trọng thông tin cá nhân cũng như quyền riêng
              tư của Bạn. Chính sách Bảo mật này quy định cách thức Chúng tôi
              thu thập, lưu trữ, sử dụng và bảo vệ Thông tin Cá nhân khi Bạn
              truy cập và sử dụng trang web, ứng dụng di động và các dịch vụ do{" "}
              {siteConfig.brandName} cung cấp.
            </p>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                1. BẢO VỆ QUYỀN RIÊNG TƯ CỦA NGƯỜI DƯỚI 18 TUỔI
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Nền tảng và dịch vụ của {siteConfig.brandName} dành cho cá nhân
                từ đủ 18 tuổi trở lên. Chúng tôi không cố ý thu thập thông tin
                cá nhân từ người dưới 18 tuổi khi chưa có sự đồng ý của cha mẹ
                hoặc người giám hộ hợp pháp.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-bold text-foreground">
                2. THÔNG TIN CHÚNG TÔI THU THẬP
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Chúng tôi chỉ thu thập các thông tin cần thiết để cung cấp dịch
                vụ cấp đơn bảo hiểm, xác minh đối tác và chi trả thu nhập minh
                bạch:
              </p>
              <div className="overflow-x-auto my-4">
                <table className="min-w-full border border-border border-collapse text-sm">
                  <thead className="bg-muted">
                    <tr className="border-b border-border">
                      <th className="border border-border px-4 py-3 text-left font-semibold text-foreground">
                        THÔNG TIN
                      </th>
                      <th className="border border-border px-4 py-3 text-left font-semibold text-foreground">
                        MỤC ĐÍCH SỬ DỤNG
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {collectedData.map((row) => (
                      <tr key={row.info} className="border-b border-border">
                        <td className="border border-border px-4 py-3 font-medium text-foreground align-top">
                          {row.info}
                        </td>
                        <td className="border border-border px-4 py-3 text-muted-foreground leading-relaxed">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                3. QUYỀN VÀ NGHĨA VỤ CỦA BẠN
              </h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 leading-relaxed">
                <li>
                  Được thông báo về hoạt động xử lý dữ liệu cá nhân, đồng ý hoặc
                  rút lại sự đồng ý theo quy định pháp luật.
                </li>
                <li>
                  Truy cập, xem, chỉnh sửa hoặc yêu cầu xóa Thông tin Cá nhân
                  của Bạn trong phạm vi pháp luật cho phép.
                </li>
                <li>
                  Tự bảo vệ thông tin đăng nhập, mật khẩu, mã OTP và tôn trọng
                  dữ liệu cá nhân của khách hàng cũng như người khác.
                </li>
                <li>
                  Tuân thủ quy định pháp luật Việt Nam về bảo vệ dữ liệu cá
                  nhân.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                4. BẢO MẬT DỮ LIỆU VÀ LIÊN HỆ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {siteConfig.companyName} áp dụng các biện pháp kỹ thuật mã hóa,
                phân quyền truy cập và quy trình vận hành nghiêm ngặt nhằm bảo
                vệ dữ liệu cá nhân khỏi truy cập trái phép, mất mát hoặc rò rỉ.
                Mọi câu hỏi về Chính sách Bảo mật xin vui lòng gửi về email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary hover:underline"
                >
                  {siteConfig.email}
                </a>{" "}
                hoặc liên hệ số điện thoại{" "}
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
