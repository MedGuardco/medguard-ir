"use client";

import { useId, useState } from "react";
import {
  countries,
  CountryPickerDrawer,
  type CountryOption,
} from "@/components/ui/country-picker-drawer";
import { Input } from "@/components/ui/input";
import { parsePhoneNumberFromString } from "libphonenumber-js";

type PhoneNumberInputProps = {
  onPhoneNumberChange: (phoneNumber: string) => void;
  defaultPhoneNumber?: string;
};

function getE164PhoneNumber(countryCode: CountryOption["code"], value: string) {
  const normalized = value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  const phoneNumber = parsePhoneNumberFromString(normalized, countryCode);
  return phoneNumber?.isValid() ? phoneNumber.number : "";
}

export function PhoneNumberInput({
  onPhoneNumberChange,
  defaultPhoneNumber = "",
}: PhoneNumberInputProps) {
  const id = useId();
  const [phone, setPhone] = useState(defaultPhoneNumber);
  const [country, setCountry] = useState<CountryOption>(
    countries.find((item) => item.code === "IR")!,
  );

  function handleCountryChange(selectedCountry: CountryOption) {
    setCountry(selectedCountry);
    onPhoneNumberChange(getE164PhoneNumber(selectedCountry.code, phone));
  }

  return (
    <div className="flex w-full flex-row gap-2" dir="ltr">
      <CountryPickerDrawer
        country={country}
        onCountryChange={handleCountryChange}
      />
      <label className="sr-only" htmlFor={`${id}-number`}>
        شماره موبایل
      </label>
      <Input
        id={`${id}-number`}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="شماره موبایل"
        className="h-13 flex-1 text-right text-sm"
        value={phone}
        onChange={(event) => {
          const nationalNumber = event.target.value;
          setPhone(nationalNumber);
          onPhoneNumberChange(getE164PhoneNumber(country.code, nationalNumber));
        }}
      />
    </div>
  );
}
