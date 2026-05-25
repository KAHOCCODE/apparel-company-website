import { Cpu, Factory, ShieldCheck } from "lucide-react";
import { technologies } from "@/data/site-data";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Cpu, Factory, ShieldCheck];

export function TechnologySection() {
  return (
    <section className="bg-neutral-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
            Công nghệ
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-5xl">
            Số hóa quy trình để sản xuất nhanh hơn, chuẩn hơn và minh bạch hơn.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {technologies.map((item, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={item.title} delay={index * 0.12}>
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:bg-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-neutral-950">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}