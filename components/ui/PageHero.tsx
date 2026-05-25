type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
          {eyebrow}
        </p>

        <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight tracking-tight text-neutral-950 md:text-7xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
          {description}
        </p>
      </div>
    </section>
  );
}