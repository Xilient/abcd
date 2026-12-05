import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ระบบลงทะเบียนกิจกรรมที่มีที่นั่งจำกัด",
  description:
    "ลงทะเบียนเข้าร่วม workshop และการบรรยายพิเศษที่มีที่นั่งจำกัด! พร้อมคิวสำรองอัตโนมัติ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
