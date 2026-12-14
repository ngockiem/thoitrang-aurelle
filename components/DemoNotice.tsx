import Image from "next/image";

export default function DemoNotice() {
  return (
    <div className="demo-notice" role="note">
      <div className="demo-notice-inner">
        <Image
          src="/images/NK.svg"
          alt="NK làm web"
          width={42}
          height={20}
          priority
          referrerPolicy="no-referrer"
          className="demo-notice-logo"
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <a
            href="https://nklamweb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-85 transition-opacity"
          >
            <strong>NK làm web</strong>
          </a>
          .
        </span>
      </div>
    </div>
  );
}
