import type { Metadata } from "next";
import "./globals.css";




export const metadata: Metadata = {
  title: "Baaike",
  description: "Created with Vhonani Tech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#EAEEFE]">
        {children}</body>
    </html>
  );
}
