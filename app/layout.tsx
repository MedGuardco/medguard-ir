import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "MedGuard Demo",
  description: "MedGuard Demo",
};

const bakh = localFont({
  src: [
    {
      path: "./fonts/Yekan-Bakh-Bold.woff",
      weight: "700",

      style: "bold",
    },
    {
      path: "./fonts/Yekan-Bakh-Regular.woff",
      weight: "200",
      style: "light",
    },
    {
      path: "./fonts/Yekan-Bakh-Fat.woff",
      weight: "900",
      style: "black",
    },
    {
      path: "./fonts/Yekan-Bakh-Medium.woff",
      weight: "500",
      style: "medium",
    },
  ],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "antialiased", bakh.className)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
