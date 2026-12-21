import Categories from "@/components/main/Categories";

export default function CategoriesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-2 pb-6">
      <div className="px-4 pt-5">
        <h1 className="text-xl font-bold">تخصص‌های پزشکی</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          از میان تخصص‌های پزشکی، حوزه مورد نظر خود را انتخاب کنید.
        </p>
      </div>
      <Categories showAll />
    </div>
  );
}
