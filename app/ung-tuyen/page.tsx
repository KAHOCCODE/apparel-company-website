import { PageHero } from "@/components/ui/PageHero";
import { ApplicationForm } from "@/components/forms/ApplicationForm";

export default function ApplyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Ứng tuyển"
        title="Gửi hồ sơ ứng tuyển trực tiếp qua website."
        description="Form này hiện là giao diện mẫu. Sau khi kết nối Supabase, dữ liệu ứng viên và CV sẽ được lưu vào hệ thống quản trị."
      />

      <section className="bg-white px-6 py-24">
        <ApplicationForm />
      </section>
    </main>
  );
}