import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreePass — Bypass Government VPN Blocks",
  description: "Rotating proxy endpoints and obfuscation techniques to bypass government VPN blocks. Stay connected, stay private."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="931bba6d-6b76-4184-b2f5-2ffb07418032"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
