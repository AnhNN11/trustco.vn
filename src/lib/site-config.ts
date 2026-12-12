export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brandName: "TrustCo",
  brandPrefix: "Trust",
  brandSuffix: "Co",
  companyName: "Công Ty TNHH TrustCo Việt Nam",
  companyUpperName: "CÔNG TY TNHH TRUSTCO VIỆT NAM",
  tagline: "Hệ sinh thái chuyển đổi số Insurtech cho ngành bảo hiểm Việt Nam",
  seoTitle:
    "TrustCo Việt Nam — Hệ sinh thái Insurtech AI & Big Data | Công Ty TNHH TrustCo Việt Nam",
  seoDescription:
    "Công Ty TNHH TrustCo Việt Nam cung cấp nền tảng Insurtech toàn diện cho đại lý & cộng tác viên bảo hiểm. Báo giá nhanh, cấp đơn bảo hiểm ô tô, xe máy, sức khỏe tự động 24/7, eKYC thông minh và nhận hoa hồng tức thì.",
  description:
    "TrustCo Việt Nam — Nền tảng Insurtech quản lý đại lý & cộng tác viên bảo hiểm toàn diện. Báo giá nhanh bằng AI, cấp đơn điện tử tức thì 24/7, định danh eKYC thông minh cho bảo hiểm ô tô, xe máy và sức khỏe trên mọi thiết bị.",
  address: "Thành phố Hà Nội, Việt Nam",
  email: "contact@trustco.vn",
  workingHours: "Hỗ trợ trực tuyến 24/7",
  website: "https://trustco.vn",
  social: {
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    zalo: "#contact",
  },
  appLinks: {
    ios: "#contact",
    android: "#contact",
  },
  navLinks: [
    { label: "Về chúng tôi", href: "/#hero" },
    { label: "Ưu điểm", href: "/#features" },
    { label: "Sản phẩm", href: "/#products" },
    { label: "Đối tác", href: "/#partners" },
    { label: "Hỏi đáp", href: "/#faq" },
    { label: "Liên hệ", href: "/#contact" },
  ],
  faqs: [
    {
      question:
        "Điều kiện để đăng ký trở thành Cộng tác viên bảo hiểm tại TrustCo Việt Nam là gì?",
      answer:
        "Chỉ cần là công dân Việt Nam từ đủ 18 tuổi trở lên, có Căn cước công dân (CCCD) gắn chip và tài khoản ngân hàng chính chủ. Bạn có thể đăng ký hoàn toàn miễn phí trực tuyến qua website hoặc ứng dụng TrustCo và hoàn tất định danh eKYC chỉ trong vài phút.",
    },
    {
      question: "Tham gia hệ sinh thái TrustCo có mất phí hay yêu cầu doanh số không?",
      answer:
        "Hoàn toàn miễn phí đăng ký và không yêu cầu ký quỹ hay áp đặt chỉ tiêu doanh số bắt buộc. Cộng tác viên chủ động thời gian làm việc, bán hàng linh hoạt và phát triển hệ thống đội nhóm theo năng lực của mình.",
    },
    {
      question:
        "Giấy chứng nhận bảo hiểm điện tử cấp qua TrustCo có giá trị pháp lý như bản giấy không?",
      answer:
        "Có. Theo Nghị định 67/2023/NĐ-CP của Chính phủ, Giấy chứng nhận bảo hiểm điện tử tích hợp mã QR có đầy đủ giá trị pháp lý tương đương bản giấy khi tham gia giao thông và xuất trình cho cơ quan chức năng kiểm tra.",
    },
    {
      question: "Hoa hồng bán hàng và thưởng hệ thống được chi trả như thế nào?",
      answer:
        "Ngay sau khi đơn bảo hiểm được thanh toán và cấp thành công, hoa hồng sẽ được ghi nhận tự động theo thời gian thực vào ví thu nhập của bạn. Bạn có thể rút tiền trực tiếp về tài khoản ngân hàng đã xác minh hoặc sử dụng số dư để thanh toán đơn bảo hiểm tiếp theo.",
    },
    {
      question:
        "Tôi có thể tuyển dụng và quản lý đội nhóm Cộng tác viên từ xa không?",
      answer:
        "Có. Mỗi Cộng tác viên trên nền tảng TrustCo đều được cấp mã QR và liên kết giới thiệu riêng. Bạn có thể chia sẻ trực tuyến để chiêu mộ Cộng tác viên trên toàn quốc và theo dõi doanh số, đơn tái tục, hiệu suất đội nhóm theo thời gian thực.",
    },
    {
      question:
        "Khách hàng mua bảo hiểm qua TrustCo được hỗ trợ bồi thường ra sao khi xảy ra sự cố?",
      answer:
        "TrustCo kết nối trực tiếp với các tổng công ty bảo hiểm hàng đầu tại Việt Nam (Bảo Minh, MIC, PTI, VBI, PJICO, Liberty, AAA, TCB, DBV...). Đội ngũ CSKH của Công Ty TNHH TrustCo Việt Nam luôn đồng hành hướng dẫn thủ tục giám định và bồi thường nhanh chóng 24/7.",
    },
  ] satisfies FaqItem[],
};
