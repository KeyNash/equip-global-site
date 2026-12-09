import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Equip Global | Equipping followers of Jesus",
  description:
    "Equip Global's stated purpose is to help followers of Jesus grow in their understanding of God's Word and the Christian faith.",
  applicationName: "Equip Global",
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
