import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

export const dynamic = 'force-dynamic';

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Near Me Garbage",
  description: "ค้นหาถังขยะใกล้ตัวคุณ จัดการขยะอย่างถูกวิธี",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Near Me Garbage",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${poppins.variable} antialiased bg-black`} suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('app-theme') || 'theme-dark';
                if (theme === 'theme-light') {
                  document.documentElement.classList.add('theme-light');
                } else {
                  document.documentElement.classList.add('theme-dark');
                }
              } catch (e) {}
            `,
          }}
        />
        <div className="phone-frame bg-[var(--bg-main)]">
          {children}
        </div>
      </body>
    </html>
  );
}
