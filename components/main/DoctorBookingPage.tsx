"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  formatToman,
  getSpecialtyName,
  type Doctor,
} from "@/lib/medical-data";

type DoctorBookingPageProps = {
  doctor: Doctor;
};

const appointmentTimes = [
  "۰۹:۰۰",
  "۰۹:۳۰",
  "۱۰:۰۰",
  "۱۰:۳۰",
  "۱۱:۰۰",
  "۱۱:۳۰",
  "۱۴:۰۰",
  "۱۴:۳۰",
  "۱۵:۰۰",
  "۱۵:۳۰",
];

function getDateLabel(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("fa-IR", options).format(date);
}

export default function DoctorBookingPage({
  doctor,
}: DoctorBookingPageProps) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [notice, setNotice] = useState("");
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setToday(new Date()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const dates = today
    ? Array.from({ length: 5 }, (_, index) => {
        const date = new Date(today);
        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() + weekOffset * 5 + index);
        return date;
      })
    : [];
  const isFemaleDoctor =
    doctor.id.includes("sara") ||
    doctor.id.includes("mina") ||
    doctor.id.includes("maryam") ||
    doctor.id.includes("nazanin") ||
    doctor.id.includes("leila");
  const portraitUrl = isFemaleDoctor
    ? "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85"
    : "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85";
  const noAvailabilityToday = !doctor.availableToday && selectedDate === 0;

  function changeWeek(direction: -1 | 1) {
    setWeekOffset((offset) => Math.max(0, offset + direction));
    setSelectedDate(0);
    setSelectedTime(null);
  }

  function bookAppointment() {
    if (noAvailabilityToday) {
      setNotice("امروز نوبت خالی نیست؛ لطفاً تاریخ دیگری انتخاب کنید.");
      return;
    }

    if (!selectedTime || !dates[selectedDate]) {
      setNotice("برای ادامه، ابتدا زمان ویزیت را انتخاب کنید.");
      return;
    }

    setNotice(
      `درخواست نوبت ${getDateLabel(dates[selectedDate], { weekday: "long", day: "numeric", month: "long" })} ساعت ${selectedTime} ثبت شد.`,
    );
  }

  function toggleFavorite() {
    setIsFavorite((favorite) => !favorite);
  }

  return (
    <div className="pb-8" dir="rtl">
      <section className="relative isolate h-[23rem] overflow-hidden bg-gradient-to-br from-[#2868d9] via-[#5689e7] to-[#a5d5ef] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-[center_18%] opacity-90"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(33,91,197,.92) 0%, rgba(52,111,214,.77) 43%, rgba(72,134,212,.05) 100%), url("${portraitUrl}")`,
            backgroundPosition: "center, 72% 15%",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 size-72 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -left-8 -top-8 size-48 rounded-full border border-white/10"
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl flex-col px-5 pb-12 pt-5">
          <div className="flex items-center justify-between">
            <Link
              href="/doctors"
              aria-label="بازگشت به فهرست پزشکان"
              className="flex size-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/25"
            >
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </Link>
            <button
              type="button"
              aria-label={
                isFavorite
                  ? "حذف از علاقه‌مندی‌ها"
                  : "افزودن به علاقه‌مندی‌ها"
              }
              aria-pressed={isFavorite}
              onClick={toggleFavorite}
              className="flex size-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/25"
            >
              <svg
                aria-hidden="true"
                className={`size-5 ${isFavorite ? "fill-rose-300 text-rose-300" : "fill-none"}`}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </button>
          </div>

          <div className="mt-8 max-w-[62%]">
            <p className="text-sm font-medium text-white/80">پزشک متخصص</p>
            <h1 className="mt-2 text-2xl font-bold leading-tight">
              {doctor.name}
            </h1>
            <p className="mt-1 text-sm text-white/90">
              {getSpecialtyName(doctor.specialtyId)}
            </p>
            <div className="mt-5 inline-flex items-baseline gap-1 rounded-full bg-white/15 px-3 py-2 backdrop-blur">
              <span className="text-lg font-bold">
                {formatToman(doctor.fee)}
              </span>
              <span className="text-xs text-white/80">/ هر جلسه</span>
            </div>
          </div>

          <div className="mt-auto flex items-center gap-2 text-xs text-white/90">
            <span className="flex size-7 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-100">
              ✓
            </span>
            {doctor.availableToday
              ? "پذیرش نوبت آنلاین فعال است"
              : "نوبت‌های آینده را بررسی کنید"}
          </div>
        </div>
      </section>

      <div className="relative z-20 mx-auto -mt-7 grid w-full max-w-5xl gap-5 rounded-t-[2rem] bg-background px-4 pb-8 pt-5 shadow-[0_-8px_30px_rgba(15,23,42,0.06)] xl:grid-cols-2">
        <div className="min-w-0 space-y-5">
        <section>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">درباره پزشک</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                اطلاعات و سوابق حرفه‌ای
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setNotice("مشاوره تصویری به‌زودی در دسترس خواهد بود.")
                }
                aria-label="مشاوره تصویری"
                className="flex size-10 items-center justify-center rounded-full bg-foreground text-background transition hover:opacity-80"
              >
                <svg
                  aria-hidden="true"
                  className="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="6" width="13" height="12" rx="3" />
                  <path d="m16 10 5-3v10l-5-3" />
                </svg>
              </button>
              <Link
                href="/chats"
                aria-label="گفت‌وگو با پزشک"
                className="flex size-10 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary/90"
              >
                <svg
                  aria-hidden="true"
                  className="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-muted/70 px-2 py-3 text-center">
              <p className="font-bold text-foreground">
                {doctor.experience.toLocaleString("fa-IR")} سال
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">تجربه</p>
            </div>
            <div className="rounded-2xl bg-muted/70 px-2 py-3 text-center">
              <p className="font-bold text-foreground">
                {doctor.reviewCount.toLocaleString("fa-IR")}+
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">مراجع</p>
            </div>
            <div className="rounded-2xl bg-muted/70 px-2 py-3 text-center">
              <p className="font-bold text-foreground">
                <span className="text-amber-500">★</span>{" "}
                {doctor.rating.toLocaleString("fa-IR")}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {doctor.reviewCount.toLocaleString("fa-IR")} نظر
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            {doctor.about}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            <span aria-hidden="true">⌖</span> {doctor.city}
          </p>
        </section>

        <section className="border-t pt-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="font-bold">انتخاب تاریخ</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {dates[selectedDate]
                  ? getDateLabel(dates[selectedDate], {
                      month: "long",
                      year: "numeric",
                    })
                  : "انتخاب تاریخ"}
              </p>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                aria-label="هفته قبل"
                disabled={weekOffset === 0}
                onClick={() => changeWeek(-1)}
                className="flex size-8 items-center justify-center rounded-full border disabled:opacity-40"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="هفته بعد"
                onClick={() => changeWeek(1)}
                className="flex size-8 items-center justify-center rounded-full border"
              >
                ›
              </button>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {dates.map((date, index) => {
                  const selected = selectedDate === index;

                  return (
                    <button
                      key={date.toISOString()}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedDate(index);
                        setSelectedTime(null);
                        setNotice("");
                      }}
                      className={`rounded-2xl border px-1 py-2.5 text-center transition ${
                        selected
                          ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <span className="block text-base font-bold">
                        {getDateLabel(date, { day: "numeric" })}
                      </span>
                      <span
                        className={`mt-1 block text-[10px] ${selected ? "text-white/75" : "text-muted-foreground"}`}
                      >
                        {getDateLabel(date, { weekday: "short" })}
                      </span>
                    </button>
                  );
                })}
          </div>
        </section>

        </div>
        <div className="min-w-0 space-y-5">
        <section className="border-t pt-4">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <h2 className="font-bold">انتخاب ساعت</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                زمان مناسب خود را انتخاب کنید
              </p>
            </div>
            <span className="text-xs text-emerald-600">
              {noAvailabilityToday ? "برای امروز نوبتی نیست" : "نوبت‌های آزاد"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {appointmentTimes.map((time, index) => {
              const unavailable = noAvailabilityToday && index < 3;
              const selected = selectedTime === time;

              return (
                <button
                  key={time}
                  type="button"
                  disabled={unavailable}
                  aria-pressed={selected}
                  onClick={() => {
                    setSelectedTime(time);
                    setNotice("");
                  }}
                  className={`rounded-xl border px-2 py-2.5 text-sm transition ${
                    unavailable
                      ? "cursor-not-allowed border-border/50 bg-muted/40 text-muted-foreground/50 line-through"
                      : selected
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-card hover:border-primary hover:text-primary"
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </section>

        {notice && (
          <p
            role="status"
            className="rounded-xl bg-primary/10 px-3 py-2.5 text-sm text-primary"
          >
            {notice}
          </p>
        )}

        <div className="rounded-2xl bg-muted/60 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">هزینه جلسه</span>
            <span className="font-bold">{formatToman(doctor.fee)}</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            پرداخت پس از تأیید نوبت انجام می‌شود.
          </p>
        </div>
        <Button
          type="button"
          className="h-12 w-full rounded-full shadow-lg shadow-primary/20"
          disabled={!selectedTime || noAvailabilityToday}
          onClick={bookAppointment}
        >
          {noAvailabilityToday
            ? "برای امروز نوبتی وجود ندارد"
            : "رزرو نوبت"}
        </Button>
        </div>
      </div>
    </div>
  );
}
