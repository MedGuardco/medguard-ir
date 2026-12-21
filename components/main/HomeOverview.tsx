import Link from "next/link";
import { MedicalFileIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Categories from "@/components/main/Categories";
import TopDoctors from "@/components/main/TopDoctors";

export default function HomeOverview() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <Categories />
      <section className="relative isolate mx-4 mb-6 overflow-hidden rounded-[1.75rem] border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-cyan-50 p-4 shadow-[0_12px_32px_-24px_rgba(14,86,158,0.45)] sm:flex sm:items-center sm:justify-between sm:gap-5 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-14 -z-10 size-36 rounded-full border-[18px] border-primary/[0.04]"
        />
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-sky-500 text-white shadow-md shadow-primary/20">
            <HugeiconsIcon icon={MedicalFileIcon} size={23} />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-bold tracking-tight sm:text-base">
              پرونده سلامت همراه شماست
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              سوابق پزشکی و اطلاعات ضروری خود را در یک‌جا مدیریت کنید.
            </p>
          </div>
        </div>
        <Link
          href="/profile"
          className="mt-4 inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground  shadow-primary/20 transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 sm:mt-0 sm:w-auto sm:shrink-0"
        >
          <span>مشاهده پرونده سلامت</span>
          <span aria-hidden="true" className="text-sm">
            ←
          </span>
        </Link>
      </section>
      <TopDoctors />
    </div>
  );
}
