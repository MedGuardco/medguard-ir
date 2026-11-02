"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Add01Icon,
  Alert02Icon,
  Call02Icon,
  Delete02Icon,
  HealthIcon,
  MedicalFileIcon,
  Medicine01Icon,
  PencilEdit01Icon,
  UploadCircle02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { JalaliDatePicker } from "@/components/ui/jalali-date-picker";

type HealthEntry = {
  id: string;
  title: string;
  detail: string;
  date?: string;
};

type MedicalRecordType = "condition" | "medication" | "allergy";

type HealthSectionProps = {
  title: string;
  description: string;
  icon: typeof HealthIcon;
  entries: HealthEntry[];
  emptyText: string;
  addLabel: string;
  formTitle: string;
  onAdd: (entry: HealthEntry) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
  showDate?: boolean;
  allowFile?: boolean;
};

function HealthSection({
  title,
  description,
  icon,
  entries,
  emptyText,
  addLabel,
  formTitle,
  onAdd,
  onRemove,
  showDate = false,
  allowFile = false,
}: HealthSectionProps) {
  const [titleValue, setTitleValue] = useState("");
  const [detailValue, setDetailValue] = useState("");
  const [dateValue, setDateValue] = useState("");
  const [fileName, setFileName] = useState("");
  const [open, setOpen] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submitEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entryTitle = titleValue.trim() || fileName;
    if (!entryTitle) return;

    setSaving(true);
    setError("");
    try {
      await onAdd({
        id: "",
        title: entryTitle,
        detail: detailValue.trim() || (fileName ? "فایل انتخاب‌شده" : ""),
        date: dateValue,
      });
      setTitleValue("");
      setDetailValue("");
      setDateValue("");
      setFileName("");
      setOpen(false);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "ذخیره اطلاعات ناموفق بود.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function removeEntry(id: string) {
    setError("");
    try {
      await onRemove(id);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "حذف اطلاعات ناموفق بود.",
      );
    }
  }

  return (
    <section className="rounded-3xl border border-border/70 bg-card p-4  shadow-slate-950/[0.03] sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <HugeiconsIcon icon={icon} size={23} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-bold">{title}</h2>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        </div>
        <Drawer
          open={open}
          onOpenChange={setOpen}
          trigger={
            <span className="flex items-center gap-1">
              <HugeiconsIcon icon={Add01Icon} size={16} aria-hidden="true" />
              {addLabel}
            </span>
          }
          triggerLabel={addLabel}
          triggerClassName="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-primary/10 px-3 text-xs font-semibold text-primary transition hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          title={formTitle}
          description="اطلاعات واردشده فقط در همین نمونه فرانت‌اند نگهداری می‌شود."
          footer={
            <Button
              type="submit"
              form={`health-entry-${title}`}
              className="w-full"
              disabled={saving || (!titleValue.trim() && !fileName)}
            >
              {saving ? "در حال ذخیره..." : "ذخیره اطلاعات"}
            </Button>
          }
        >
          <form
            id={`health-entry-${title}`}
            onSubmit={submitEntry}
            className="space-y-4 px-2"
          >
            {allowFile && (
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-primary/30 bg-primary/[0.03] px-4 py-6 text-center transition hover:bg-primary/[0.06]">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <HugeiconsIcon icon={UploadCircle02Icon} size={22} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">انتخاب فایل پرونده</span>
                <span className="text-xs text-muted-foreground">
                  تصویر یا PDF را از دستگاه انتخاب کنید
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={(event) =>
                    setFileName(event.target.files?.[0]?.name ?? "")
                  }
                />
                {fileName && (
                  <span className="max-w-full truncate text-xs text-primary">
                    {fileName}
                  </span>
                )}
              </label>
            )}
            <label className="block space-y-2 text-sm">
              <span className="font-medium">عنوان</span>
              <Input
                autoFocus
                required={!allowFile}
                value={titleValue}
                onChange={(event) => setTitleValue(event.target.value)}
                placeholder={
                  allowFile
                    ? "مثلاً آزمایش خون، نسخه پزشک..."
                    : `عنوان ${title}`
                }
                className="h-12 bg-input/30"
              />
            </label>
            {error && (
              <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-xs text-destructive">
                {error}
              </p>
            )}
            {showDate && (
              <label className="block space-y-2 text-sm">
                <span className="font-medium">تاریخ</span>
                <JalaliDatePicker
                  value={dateValue}
                  onChange={setDateValue}
                  ariaLabel="تاریخ"
                />
              </label>
            )}
            <label className="block space-y-2 text-sm">
              <span className="font-medium">توضیحات</span>
              <Textarea
                value={detailValue}
                onChange={(event) => setDetailValue(event.target.value)}
                placeholder="جزئیات یا نکته‌ای که باید به خاطر داشته باشید..."
                className="min-h-24 bg-input/30"
              />
            </label>
          </form>
        </Drawer>
      </div>

      {entries.length ? (
        <ul className="mt-4 divide-y">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <HugeiconsIcon icon={icon} size={17} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{entry.title}</p>
                {entry.detail && (
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {entry.detail}
                  </p>
                )}
                {entry.date && (
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {new Date(`${entry.date}T12:00:00`).toLocaleDateString(
                      "fa-IR-u-ca-persian",
                      { dateStyle: "medium" },
                    )}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label={`حذف ${entry.title}`}
                onClick={() => void removeEntry(entry.id)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
              >
                <HugeiconsIcon icon={Delete02Icon} size={14} aria-hidden="true" />
                حذف
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl bg-muted/50 px-3 py-3 text-xs leading-5 text-muted-foreground">
          {emptyText}
        </div>
      )}
    </section>
  );
}

function ProfileStat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 px-2 py-3 text-center backdrop-blur-sm">
      <p className="text-lg font-bold tabular-nums">{value}</p>
      <p className="mt-1 text-[11px] text-white/75">{label}</p>
    </div>
  );
}

function ProfileField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="max-w-[65%] truncate text-left text-sm font-medium" dir="auto">
        {value}
      </span>
    </div>
  );
}

export default function ProfileDashboard() {
  const nextRecordId = useRef(0);
  const [name, setName] = useState("نیما نیک‌عمل");
  const [phone, setPhone] = useState("۰۹۱۲۱۲۳۴۵۶۷");
  const [email, setEmail] = useState("nima@example.com");
  const [birthDate, setBirthDate] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [conditions, setConditions] = useState<HealthEntry[]>([
    { id: "condition-1", title: "میگرن", detail: "در صورت نیاز پیگیری شود." },
  ]);
  const [medications, setMedications] = useState<HealthEntry[]>([
    { id: "medication-1", title: "ویتامین D", detail: "هفته‌ای یک عدد", date: "2026-10-24" },
  ]);
  const [allergies, setAllergies] = useState<HealthEntry[]>([
    { id: "allergy-1", title: "گرد و غبار", detail: "حساسیت خفیف فصلی" },
  ]);
  const [records, setRecords] = useState<HealthEntry[]>([
    { id: "document-1", title: "آزمایش خون.pdf", detail: "فایل نمونه", date: "2026-10-24" },
  ]);
  const [notice, setNotice] = useState("");

  const completeness = Math.round(
    ([name, phone, email, birthDate, bloodType, emergencyPhone].filter(Boolean)
      .length /
      6) *
      100,
  );

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileOpen(false);
    setNotice("اطلاعات پروفایل در همین نمونه نمایشی به‌روز شد.");
  }

  async function addMedicalRecord(recordType: MedicalRecordType | undefined, entry: HealthEntry) {
    const setter =
      recordType === "condition"
        ? setConditions
        : recordType === "medication"
          ? setMedications
          : recordType === "allergy"
            ? setAllergies
            : setRecords;
    setter((entries) => [
      {
        ...entry,
        id: `${recordType ?? "document"}-${nextRecordId.current++}`,
      },
      ...entries,
    ]);
    setNotice("اطلاعات در نمونه نمایشی ثبت شد.");
  }

  async function removeMedicalRecord(id: string) {
    setConditions((entries) => entries.filter((entry) => entry.id !== id));
    setMedications((entries) => entries.filter((entry) => entry.id !== id));
    setAllergies((entries) => entries.filter((entry) => entry.id !== id));
  }

  async function removeDocument(id: string) {
    setRecords((entries) => entries.filter((entry) => entry.id !== id));
  }

  const recordTypes: {
    title: string;
    description: string;
    icon: typeof HealthIcon;
    entries: HealthEntry[];
    emptyText: string;
    addLabel: string;
    formTitle: string;
    recordType?: "condition" | "medication" | "allergy";
    showDate?: boolean;
    allowFile?: boolean;
  }[] = [
    {
      title: "سوابق پزشکی",
      description: "بیماری‌ها، جراحی‌ها و نکات مهم سلامتی",
      icon: HealthIcon,
      entries: conditions,
      emptyText: "هنوز سابقه پزشکی ثبت نکرده‌اید.",
      addLabel: "افزودن",
      formTitle: "افزودن سابقه پزشکی",
      recordType: "condition",
    },
    {
      title: "داروها",
      description: "داروهای مصرفی و دستور مصرف",
      icon: Medicine01Icon,
      entries: medications,
      emptyText: "داروی مصرفی ثبت نشده است.",
      addLabel: "افزودن دارو",
      formTitle: "ثبت داروی مصرفی",
      recordType: "medication",
      showDate: true,
    },
    {
      title: "حساسیت‌ها",
      description: "داروها، خوراکی‌ها یا عوامل حساسیت‌زا",
      icon: Alert02Icon,
      entries: allergies,
      emptyText: "حساسیتی ثبت نشده است.",
      addLabel: "افزودن حساسیت",
      formTitle: "ثبت حساسیت",
      recordType: "allergy",
    },
    {
      title: "مدارک پزشکی",
      description: "آزمایش، نسخه، تصویربرداری و سایر مدارک",
      icon: MedicalFileIcon,
      entries: records,
      emptyText: "مدرکی اضافه نشده است. می‌توانید نام مدرک یا فایل آن را ثبت کنید.",
      addLabel: "افزودن مدرک",
      formTitle: "افزودن مدرک پزشکی",
      showDate: true,
      allowFile: true,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 p-4 pb-10 sm:space-y-6 sm:p-6" dir="rtl">
      <header className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-primary">
            حساب کاربری
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            پروفایل من
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            اطلاعات شخصی و سلامت خود را مدیریت کنید.
          </p>
        </div>
        <Drawer
          open={profileOpen}
          onOpenChange={setProfileOpen}
          trigger={
            <span className="flex items-center gap-2">
              <HugeiconsIcon icon={PencilEdit01Icon} size={17} aria-hidden="true" />
              ویرایش
            </span>
          }
          triggerLabel="ویرایش اطلاعات پروفایل"
          triggerClassName="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-primary/15 bg-primary/[0.06] px-4 text-sm font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          title="اطلاعات شخصی"
          description="اطلاعات پروفایل خود را تکمیل یا ویرایش کنید."
          footer={
            <Button type="submit" form="profile-form" className="w-full">
              ذخیره تغییرات
            </Button>
          }
        >
          <form id="profile-form" onSubmit={saveProfile} className="space-y-4 px-2">
            <label className="block space-y-2 text-sm">
              <span className="font-medium">نام و نام خانوادگی</span>
              <Input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-12 bg-input/30"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <span className="font-medium">شماره موبایل</span>
              <Input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="h-12 bg-input/30"
                dir="ltr"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <span className="font-medium">ایمیل</span>
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="example@email.com"
                className="h-12 bg-input/30"
                dir="ltr"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <span className="font-medium">تاریخ تولد</span>
              <JalaliDatePicker
                value={birthDate}
                onChange={setBirthDate}
                ariaLabel="تاریخ تولد"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <span className="font-medium">گروه خونی</span>
              <select
                value={bloodType}
                onChange={(event) => setBloodType(event.target.value)}
                className="h-12 w-full rounded-xl border border-transparent bg-input/30 px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <option value="">نامشخص</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                  (type) => (
                    <option key={type}>{type}</option>
                  ),
                )}
              </select>
            </label>
          </form>
        </Drawer>
      </header>

      <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1267c5] via-[#2589dc] to-[#58aee6] p-5 text-white shadow-[0_20px_48px_-26px_rgba(14,86,158,0.65)] sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-16 -z-10 size-48 rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 -top-6 -z-10 size-28 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 -z-10 size-48 rounded-full bg-cyan-100/10 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-xl font-bold">{name}</h2>
              <p className="mt-1 text-sm text-white/75">
                پرونده سلامت و اطلاعات شما
              </p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white sm:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-300" />
              عضو مدگارد
            </span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-7 sm:gap-3">
            <ProfileStat
              value={records.length.toLocaleString("fa-IR")}
              label="مدرک پزشکی"
            />
            <ProfileStat
              value={medications.length.toLocaleString("fa-IR")}
              label="داروی ثبت‌شده"
            />
            <ProfileStat
              value={`${completeness.toLocaleString("fa-IR")}٪`}
              label="تکمیل پروفایل"
            />
          </div>
        </div>
      </section>

      {notice && (
        <p
          role="status"
          className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          {notice}
        </p>
      )}

      <section className="rounded-3xl border border-border/70 bg-card p-4  shadow-slate-950/[0.03] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-bold">اطلاعات حساب</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              اطلاعات پایه شما
            </p>
          </div>
        </div>
        <div className="divide-y">
          <ProfileField label="نام" value={name || "ثبت نشده"} />
          <ProfileField label="شماره موبایل" value={phone || "ثبت نشده"} />
          <ProfileField label="ایمیل" value={email || "ثبت نشده"} />
          <ProfileField
            label="تاریخ تولد"
            value={
              birthDate
                ? new Date(`${birthDate}T12:00:00`).toLocaleDateString(
                    "fa-IR-u-ca-persian",
                    { dateStyle: "medium" },
                  )
                : "ثبت نشده"
            }
          />
          <ProfileField label="گروه خونی" value={bloodType || "ثبت نشده"} />
        </div>
      </section>

      <section className="rounded-3xl border border-amber-200/70 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
            <HugeiconsIcon icon={Alert02Icon} size={22} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-bold text-amber-950 dark:text-amber-100">
              اطلاعات ضروری سلامت
            </h2>
            <p className="mt-1 text-xs leading-5 text-amber-900/70 dark:text-amber-200/70">
              برای دسترسی سریع در مراجعه‌های پزشکی، گروه خونی و اطلاعات تماس
              اضطراری را تکمیل کنید.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs text-amber-950 dark:bg-amber-900/30 dark:text-amber-100">
                گروه خونی: {bloodType || "ثبت نشده"}
              </span>
              <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs text-amber-950 dark:bg-amber-900/30 dark:text-amber-100">
                تماس اضطراری: {emergencyPhone || "ثبت نشده"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {recordTypes.map((section) => (
          <HealthSection
            key={section.title}
            title={section.title}
            description={section.description}
            icon={section.icon}
            entries={section.entries}
            emptyText={section.emptyText}
            addLabel={section.addLabel}
            formTitle={section.formTitle}
            onAdd={(entry) => addMedicalRecord(section.recordType, entry)}
            onRemove={async (id) =>
              section.recordType
                ? removeMedicalRecord(id)
                : removeDocument(id)
            }
            showDate={section.showDate}
            allowFile={section.allowFile}
          />
        ))}
      </div>

      <section className="rounded-3xl border bg-card p-4  shadow-slate-950/[0.02]">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HugeiconsIcon icon={Call02Icon} size={23} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-bold">تماس اضطراری</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              فردی را برای مواقع ضروری مشخص کنید
            </p>
          </div>
          <Drawer
            open={emergencyOpen}
            onOpenChange={setEmergencyOpen}
            trigger="ویرایش"
            triggerClassName="rounded-full bg-muted px-3 py-2 text-xs font-semibold transition hover:bg-muted/70"
            triggerLabel="ویرایش اطلاعات تماس اضطراری"
            title="تماس اضطراری"
            description="اطلاعات فرد مورد اعتماد خود را وارد کنید."
            footer={
              <Button
                type="submit"
                form="emergency-form"
                className="w-full"
              >
                ذخیره اطلاعات
              </Button>
            }
          >
            <form
              id="emergency-form"
              className="space-y-4 px-2"
              onSubmit={(event) => {
                event.preventDefault();
                const [contactName, relationship] = emergencyName
                  .split(/\s*-\s*/, 2)
                  .map((part) => part.trim());
                if (!contactName) {
                  setNotice("نام مخاطب اضطراری را وارد کنید.");
                  return;
                }
                setEmergencyName(
                  relationship
                    ? `${contactName} - ${relationship}`
                    : contactName,
                );
                setNotice("اطلاعات تماس اضطراری در نمونه نمایشی به‌روز شد.");
                setEmergencyOpen(false);
              }}
            >
              <label className="block space-y-2 text-sm">
                <span className="font-medium">نام و نسبت</span>
                <Input
                  value={emergencyName}
                  onChange={(event) => setEmergencyName(event.target.value)}
                  placeholder="مثلاً سارا - خواهر"
                  className="h-12 bg-input/30"
                />
              </label>
              <label className="block space-y-2 text-sm">
                <span className="font-medium">شماره تماس</span>
                <Input
                  type="tel"
                  value={emergencyPhone}
                  onChange={(event) => setEmergencyPhone(event.target.value)}
                  placeholder="شماره موبایل"
                  className="h-12 bg-input/30"
                  dir="ltr"
                />
              </label>
            </form>
          </Drawer>
        </div>
        {emergencyName || emergencyPhone ? (
          <div className="mt-4 rounded-2xl bg-muted/50 px-3 py-3">
            {emergencyName && (
              <p className="text-sm font-semibold">{emergencyName}</p>
            )}
            {emergencyPhone && (
              <p className="mt-1 text-sm text-muted-foreground" dir="ltr">
                {emergencyPhone}
              </p>
            )}
          </div>
        ) : (
          <p className="mt-4 rounded-2xl bg-muted/50 px-3 py-3 text-xs text-muted-foreground">
            هنوز مخاطب اضطراری اضافه نشده است.
          </p>
        )}
      </section>
    </div>
  );
}
