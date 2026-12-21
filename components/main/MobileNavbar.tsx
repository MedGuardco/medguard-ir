"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Doctor01Icon,
  GridIcon,
  Home01Icon,
  Message01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const items = [
  { href: "/", label: "خانه", icon: Home01Icon },
  { href: "/doctors", label: "پزشکان", icon: Doctor01Icon },
  { href: "/categories", label: "تخصص‌ها", icon: GridIcon },
  { href: "/chats", label: "گفتگو", icon: Message01Icon },
  { href: "/profile", label: "پروفایل", icon: UserCircleIcon },
];

export default function MobileNavbar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="ناوبری اصلی"
      className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 mx-auto w-[calc(100%-2rem)] max-w-md rounded-full border border-white/70 bg-white/90 p-2 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.28)] backdrop-blur-xl dark:border-white/10 dark:bg-card/90"
    >
      <ul className="grid grid-cols-5 items-center gap-1">
        {items.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : item.href === "/chats"
                ? pathname === "/chats" || pathname.startsWith("/chat/")
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-full px-2 py-1.5 transition-all duration-200 ${
                  active
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                <HugeiconsIcon icon={item.icon} size={20} aria-hidden="true" />
                <span className="text-[10px] font-medium leading-none">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
