// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://copy-components.example.com"),
  title: {
    default: "Copy Components",
    template: "%s · Copy Components",
  },
  description: "Copy-ready UI components across frameworks (React, Svelte, Vue).",
  applicationName: "Copy Components",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={[
          "antialiased",
          "min-h-dvh",
        ].join(" ")}
      >
        {children}
      </body>
    </html>
  );
}
