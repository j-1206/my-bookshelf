import Header from "@/components/Header";
import "./globals.css";

export const metadata = {
  title: {
    default: "나의 책장",
    template: "%s | 나의 책장",
  },
  description: "개별 프로젝트 과제",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}