"use client";

import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { CalendarCheckIn01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type JalaliDatePickerProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel: string;
};

function toISODate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function JalaliDatePicker({
  value,
  onChange,
  placeholder = "انتخاب تاریخ",
  ariaLabel,
}: JalaliDatePickerProps) {
  const selectedDate = value ? new Date(`${value}T12:00:00`) : null;

  return (
    <DatePicker
      calendar={persian}
      locale={persian_fa}
      calendarPosition="bottom-right"
      format="YYYY/MM/DD"
      value={selectedDate}
      onChange={(date: DateObject | null) =>
        onChange(date ? toISODate(date.toDate()) : "")
      }
      render={(displayValue, openCalendar) => (
        <button
          type="button"
          onClick={openCalendar}
          aria-label={ariaLabel}
          className="flex h-12 w-full items-center justify-between rounded-xl border border-input bg-input/30 px-3 text-right text-sm outline-none transition hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <span className={displayValue ? "text-foreground" : "text-muted-foreground"}>
            {displayValue || placeholder}
          </span>
          <HugeiconsIcon
            icon={CalendarCheckIn01Icon}
            size={18}
            className="text-primary"
          />
        </button>
      )}
      editable={false}
      containerClassName="w-full"
      zIndex={100}
      portal
    />
  );
}
