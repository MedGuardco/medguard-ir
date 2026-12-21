import { notFound } from "next/navigation";
import DoctorBookingPage from "@/components/main/DoctorBookingPage";
import { doctors } from "@/lib/medical-data";

type DoctorPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return doctors.map((doctor) => ({ id: doctor.id }));
}

export default async function DoctorPage({ params }: DoctorPageProps) {
  const { id } = await params;
  const doctor = doctors.find((item) => item.id === id);
  if (!doctor) notFound();

  return <DoctorBookingPage doctor={doctor} />;
}
