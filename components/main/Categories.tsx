"use client";

import {
  Bone,
  BrainCircuit,
  ChildFreeIcons,
  DentalToothIcon,
  Doctor01Icon,
  Eye,
  Heart,
  More01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { specialties } from "@/lib/medical-data";

const categoryIcons = [
  Doctor01Icon,
  DentalToothIcon,
  Bone,
  Heart,
  ChildFreeIcons,
  BrainCircuit,
  Eye,
  Heart,
];

type CategoriesProps = {
  showAll?: boolean;
};

export default function Categories({ showAll = false }: CategoriesProps) {
  const visibleSpecialties = showAll ? specialties : specialties.slice(0, 7);

  return (
    <section className="my-5 p-3">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-lg font-bold">
            {showAll ? "همه تخصص‌ها" : "تخصص‌ها"}
          </h2>
          <p className="text-xs text-gray-500">
            تخصص مورد نیاز خود را انتخاب کنید
          </p>
        </div>
        {!showAll && (
          <Link
            href="/categories"
            className="text-xs font-medium text-primary"
          >
            مشاهده همه
          </Link>
        )}
      </div>
      <div
        className={
          showAll
            ? "mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
            : "mt-5 grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6 sm:gap-y-5"
        }
      >
        {visibleSpecialties.map((specialty, index) => (
          <Link
            key={specialty.id}
            href={`/doctors?specialty=${specialty.id}`}
            className={
              showAll
                ? "flex items-center gap-3 rounded-2xl border bg-card p-3 text-right transition-colors hover:bg-accent"
                : "text-center"
            }
          >
            <span
              className={`flex shrink-0 items-center justify-center rounded-2xl bg-primary/10 p-3 text-primary transition-colors hover:bg-primary/15 ${
                showAll ? "size-12" : "mx-auto size-15 rounded-3xl"
              }`}
            >
              <HugeiconsIcon icon={categoryIcons[index % categoryIcons.length]} size={25} />
            </span>
            <span className={showAll ? "min-w-0 flex-1" : ""}>
              <span className={`block text-sm ${showAll ? "font-semibold" : "mt-2"}`}>
                {specialty.name}
              </span>
              {showAll && (
                <span className="mt-1 block text-xs text-muted-foreground">
                  {specialty.description}
                </span>
              )}
            </span>
            {showAll && (
              <span aria-hidden="true" className="text-muted-foreground">
                ←
              </span>
            )}
          </Link>
        ))}
        {!showAll && (
          <Link href="/categories" className="text-center">
            <span className="mx-auto flex size-15 items-center justify-center rounded-3xl bg-primary/10 p-3 text-primary">
              <HugeiconsIcon icon={More01Icon} size={25} />
            </span>
            <span className="mt-2 block text-sm">بیشتر</span>
          </Link>
        )}
      </div>
    </section>
  );
}
