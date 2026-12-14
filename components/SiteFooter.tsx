import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-warm-ivory border-t border-outline">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-section-sm">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-outline">
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="font-display text-headline-md tracking-[0.22em] text-deep-charcoal uppercase inline-block"
            >
              AURELLE
            </Link>
            <p className="font-body text-body-md text-on-surface-muted max-w-xs">
              Trang phục thiết kế hiện đại, thanh lịch và bền vững dành cho phụ nữ Việt Nam đương đại.
            </p>
            <p className="font-body text-body-sm text-on-surface-muted">
              © 2026 AURELLE Studio. Bảo lưu mọi quyền.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
              Dịch Vụ Khách Hàng
            </h3>
            <ul className="space-y-2.5 font-body text-body-sm text-on-surface-muted">
              <li>
                <Link href="/order-tracking" className="hover:text-primary transition-colors">
                  Theo Dõi Đơn Hàng
                </Link>
              </li>
              <li>
                <Link href="/products/signature-wool-coat" className="hover:text-primary transition-colors">
                  Bảng Quy Đổi Kích Cỡ
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-primary transition-colors">
                  Hướng Dẫn Bảo Quản
                </Link>
              </li>
              <li>
                <Link href="/order-email" className="hover:text-primary transition-colors">
                  Mẫu Email Xác Nhận
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-primary transition-colors">
                  Câu Hỏi Thường Gặp
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
              Về AURELLE
            </h3>
            <ul className="space-y-2.5 font-body text-body-sm text-on-surface-muted">
              <li>
                <Link href="/#philosophy" className="hover:text-primary transition-colors">
                  Triết Lý Thương Hiệu
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-primary transition-colors">
                  Bộ Sưu Tập 2026
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="hover:text-primary transition-colors">
                  Gợi Ý Phối Đồ
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-primary transition-colors">
                  Tất Cả Thiết Kế
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
              Mua Sắm Bảo Mật
            </h3>
            <ul className="space-y-2.5 font-body text-body-sm text-on-surface-muted">
              <li>
                <Link href="/cart" className="hover:text-primary transition-colors">
                  Giỏ Hàng
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-primary transition-colors">
                  Thanh Toán Bảo Mật
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-primary transition-colors">
                  Tài Khoản Thành Viên
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
              Kết Nối
            </h3>
            <ul className="space-y-2.5 font-body text-body-sm text-on-surface-muted">
              <li>
                <a href="#top" className="hover:text-primary transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-primary transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary transition-colors">
                  Đăng Nhập Atelier
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-on-surface-muted">
          <p>Showroom Sài Gòn: 42 Đồng Khởi, Quận 1 · Hà Nội: 18 Tràng Tiền, Hoàn Kiếm</p>
          <p>Hotline: 1900 6889 · atelier@aurelle.vn</p>
        </div>
      </div>
    </footer>
  );
}
