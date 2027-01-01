import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PSM AI Company | Corporate Command Centre",
  description: "A human-governed AI-assisted corporate operating system."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
