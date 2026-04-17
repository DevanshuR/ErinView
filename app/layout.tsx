import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata = {
  title: "Providence Capital Portfolio Operations Dashboard",
  description: "AI-enabled prototype for portfolio operations decision support."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="appShell">
          <aside className="sidebar">
            <div>
              <div className="brandLockup">
                <Image
                  src="/providence-capital-logo.svg"
                  alt="Providence Capital"
                  width={260}
                  height={60}
                  className="brandLogo"
                  priority
                />
              </div>
              <p className="brandKicker">Providence Capital</p>
              <h1 className="brandTitle">Portfolio Ops Console</h1>
              <p className="brandCopy">
                Identify issues, diagnose causes, recommend actions, and draft the narrative.
              </p>
            </div>
            <nav className="nav">
              <Link href="/">Overview</Link>
              <Link href="/ingestion">Ingestion</Link>
            </nav>
          </aside>
          <main className="mainContent">{children}</main>
        </div>
      </body>
    </html>
  );
}
