"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Service = {
  title: string;
  icon?: string;
  description: string;
  features?: string[];
  provide?: string[];
  process?: string[];
  pricing?: {
    name: string;
    price: string;
    features: string[];
  }[];
  terms?: string[];
  delivery?: string[];
  faq?: {
    q: string;
    a: string;
  }[];
  testimonials?: {
    name: string;
    role: string;
    review: string;
  }[];
};

type Props = {
  service: Service | null;
  onClose: () => void;
};

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h3 className="mb-4 text-xl font-bold text-[var(--text)]">{title}</h3>
      {children}
    </section>
  );
}

export default function ServiceModal({ service, onClose }: Props) {
  useEffect(() => {
    if (!service) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.2 }}
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl sm:p-8 lg:p-10"
          >
            <div className="sticky top-0 z-20 -mx-5 -mt-5 mb-6 flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)]/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:-mt-8 sm:px-8 lg:-mx-10 lg:-mt-10 lg:px-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
                  Service details
                </p>
                <h2
                  id="service-modal-title"
                  className="mt-2 text-2xl font-bold sm:text-3xl"
                >
                  {service.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="rounded-xl border border-[var(--border)] px-3 py-2 text-[var(--muted)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)]"
              >
                ✕
              </button>
            </div>

            <p className="max-w-3xl leading-7 text-[var(--muted)]">
              {service.description}
            </p>

            {service.features && service.features.length > 0 && (
              <DetailSection title="What’s included">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3"
                    >
                      <span className="mr-2 text-cyan-600 dark:text-cyan-400">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {service.provide && service.provide.length > 0 && (
              <DetailSection title="What I can build">
                <div className="flex flex-wrap gap-2">
                  {service.provide.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-600/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-700 dark:text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}

            {service.process && service.process.length > 0 && (
              <DetailSection title="How we’ll work">
                <ol className="grid gap-3 sm:grid-cols-2">
                  {service.process.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-sm font-bold text-cyan-700 dark:text-cyan-300">
                        {index + 1}
                      </span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </DetailSection>
            )}

            {service.pricing && service.pricing.length > 0 && (
              <DetailSection title="Packages">
                <div className="grid gap-4 md:grid-cols-3">
                  {service.pricing.map((plan) => (
                    <article
                      key={plan.name}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5"
                    >
                      <h4 className="font-bold">{plan.name}</h4>
                      <p className="mt-2 text-2xl font-bold text-cyan-700 dark:text-cyan-300">
                        {plan.price}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                        {plan.features.map((feature) => (
                          <li key={feature}>
                            <span className="mr-2 text-cyan-600 dark:text-cyan-400">
                              ✓
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </DetailSection>
            )}

            {service.delivery && service.delivery.length > 0 && (
              <DetailSection title="Delivery plan">
                <ol className="space-y-3">
                  {service.delivery.map((step) => (
                    <li
                      key={step}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3"
                    >
                      {step}
                    </li>
                  ))}
                </ol>
              </DetailSection>
            )}

            {service.terms && service.terms.length > 0 && (
              <DetailSection title="Terms">
                <ul className="space-y-2 text-[var(--muted)]">
                  {service.terms.map((term) => (
                    <li key={term}>
                      <span className="mr-2 text-cyan-600 dark:text-cyan-400">
                        •
                      </span>
                      {term}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {service.faq && service.faq.length > 0 && (
              <DetailSection title="Frequently asked questions">
                <div className="space-y-3">
                  {service.faq.map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-4"
                    >
                      <summary className="cursor-pointer font-semibold marker:text-cyan-600">
                        {item.q}
                      </summary>
                      <p className="mt-3 leading-6 text-[var(--muted)]">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </DetailSection>
            )}

            {service.testimonials && service.testimonials.length > 0 && (
              <DetailSection title="Client feedback">
                <div className="grid gap-4 md:grid-cols-3">
                  {service.testimonials.map((item) => (
                    <figure
                      key={`${item.name}-${item.role}`}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5"
                    >
                      <blockquote className="leading-6 text-[var(--muted)]">
                        “{item.review}”
                      </blockquote>
                      <figcaption className="mt-4">
                        <p className="font-semibold text-[var(--text)]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {item.role}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </DetailSection>
            )}

            <div className="mt-9 flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row">
              <a
                href="#contact"
                onClick={onClose}
                className="rounded-xl bg-cyan-500 px-5 py-3 text-center font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Discuss this service
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border)] px-5 py-3 font-semibold text-[var(--text)] hover:bg-[var(--surface-raised)]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}