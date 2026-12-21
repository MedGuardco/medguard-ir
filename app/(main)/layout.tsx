"use client";

import { Suspense, type ReactNode } from "react";
import MobileNavbar from "@/components/main/MobileNavbar";
import { usePathname } from "next/navigation";

function MainLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDoctorChat = pathname.startsWith("/chat/");

  return (
    <>
      {!isDoctorChat && <MobileNavbar />}
      <main className={isDoctorChat ? "pb-0" : "pb-24"}>
        {children}
      </main>
    </>
  );
}

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense fallback={<main className="pb-24">{children}</main>}>
      <MainLayoutContent>{children}</MainLayoutContent>
    </Suspense>
  );
}
