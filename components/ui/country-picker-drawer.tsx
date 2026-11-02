"use client";

import { useId, useMemo, useState } from "react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";

export type CountryOption = {
  code: CountryCode;
  name: string;
  englishName: string;
  callingCode: string;
};

const countryNamesFa = new Intl.DisplayNames(["fa"], { type: "region" });
const countryNamesEn = new Intl.DisplayNames(["en"], { type: "region" });

export const countries: CountryOption[] = getCountries()
  .map((code) => ({
    code,
    name: countryNamesFa.of(code) ?? code,
    englishName: countryNamesEn.of(code) ?? code,
    callingCode: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "fa"));

export function getCountryFlag(code: CountryCode) {
  return String.fromCodePoint(
    ...code
      .toUpperCase()
      .split("")
      .map((character) => 127397 + character.charCodeAt(0)),
  );
}

type CountryPickerDrawerProps = {
  country: CountryOption;
  onCountryChange: (country: CountryOption) => void;
};

export function CountryPickerDrawer({
  country,
  onCountryChange,
}: CountryPickerDrawerProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredCountries = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const normalizedCode = normalizedQuery.replace(/^\+/, "");

    return countries.filter(
      (item) =>
        item.name.toLocaleLowerCase().includes(normalizedQuery) ||
        item.englishName.toLocaleLowerCase().includes(normalizedQuery) ||
        item.callingCode.replace(/^\+/, "").startsWith(normalizedCode),
    );
  }, [query]);

  function selectCountry(selectedCountry: CountryOption) {
    onCountryChange(selectedCountry);
    setOpen(false);
    setQuery("");
  }

  return (
    <Drawer
      trigger={
        <>
          <span className="text-muted-foreground">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
          <span className="flex items-center gap-2" dir="rtl">
            <span aria-hidden="true">{getCountryFlag(country.code)}</span>
            <span>{country.callingCode}</span>
          </span>
        </>
      }
      triggerLabel={`انتخاب کشور، ${country.name} ${country.callingCode}`}
      triggerClassName="flex h-13 w-max shrink-0 items-center justify-between gap-2 rounded-xl border border-transparent bg-input/30 px-3 text-sm outline-none transition-colors hover:bg-input focus-visible:ring-3 focus-visible:ring-ring/30"
      title="انتخاب کشور"
      description="نام کشور یا پیش‌شماره را جستجو کنید"
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) setQuery("");
      }}
      header={
        <Input
          id={`${id}-country-search`}
          aria-label="جستجوی کشور یا پیش‌شماره"
          placeholder="جستجوی کشور یا پیش‌شماره..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          dir="rtl"
          className="h-11 bg-input/40"
        />
      }
    >
      {filteredCountries.length ? (
        filteredCountries.map((item) => (
          <button
            key={item.code}
            type="button"
            aria-pressed={country.code === item.code}
            onClick={() => selectCountry(item)}
            className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-right text-sm transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
          >
            <span className="flex min-w-0 items-center gap-3">
              <span aria-hidden="true" className="text-xl">
                {getCountryFlag(item.code)}
              </span>
              <span className="truncate">{item.name}</span>
            </span>
            <span
              className="flex shrink-0 items-center gap-2 text-muted-foreground"
              dir="ltr"
            >
              {country.code === item.code && (
                <span aria-hidden="true" className="text-primary">
                  ✓
                </span>
              )}
              {item.callingCode}
            </span>
          </button>
        ))
      ) : (
        <p className="px-3 py-10 text-center text-sm text-muted-foreground">
          کشوری پیدا نشد
        </p>
      )}
    </Drawer>
  );
}
