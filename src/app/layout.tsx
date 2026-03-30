import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "바른한의원 | 스마트 진료 시스템",
  description: "한의사분들을 위한 프리미엄 스마트 진료 및 클리닉 관리 솔루션",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={outfit.variable}>
        <div className="sidebar">
          <h1>BARUN CLINIC</h1>
          <nav>
            <ul className="nav-list">
              <li className="nav-item active">대시보드</li>
              <li className="nav-item">환자 관리</li>
              <li className="nav-item">진료 기록</li>
              <li className="nav-item">매출 통계</li>
              <li className="nav-item">환경 설정</li>
            </ul>
          </nav>
        </div>
        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}
