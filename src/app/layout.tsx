import type { Metadata } from "next";
import "./globals.css";
import { ReactQueryProvider } from "@/providers/query-provider";
import { AppThemeProvider } from "@/providers/theme-provider";

export const metadata: Metadata = {
  title: {
    default: "Mission Control",
    template: "%s | Mission Control",
  },
  description:
    "Enterprise execution dashboard for IT Business Enablement teams. Track tasks, reviews, blockers, and requests in one place.",
  keywords: ["IT management", "task tracking", "business enablement", "dashboard"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
      </head>
      <body>
        <AppThemeProvider>
          <ReactQueryProvider>
            {children}
          </ReactQueryProvider>
        </AppThemeProvider>
      </body>
    </html>
  );
}
