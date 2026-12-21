"use client";

import Link from "next/link";
import DoctorCard from "@/components/DoctorCard";
import { doctors } from "@/lib/medical-data";

export default function TopDoctors() {
  return (
    <section className="my-5 px-4">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-bold">پزشکان منتخب</h2>
          <p className="text-xs text-gray-500">پیشنهاد مدگارد برای شما</p>
        </div>
        <Link href="/doctors" className="text-xs font-medium text-primary">
          همه پزشکان
        </Link>
      </div>
      {doctors.length ? (
        <div className="hide-scroll -mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
          {doctors.slice(0, 5).map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} compact />
          ))}
        </div>
      ) : null}
    </section>
  );
}
