import type { Metadata } from 'next';
import '@fontsource-variable/nunito-sans';
import '@fontsource-variable/nunito-sans/wght-italic.css';
import './globals.css';

export const metadata: Metadata = { title: 'Bảo tàng Bye Bye | Lăng kính thời gian', description: 'Tám khung ảnh, tám dấu ấn lịch sử và văn hóa Việt Nam. Khi nói lời tạm biệt lại chính là lời gặp lại.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
