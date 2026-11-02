import { Suspense } from "react";
import DoctorsDirectory from "@/components/main/DoctorsDirectory";

type DoctorsPageProps = {
  searchParams: Promise<{ specialty?: string | string[] }>;
};

async function DoctorsContent({
  searchParams,
}: DoctorsPageProps) {
  const params = await searchParams;
  const specialty = Array.isArray(params.specialty)
    ? params.specialty[0]
    : params.specialty;

  return <DoctorsDirectory initialSpecialty={specialty} />;
}

export default function DoctorsPage(props: DoctorsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4 p-4" dir="rtl">
          <div className="h-7 w-32 animate-pulse rounded-lg bg-muted" />
          <div className="h-28 animate-pulse rounded-3xl bg-muted" />
          <div className="h-32 animate-pulse rounded-3xl bg-muted" />
        </div>
      }
    >
      <DoctorsContent {...props} />
    </Suspense>
  );
}
