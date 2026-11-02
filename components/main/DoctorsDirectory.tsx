"use client";

import { useMemo, useState } from "react";
import DoctorCard from "@/components/DoctorCard";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { doctors, getSpecialtyName, type Doctor } from "@/lib/medical-data";

type DoctorsDirectoryProps = {
  initialSpecialty?: string;
};

type DoctorFilters = {
  specialtyId: string;
  city: string;
  availableToday: boolean;
  minimumRating: string;
  minimumExperience: string;
  feeRange: string;
};

const defaultFilters: DoctorFilters = {
  specialtyId: "",
  city: "",
  availableToday: false,
  minimumRating: "",
  minimumExperience: "",
  feeRange: "",
};

const selectClassName =
  "h-11 w-full rounded-xl border border-transparent bg-input/30 px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30";

const quickFilterClassName =
  "shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors";

function getMatchingDoctors(
  query: string,
  filters: DoctorFilters,
  doctors: Doctor[],
) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return doctors.filter((doctor) => {
    const matchesQuery =
      !normalizedQuery ||
      doctor.name.toLocaleLowerCase().includes(normalizedQuery) ||
      doctor.city.toLocaleLowerCase().includes(normalizedQuery) ||
      getSpecialtyName(doctor.specialtyId)
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    const matchesFee =
      !filters.feeRange ||
      (filters.feeRange === "low" && doctor.fee < 300000) ||
      (filters.feeRange === "medium" &&
        doctor.fee >= 300000 &&
        doctor.fee <= 350000) ||
      (filters.feeRange === "high" && doctor.fee > 350000);

    return (
      matchesQuery &&
      (!filters.specialtyId || doctor.specialtyId === filters.specialtyId) &&
      (!filters.city || doctor.city === filters.city) &&
      (!filters.availableToday || doctor.availableToday) &&
      (!filters.minimumRating ||
        doctor.rating >= Number(filters.minimumRating)) &&
      (!filters.minimumExperience ||
        doctor.experience >= Number(filters.minimumExperience)) &&
      matchesFee
    );
  });
}

function countActiveFilters(filters: DoctorFilters) {
  return Object.values(filters).filter((value) => Boolean(value)).length;
}

export default function DoctorsDirectory({
  initialSpecialty = "",
}: DoctorsDirectoryProps) {
  const specialties = useMemo(
    () => [...new Map(doctors.map((doctor) => [doctor.specialtyId, {
      id: doctor.specialtyId,
      name: getSpecialtyName(doctor.specialtyId),
      description: "",
    }])).values()],
    [],
  );
  const initialFilters = { ...defaultFilters, specialtyId: initialSpecialty };
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<DoctorFilters>(initialFilters);
  const [draftFilters, setDraftFilters] =
    useState<DoctorFilters>(initialFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");

  const cities = useMemo(
    () => [...new Set(doctors.map((doctor) => doctor.city))].sort(),
    [],
  );
  const filteredDoctors = useMemo(() => {
    const result = getMatchingDoctors(query, filters, doctors);

    return result.sort((first, second) => {
      if (sortBy === "rating") return second.rating - first.rating;
      if (sortBy === "fee-low") return first.fee - second.fee;
      if (sortBy === "fee-high") return second.fee - first.fee;
      if (sortBy === "experience") return second.experience - first.experience;
      return second.reviewCount - first.reviewCount;
    });
  }, [filters, query, sortBy]);

  const activeFilterCount = countActiveFilters(filters);

  function clearFilters() {
    setFilters(defaultFilters);
    setDraftFilters(defaultFilters);
  }

  function toggleTodayFilter() {
    const updatedFilters = {
      ...filters,
      availableToday: !filters.availableToday,
    };
    setFilters(updatedFilters);
    setDraftFilters(updatedFilters);
  }

  function handleFiltersOpenChange(open: boolean) {
    if (open) setDraftFilters(filters);
    setFiltersOpen(open);
  }

  function applyFilters() {
    setFilters(draftFilters);
    setFiltersOpen(false);
  }

  function removeFilter(key: keyof DoctorFilters) {
    const nextFilters = {
      ...filters,
      [key]: key === "availableToday" ? false : "",
    };
    setFilters(nextFilters);
    setDraftFilters(nextFilters);
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 p-4 pb-10" dir="rtl">
      <header>
        <p className="text-sm font-medium text-primary">پزشکان مدگارد</p>
        <h1 className="mt-1 text-2xl font-bold">پزشک مناسب خود را پیدا کنید</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          جستجو و فیلتر پزشکان بر اساس تخصص، شهر و شرایط شما
        </p>
      </header>

      <div className="flex gap-2">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">جستجوی پزشک، تخصص یا شهر</span>
          <svg
            aria-hidden="true"
            className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="نام پزشک، تخصص یا شهر..."
            className="h-12 text-sm pr-10 bg-input/30 "
          />
        </label>

        <Drawer
          open={filtersOpen}
          onOpenChange={handleFiltersOpenChange}
          trigger={
            <span className="flex items-center gap-2">
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16M7 12h10m-7 5h4" />
              </svg>
              فیلتر
              {activeFilterCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-white text-[10px] text-primary">
                  {activeFilterCount.toLocaleString("fa-IR")}
                </span>
              )}
            </span>
          }
          triggerLabel="باز کردن فیلترهای پزشکان"
          triggerClassName="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white  transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
          title="فیلتر پزشکان"
          description="معیارهای مورد نظرتان را انتخاب کنید"
          footer={
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setDraftFilters(defaultFilters)}
              >
                حذف فیلترها
              </Button>
              <Button type="button" className="flex-1" onClick={applyFilters}>
                نمایش {getMatchingDoctors(query, draftFilters, doctors)
                  .length.toLocaleString("fa-IR")} پزشک
              </Button>
            </div>
          }
        >
          <div className="space-y-5 px-2">
            <label className="block space-y-2">
              <span className="text-sm font-semibold">تخصص پزشکی</span>
              <select
                value={draftFilters.specialtyId}
                onChange={(event) =>
                  setDraftFilters((current) => ({
                    ...current,
                    specialtyId: event.target.value,
                  }))
                }
                className={selectClassName}
              >
                <option value="">همه تخصص‌ها</option>
                {specialties.map((specialty) => (
                  <option key={specialty.id} value={specialty.id}>
                    {specialty.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">شهر</span>
              <select
                value={draftFilters.city}
                onChange={(event) =>
                  setDraftFilters((current) => ({
                    ...current,
                    city: event.target.value,
                  }))
                }
                className={selectClassName}
              >
                <option value="">همه شهرها</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            <div className="space-y-2">
              <p className="text-sm font-semibold">حداقل امتیاز</p>
              <div className="flex gap-2">
                {[
                  { value: "", label: "همه" },
                  { value: "4", label: "۴ به بالا" },
                  { value: "4.5", label: "۴.۵ به بالا" },
                  { value: "4.8", label: "۴.۸ به بالا" },
                ].map((option) => (
                  <button
                    key={option.value || "all"}
                    type="button"
                    aria-pressed={draftFilters.minimumRating === option.value}
                    onClick={() =>
                      setDraftFilters((current) => ({
                        ...current,
                        minimumRating: option.value,
                      }))
                    }
                    className={`${quickFilterClassName} ${
                      draftFilters.minimumRating === option.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">حداقل سابقه کاری</span>
              <select
                value={draftFilters.minimumExperience}
                onChange={(event) =>
                  setDraftFilters((current) => ({
                    ...current,
                    minimumExperience: event.target.value,
                  }))
                }
                className={selectClassName}
              >
                <option value="">فرقی نمی‌کند</option>
                <option value="5">۵ سال به بالا</option>
                <option value="10">۱۰ سال به بالا</option>
                <option value="15">۱۵ سال به بالا</option>
              </select>
            </label>

            <div className="space-y-2">
              <p className="text-sm font-semibold">هزینه ویزیت</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "", label: "همه قیمت‌ها" },
                  { value: "low", label: "کمتر از ۳۰۰ هزار" },
                  { value: "medium", label: "۳۰۰ تا ۳۵۰ هزار" },
                  { value: "high", label: "بیشتر از ۳۵۰ هزار" },
                ].map((option) => (
                  <button
                    key={option.value || "all-fees"}
                    type="button"
                    aria-pressed={draftFilters.feeRange === option.value}
                    onClick={() =>
                      setDraftFilters((current) => ({
                        ...current,
                        feeRange: option.value,
                      }))
                    }
                    className={`${quickFilterClassName} ${
                      draftFilters.feeRange === option.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between rounded-2xl border p-3">
              <span>
                <span className="block text-sm font-semibold">
                  نوبت در دسترس امروز
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  فقط پزشکانی که امروز نوبت دارند
                </span>
              </span>
              <input
                type="checkbox"
                checked={draftFilters.availableToday}
                onChange={(event) =>
                  setDraftFilters((current) => ({
                    ...current,
                    availableToday: event.target.checked,
                  }))
                }
                className="size-5 accent-primary"
              />
            </label>
          </div>
        </Drawer>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={filters.availableToday}
          onClick={toggleTodayFilter}
          className={`${quickFilterClassName} ${
            filters.availableToday
              ? "border-primary bg-primary text-white"
              : "border-border bg-card text-muted-foreground"
          }`}
        >
          نوبت امروز
        </button>
        <button
          type="button"
          onClick={() => setSortBy("rating")}
          aria-pressed={sortBy === "rating"}
          className={`${quickFilterClassName} ${
            sortBy === "rating"
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-card text-muted-foreground"
          }`}
        >
          ★ امتیاز بالاتر
        </button>
        <button
          type="button"
          onClick={() => setSortBy("fee-low")}
          aria-pressed={sortBy === "fee-low"}
          className={`${quickFilterClassName} ${
            sortBy === "fee-low"
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-card text-muted-foreground"
          }`}
        >
          قیمت مناسب‌تر
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold">
            {filteredDoctors.length.toLocaleString("fa-IR")} پزشک
          </p>
          <p className="text-xs text-muted-foreground">
            {activeFilterCount
              ? `${activeFilterCount.toLocaleString("fa-IR")} فیلتر فعال`
              : "بر اساس پیشنهاد مدگارد"}
          </p>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          مرتب‌سازی
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="h-9 rounded-xl border bg-card px-2 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
          >
            <option value="recommended">پیشنهادی</option>
            <option value="rating">بالاترین امتیاز</option>
            <option value="fee-low">ارزان‌ترین</option>
            <option value="fee-high">گران‌ترین</option>
            <option value="experience">بیشترین سابقه</option>
          </select>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.specialtyId && (
            <button
              type="button"
              onClick={() => removeFilter("specialtyId")}
              className="rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary"
            >
              {specialties.find((item) => item.id === filters.specialtyId)?.name}
              <span className="mr-2" aria-hidden="true">×</span>
            </button>
          )}
          {filters.city && (
            <button
              type="button"
              onClick={() => removeFilter("city")}
              className="rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary"
            >
              {filters.city}
              <span className="mr-2" aria-hidden="true">×</span>
            </button>
          )}
          {filters.availableToday && (
            <button
              type="button"
              onClick={() => removeFilter("availableToday")}
              className="rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary"
            >
              نوبت امروز<span className="mr-2" aria-hidden="true">×</span>
            </button>
          )}
          {(filters.minimumRating ||
            filters.minimumExperience ||
            filters.feeRange) && (
            <button
              type="button"
              onClick={() => {
                const nextFilters = {
                  ...filters,
                  minimumRating: "",
                  minimumExperience: "",
                  feeRange: "",
                };
                setFilters(nextFilters);
                setDraftFilters(nextFilters);
              }}
              className="rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary"
            >
              فیلترهای بیشتر
              <span className="mr-2" aria-hidden="true">×</span>
            </button>
          )}
          <button
            type="button"
            onClick={clearFilters}
            className="px-2 text-xs text-muted-foreground underline"
          >
            حذف همه
          </button>
        </div>
      )}

      {filteredDoctors.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border bg-card px-4 py-12 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted text-2xl">
            ⌕
          </div>
          <p className="mt-4 font-semibold">
            پزشکی با این مشخصات پیدا نشد
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            فیلترها را تغییر دهید یا دوباره جستجو کنید.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={() => {
              clearFilters();
              setQuery("");
            }}
          >
            پاک کردن جستجو و فیلترها
          </Button>
        </div>
      )}
    </div>
  );
}
