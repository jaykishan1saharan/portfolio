"use client";

import { useState } from "react";
import { services } from "@/data/services";
import ServiceCard from "./ServiceCard";
import ServiceModal from "./ServiceModal";

export default function Services() {
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
    <section
      id="services"
      className="bg-[var(--page-bg)] px-4 pt-8 pb-14 text-[var(--text)] transition-colors duration-300 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8 lg:pt-12 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">
            What I offer
          </p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl lg:text-6xl">
            My <span className="text-cyan-600 dark:text-cyan-400">Services</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            Helping businesses and individuals build useful, polished digital
            experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title ?? index}
              service={service}
              onClick={() => setSelectedService(service)}
            />
          ))}
        </div>
      </div>

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}