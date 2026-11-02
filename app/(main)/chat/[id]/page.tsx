import { notFound } from "next/navigation";
import DoctorChatPage from "@/components/main/DoctorChatPage";
import { doctors } from "@/lib/medical-data";

type ChatPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return doctors.map((doctor) => ({ id: doctor.id }));
}

export default async function ChatPage({ params }: ChatPageProps) {
  const { id } = await params;
  const doctor = doctors.find((item) => item.id === id);
  if (!doctor) notFound();

  return <DoctorChatPage doctor={doctor} />;
}
