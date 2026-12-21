interface FeatureCardProps {
  title: string;
  description: string;
  badge: string;
}

export function FeatureCard({ title, description, badge }: FeatureCardProps) {
  return (
    <article className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700">
      <div className="space-y-2">
        <span className="inline-block rounded-md bg-slate-800 px-2 py-0.5 text-xs font-medium text-sky-300">
          {badge}
        </span>
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <p className="text-sm leading-relaxed text-slate-400">{description}</p>
      </div>
    </article>
  );
}
