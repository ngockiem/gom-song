import Image from 'next/image';
import { SITE_INFO } from '@/lib/data';

export function DemoNotice() {
  return (
    <div className="demo-notice" role="note">
      <div className="demo-notice-inner">
        <Image
          className="demo-notice-logo"
          src="/NK.svg"
          alt="NK làm web"
          width={42}
          height={20}
          priority
        />
        <p>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{' '}
          <a href={SITE_INFO.demoCreditUrl} target="_blank" rel="noopener noreferrer">
            <strong>NK làm web</strong>
          </a>
          .
        </p>
      </div>
    </div>
  );
}
