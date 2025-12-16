"use client";

import "./globals.css";
import Header from "@/components/layout/header";
import Util from "@/components/layout/util";
import { usePathname } from "next/navigation";
import { AuthProvider } from "@/hooks/useAuth";
import AuthGuard from "@/components/layout/AuthGuard";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  return (
    <html lang="ko">
      <head>
        <title>골드제이의원 관리자</title>
        <meta name="description" content="관리자 페이지" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <AuthProvider>
          {isLoginPage ? (
            children
          ) : (
            <AuthGuard>
              <div className="adm_sec">
                <div className="header_wrap">
                  <Header />
                </div>
                <div className="content_wrap">
                  <div className="content">
                    <Util />
                    {children}
                  </div>
                </div>
              </div>
            </AuthGuard>
          )}
        </AuthProvider>
      </body>
    </html>
  );
}
