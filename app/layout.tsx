
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammed Irfan | Full Stack Developer",
  description:
    "Portfolio of Muhammed Irfan, Full Stack Developer specializing in MERN Stack and modern web technologies.",
  keywords: [
    "Muhammed Irfan",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
  ],
  icons: {
    icon: "/irfan.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
