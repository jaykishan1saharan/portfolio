type Props = {
  service: {
    icon: React.ReactNode;
    title: string;
    description: string;
    features?: string[];
  };
  onClick: () => void;
};

export default function ServiceCard({ service, onClick }: Props) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-900/10 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl transition group-hover:bg-cyan-400/20"
      />

      <div className="relative">
        <div className="mb-5 text-4xl text-cyan-600 dark:text-cyan-400 sm:text-5xl">
          {service.icon}
        </div>

        <h3 className="text-xl font-bold leading-tight text-[var(--text)] sm:text-2xl">
          {service.title}
        </h3>

        <p className="mt-3 leading-7 text-[var(--muted)]">
          {service.description}
        </p>

        {service.features && service.features.length > 0 && (
          <ul className="mt-5 space-y-2">
            {service.features.map((feature) => (
              <li key={feature} className="text-sm text-[var(--text)]">
                <span className="mr-2 text-cyan-600 dark:text-cyan-400">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={onClick}
          className="mt-7 inline-flex items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
        >
          View details <span className="ml-2" aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}