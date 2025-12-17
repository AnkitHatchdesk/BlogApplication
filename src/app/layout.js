"use client";

import { usePathname } from "next/navigation";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import BootstrapClient from "./Components/BootstrapClient";
import Navbar from "./Components/Navbar";
import AuthProvider from "./Components/AuthProvider/AuthProvider";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  // pages jahan navbar nahi chahiye
  const hideNavbarRoutes = ["/", "/auth/login", "/auth/register"];

  const hideNavbar = hideNavbarRoutes.includes(pathname);

  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {!hideNavbar && <Navbar />}

          <main>
            {children}
          </main>

          <BootstrapClient />
        </AuthProvider>

      </body>
    </html>
  );
}
