
import "./globals.css";  

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "./providers";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Personal Web — Demo",
  description: "โครงสร้างตัวอย่างสำหรับงาน Personal Website (Next.js App Router)",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="th">
      <body className="antialiased"> {/* แนะนำให้ใส่ antialiased เพื่อให้ฟอนต์สวยขึ้น */}
        <Providers>
          <Navbar />

          <main className="site-content">
            {children}
          </main>

          <footer className="site-footer">
            <p>
              © {new Date().getFullYear()} Your Name — Advanced Web Development
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}