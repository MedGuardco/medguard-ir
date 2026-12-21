"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Doctor01FreeIcons,
  Doctor01Icon,
  FileTextIcon,
  MedicalFileIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Input } from "@/components/ui/input";
import { chatPreviews } from "@/lib/chat-data";
import { doctors, getSpecialtyName } from "@/lib/medical-data";

type ChatFilter = "all" | "unread";

function getStatusStyle(status: string) {
  if (status === "نیازمند پاسخ") {
    return "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
  }
  if (status === "تکمیل‌شده") {
    return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300";
  }
  return "bg-primary/10 text-primary";
}

export default function ChatsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ChatFilter>("all");
  const rows = useMemo(
    () =>
      doctors.flatMap((doctor) => {
        const preview = chatPreviews[doctor.id];
        return preview ? [{ doctor, preview }] : [];
      }),
    [],
  );

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredChats = useMemo(
    () =>
      rows.filter(({ doctor, preview }) => {
        const matchesFilter = filter === "all" || preview.unread > 0;
        const searchableValues = [
          doctor.name,
          doctor.city,
          getSpecialtyName(doctor.specialtyId),
          preview.caseTitle,
          preview.caseNumber,
          ...preview.documents.map((document) => document.name),
        ];
        const matchesQuery =
          !normalizedQuery
          || searchableValues.some((value) =>
            value.toLocaleLowerCase().includes(normalizedQuery),
          );

        return matchesFilter && matchesQuery;
      }),
    [filter, normalizedQuery, rows],
  );
  const casesInProgress = rows.filter(
    ({ preview }) => preview.status === "در حال پیگیری",
  ).length;
  const unreadCount = rows.filter(({ preview }) => preview.unread > 0).length;
  const documentsCount = rows.reduce(
    (total, { preview }) => total + preview.documents.length,
    0,
  );

  return (
    <div
      className="mx-auto min-h-[calc(100dvh-6rem)] w-full max-w-md space-y-5 p-4 pb-10"
      dir="rtl"
    >
      <header className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-br from-[#1267c5] via-[#2589dc] to-[#58aee6] p-5 text-white shadow-[0_20px_48px_-26px_rgba(14,86,158,0.55)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-16 -z-10 size-48 rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -bottom-20 -z-10 size-48 rounded-full bg-cyan-100/10 blur-3xl"
        />
        <div className="relative flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner shadow-white/10">
            <HugeiconsIcon icon={MedicalFileIcon} size={24} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white/75">
              پرونده‌های درمانی شما
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              پرونده و گفت‌وگوها
            </h1>
            <p className="mt-1 text-xs leading-5 text-white/80">
              پیگیری‌های پزشکی، پزشکان و مدارک مرتبط را یک‌جا مدیریت کنید.
            </p>
          </div>
          <span className="hidden rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs">
            {rows.length.toLocaleString("fa-IR")} پرونده
          </span>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3 px-1">
          <div>
            <h2 className="text-lg font-bold">پرونده‌های پزشکی</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              هر پرونده شامل پزشک، آخرین پیگیری و مدارک مرتبط است.
            </p>
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            {filteredChats.length.toLocaleString("fa-IR")} مورد
          </span>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-border/70 bg-card p-3">
          <div className="relative min-w-0 flex-1">
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جستجو در پزشک، پرونده یا نام مدرک..."
              aria-label="جستجو در پرونده‌ها و مدارک"
              className="h-11 border-border/70 bg-background pr-10"
            />
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              همه پرونده‌ها
            </button>
            <button
              type="button"
              aria-pressed={filter === "unread"}
              onClick={() => setFilter("unread")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === "unread"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              نیازمند پیگیری
              <span className="tabular-nums">
                {unreadCount.toLocaleString("fa-IR")}
              </span>
            </button>
          </div>
        </div>

        {filteredChats.length ? (
          <ul className="grid gap-3">
            {filteredChats.map(({ doctor, preview }) => {
              return (
                <li key={doctor.id}>
                  <Link
                    href={`/chat/${doctor.id}`}
                    className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md hover:shadow-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                  >
                    <div className="flex items-start gap-3">
                      <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-sm font-bold text-primary">
                        <HugeiconsIcon icon={Doctor01FreeIcons} />
                        {preview.unread > 0 && (
                          <span className="absolute -left-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-card bg-primary text-[9px] font-bold text-white">
                            {preview.unread.toLocaleString("fa-IR")}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="truncate text-sm font-bold">
                            {doctor.name}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(preview.status)}`}
                          >
                            {preview.status}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {getSpecialtyName(doctor.specialtyId)} · {doctor.city}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl bg-muted/50 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                            <HugeiconsIcon icon={MedicalFileIcon} size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold">
                              {preview.caseTitle}
                            </p>
                            <p className="mt-0.5 text-[10px] text-muted-foreground">
                              کد پرونده: {preview.caseNumber}
                            </p>
                          </div>
                        </div>
                        <time className="shrink-0 text-[10px] text-muted-foreground">
                          {preview.time}
                        </time>
                      </div>
                      <p
                        className={`mt-3 border-t border-border/60 pt-2.5 text-xs leading-5 ${
                          preview.unread
                            ? "font-medium text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {preview.preview}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-muted-foreground">
                          مدارک پرونده
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {preview.documents.length
                            ? `${preview.documents.length.toLocaleString("fa-IR")} فایل`
                            : "بدون مدرک"}
                        </span>
                      </div>
                      {preview.documents.length ? (
                        <ul className="flex flex-wrap gap-2">
                          {preview.documents.map((document) => (
                            <li
                              key={document.name}
                              className="inline-flex max-w-full items-center gap-2 rounded-xl border border-border/70 bg-background px-2.5 py-2"
                            >
                              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <HugeiconsIcon icon={FileTextIcon} size={15} />
                              </span>
                              <span className="min-w-0">
                                <span className="block max-w-40 truncate text-[10px] font-medium">
                                  {document.name}
                                </span>
                                <span className="mt-0.5 block text-[9px] text-muted-foreground">
                                  {document.type} · {document.date}
                                </span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="rounded-xl border border-dashed border-border px-3 py-2 text-[10px] text-muted-foreground">
                          مدرکی برای این پرونده ثبت نشده است.
                        </p>
                      )}
                    </div>

                    <span className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs font-semibold text-primary">
                      مشاهده گفت‌وگو و پرونده
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:-translate-x-1"
                      >
                        ←
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rounded-3xl border border-border/70 bg-card px-5 py-14 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <HugeiconsIcon icon={Doctor01Icon} size={22} />
            </span>
            <p className="mt-4 text-sm font-semibold">پرونده‌ای پیدا نشد</p>
            <p className="mt-1 text-xs text-muted-foreground">
              عبارت جستجو را تغییر دهید یا فیلتر دیگری انتخاب کنید.
            </p>
          </div>
        )}
      </section>

      <p className="px-3 text-center text-[11px] leading-5 text-muted-foreground">
        {casesInProgress.toLocaleString("fa-IR")} پرونده در جریان ·{" "}
        {documentsCount.toLocaleString("fa-IR")} مدرک در نمونه گفتگوها
      </p>
    </div>
  );
}
