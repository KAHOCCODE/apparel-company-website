import { AdminNav } from "@/components/admin/AdminNav";

type AdminShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function AdminShell({
  eyebrow = "Admin",
  title,
  description,
  children,
}: AdminShellProps) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f1ea] p-3 sm:p-4 lg:p-6">
      <div className="mx-auto grid w-full max-w-[1500px] gap-4 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">
        <AdminNav />

        <section className="min-w-0">
          <div className="rounded-[1.5rem] bg-neutral-950 p-5 text-white shadow-2xl sm:rounded-[2rem] sm:p-7 lg:rounded-[2.5rem] lg:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-neutral-400 sm:text-xs md:text-sm">
              {eyebrow}
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
              {title}
            </h1>

            {description && (
              <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-300 sm:text-base sm:leading-8">
                {description}
              </p>
            )}
          </div>

          <div className="mt-4 sm:mt-6">{children}</div>
        </section>
      </div>
    </main>
  );
}