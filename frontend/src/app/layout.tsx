import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const viewport: Viewport = {
  themeColor: "#7F1D1D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Lịch Việt & Gia Lễ – Lịch Âm Hôm Nay, Lịch Vạn Niên 2026, Xem Ngày Tốt & Văn Khấn",
  description:
    "Ứng dụng Lịch Vạn Niên Việt Nam, xem ngày tốt xấu theo tuổi, phong thủy, thước Lỗ Ban 3 loại, văn khấn cổ truyền và 240 bài Phong Tục 3 miền.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  openGraph: {
    title: "Lịch Việt & Gia Lễ – Lịch Vạn Niên, Xem Ngày Tốt & Văn Khấn A4",
    description:
      "Tra cứu Lịch Âm Dương chuẩn thiên văn, Xem Ngày Tốt 16 việc đại sự, 88 Văn Khấn Cổ, In Sớ A4 3 miền và 240 bài Phong Tục Việt Nam.",
    type: "website",
    locale: "vi_VN",
    images: [{ url: "/og-cover.png", width: 1200, height: 630, alt: "Lịch Việt & Gia Lễ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lịch Việt & Gia Lễ – Lịch Vạn Niên & Văn Khấn Cổ Truyền",
    description: "Lịch Âm Hôm Nay, Xem Ngày Tốt, In Sớ A4 3 Miền & Trợ Lý AI Gia Lễ.",
    images: ["/og-cover.png"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Lịch Việt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-ui-skin="traditional" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('lv_splash_seen')==='1'){document.documentElement.classList.add('lv-splash-done');}}catch(e){}`,
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `#lv-boot-cover{position:fixed;inset:0;z-index:99;background:radial-gradient(circle at 50% 38%,#991B1B 0%,#6D1212 52%,#3B0909 100%);pointer-events:none;}html.lv-splash-done #lv-boot-cover{display:none!important;}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div id="lv-boot-cover" aria-hidden="true" />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
