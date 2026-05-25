import { PageHero } from "@/components/ui/PageHero";
import { ApplicationForm } from "@/components/forms/ApplicationForm";

type ApplyPageProps = {
  searchParams: Promise<{
    position?: string;
  }>;
};

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const query = await searchParams;
  const defaultPosition =
    typeof query.position === "string" ? query.position : "";

  return (
    <main>
      <PageHero
        eyebrow="Ứng tuyển"
        title="Gửi hồ sơ ứng tuyển trực tiếp qua website."
        description="Ứng viên có thể gửi thông tin cá nhân, vị trí ứng tuyển và CV. Hồ sơ sẽ được lưu vào hệ thống quản trị."
      />

      <section className="bg-white px-6 py-24">
        <ApplicationForm defaultPosition={defaultPosition} />
      </section>
    </main>
  );
}