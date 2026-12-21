import Link from "next/link";
import { formatToman, getSpecialtyName, type Doctor } from "@/lib/medical-data";
import { HugeiconsIcon } from "@hugeicons/react";
import { Doctor01Icon } from "@hugeicons/core-free-icons";

type DoctorCardProps = { doctor: Doctor; compact?: boolean };

export default function DoctorCard({
  doctor,
  compact = false,
}: DoctorCardProps) {
  return (
    <Link
      href={`/doctor/${doctor.id}`}
      className={`block min-w-0 rounded-3xl border bg-card p-4 transition-all hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 duration-300 ${compact ? "min-w-72" : ""}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
          <HugeiconsIcon icon={Doctor01Icon} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold">{doctor.name}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">
            {doctor.specialtyName ?? getSpecialtyName(doctor.specialtyId)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{doctor.city}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-sm font-medium">
          <span aria-hidden="true" className="text-amber-400">
            ★
          </span>
          <span>{doctor.rating.toLocaleString("fa-IR")}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs">
        <span className="text-muted-foreground">
          {doctor.experience.toLocaleString("fa-IR")} سال تجربه
        </span>
        <span className="font-semibold text-primary">
          {formatToman(doctor.fee)}
        </span>
      </div>
    </Link>
  );
}
