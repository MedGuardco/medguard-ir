"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "../ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import { Notification, User, Search } from "@hugeicons/core-free-icons";
import { doctors, getSpecialtyName, specialties } from "@/lib/medical-data";

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export default function HeadBar() {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [userName] = useState("نیما نیک‌عمل");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "appointment-reminder",
      title: "یادآوری نوبت",
      body: "برای مشاهده نوبت‌های خود به بخش گفتگوها سر بزنید.",
      createdAt: "",
      read: false,
    },
    {
      id: "health-record",
      title: "پرونده سلامت",
      body: "اطلاعات سلامت خود را به‌روز نگه دارید.",
      createdAt: "",
      read: true,
    },
  ]);

  function toggleNotifications() {
    setNotificationsOpen((open) => !open);
  }

  function markNotificationAsRead(id: string) {
    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (normalizedQuery.length < 3) {
      return { specialties: [], doctors: [] };
    }

    const matchingSpecialties = specialties
      .filter(
        (specialty) =>
          specialty.name.toLocaleLowerCase().includes(normalizedQuery) ||
          specialty.description.toLocaleLowerCase().includes(normalizedQuery),
      )
      .slice(0, 4);
    const matchingDoctors = doctors
      .filter(
        (doctor) =>
          doctor.name.toLocaleLowerCase().includes(normalizedQuery) ||
          doctor.city.toLocaleLowerCase().includes(normalizedQuery) ||
          getSpecialtyName(doctor.specialtyId)
            .toLocaleLowerCase()
            .includes(normalizedQuery),
      )
      .slice(0, 4);

    return { specialties: matchingSpecialties, doctors: matchingDoctors };
  }, [query]);

  return (
    <header className="relative isolate z-20 w-full rounded-b-[2rem] bg-gradient-to-br from-[#1267c5] via-[#2589dc] to-[#45a8e8] px-5 pb-6 pt-8 text-white shadow-[0_16px_40px_-24px_rgba(14,86,158,0.7)]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-b-[2rem]">
        <div
          aria-hidden="true"
          className="absolute -left-16 -top-24 size-72 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -left-3 -top-12 size-48 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 top-20 size-48 rounded-full bg-cyan-200/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.18),transparent_30%),linear-gradient(145deg,transparent_45%,rgba(9,65,136,0.18))]"
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-inner shadow-white/10 backdrop-blur-md">
            <HugeiconsIcon icon={User} size={24} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-lg font-bold tracking-tight">
              {userName || "خوش آمدید"}
            </p>
            <p className="mt-1 text-xs leading-5 text-white/75">
              خوش آمدی امروز به چه خدماتی نیاز داری؟
            </p>
          </div>
        </div>
        <Button
          aria-label="اعلان‌ها"
          aria-expanded={notificationsOpen}
          aria-controls="home-notifications"
          variant="outline"
          size="icon-lg"
          onClick={toggleNotifications}
          className="ml-1 shrink-0 rounded-2xl border-white/20 bg-white/10 text-white shadow-none backdrop-blur-md hover:bg-white/20 hover:text-white"
        >
          <HugeiconsIcon icon={Notification} size={21} />
        </Button>
      </div>
      {notificationsOpen && (
        <section
          id="home-notifications"
          aria-label="اعلان‌های شما"
          className="absolute left-4 right-4 top-24 z-40 max-h-[min(60vh,24rem)] overflow-y-auto rounded-2xl border border-white/70 bg-white p-3 text-slate-900 shadow-xl sm:left-auto sm:right-5 sm:w-96"
          dir="rtl"
        >
          <div className="flex items-center justify-between gap-3 px-1 pb-2">
            <h2 className="text-sm font-bold">اعلان‌ها</h2>
            <button
              type="button"
              onClick={() => setNotificationsOpen(false)}
              className="rounded-full px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"
            >
              بستن
            </button>
          </div>
          {notifications.length ? (
            <ul className="divide-y divide-slate-100">
              {notifications.map((item) => (
                <li key={item.id} className="flex items-start gap-3 py-3">
                  <span
                    className={`mt-1 size-2 shrink-0 rounded-full ${
                      item.read ? "bg-slate-300" : "bg-primary"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold">{item.title}</p>
                    {item.body && (
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.body}
                      </p>
                    )}
                    {item.createdAt && (
                      <time className="mt-1 block text-[10px] text-slate-400">
                        {new Date(item.createdAt).toLocaleString("fa-IR")}
                      </time>
                    )}
                  </div>
                  {!item.read && (
                    <button
                      type="button"
                      onClick={() => void markNotificationAsRead(item.id)}
                      className="shrink-0 text-[10px] font-medium text-primary"
                    >
                      خواندم
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-center text-xs text-slate-500">
              اعلانی برای نمایش وجود ندارد.
            </p>
          )}
        </section>
      )}
      <div className="relative z-30 mx-auto mt-6 w-full max-w-5xl">
        <InputGroup className="h-12 w-full rounded-2xl border border-white/60 bg-white/95 shadow-[0_8px_24px_-12px_rgba(5,44,95,0.55)] ring-1 ring-black/[0.03] transition focus-within:ring-2 focus-within:ring-white/60">
          <InputGroupInput
            aria-label="جستجوی پزشک یا تخصص"
            aria-expanded={searchOpen}
            aria-controls="home-search-results"
            className="text-sm text-slate-800"
            placeholder="جستجوی پزشک، تخصص یا خدمت..."
            value={query}
            onFocus={() => setSearchOpen(true)}
            onClick={() => setSearchOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setSearchOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSearchOpen(false);
            }}
          />
          <InputGroupAddon className="text-primary">
            <HugeiconsIcon icon={Search} size={19} />
          </InputGroupAddon>
        </InputGroup>

        {searchOpen && (
          <div
            id="home-search-results"
            role="region"
            aria-label="نتایج جستجو"
            className="absolute hide-scroll inset-x-0 top-[calc(100%+0.5rem)] max-h-[min(70vh,28rem)] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-2 text-slate-900 shadow-[0_18px_48px_-18px_rgba(15,23,42,0.35)]"
            dir="rtl"
          >
            <div className="flex items-center justify-between px-3 py-2">
              <p className="text-xs font-semibold text-slate-500">
                نتایج جستجو
              </p>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full px-2 py-1 text-xs text-slate-500 transition hover:bg-slate-100"
              >
                بستن
              </button>
            </div>

            {results.specialties.length > 0 && (
              <section aria-labelledby="search-specialties-heading" className="hide-scroll">
                <h2
                  id="search-specialties-heading"
                  className="px-3 pb-1 pt-2 text-[11px] font-bold text-primary"
                >
                  تخصص‌ها
                </h2>
                <ul>
                  {results.specialties.map((specialty) => (
                    <li key={specialty.id}>
                      <Link
                        href={`/doctors?specialty=${specialty.id}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition hover:bg-primary/[0.06]"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium">
                            {specialty.name}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                            {specialty.description}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm text-primary"
                        >
                          +
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.doctors.length > 0 && (
              <section
                aria-labelledby="search-doctors-heading"
                className="mt-1 border-t border-slate-100 pt-1"
              >
                <h2
                  id="search-doctors-heading"
                  className="px-3 pb-1 pt-2 text-[11px] font-bold text-primary"
                >
                  پزشکان
                </h2>
                <ul>
                  {results.doctors.map((doctor) => (
                    <li key={doctor.id}>
                      <Link
                        href={`/doctor/${doctor.id}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-primary/[0.06]"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-bold text-primary">
                          {doctor.initials}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {doctor.name}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                            {getSpecialtyName(doctor.specialtyId)} · {doctor.city}
                          </span>
                        </span>
                        <span className="shrink-0 text-xs text-amber-500">
                          ★ {doctor.rating.toLocaleString("fa-IR")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.specialties.length === 0 &&
              results.doctors.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-slate-500">
                  {query.trim().length < 3
                    ? "برای جستجو، حداقل ۳ حرف وارد کنید."
                    : "نتیجه‌ای پیدا نشد. نام پزشک، تخصص یا شهر دیگری را جستجو کنید."}
                </p>
              )}
          </div>
        )}
      </div>
    </header>
  );
}
