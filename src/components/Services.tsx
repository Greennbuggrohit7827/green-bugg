import Link from "next/link";
import {
  LayoutGrid,
  Building2,
  House,
  Building,
  Sofa,
  Castle,
  HardHat,
  Box,
  Layers,
  Hammer,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/data/services";

const iconMap: Record<Service["icon"], LucideIcon> = {
  "layout-grid": LayoutGrid,
  "building-2": Building2,
  house: House,
  building: Building,
  sofa: Sofa,
  castle: Castle,
  "hard-hat": HardHat,
  box: Box,
  layers: Layers,
  hammer: Hammer,
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-beige/40">
      <div className="container-architect">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">What We Do</span>
          <h2 className="mb-4 text-3xl font-semibold leading-tight text-charcoal-900 sm:text-4xl">
            Our Architecture &amp; Design Services
          </h2>
          <p className="leading-relaxed text-charcoal-800/70">
            Complete design solutions for residential and commercial spaces —
            from the first floor plan sketch to the final 3D visualisation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.title}
                className="group flex h-full flex-col border border-charcoal-900/10 bg-offwhite p-7 transition-colors duration-300 hover:border-deepgreen-700/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center bg-deepgreen-700/10 text-deepgreen-700 transition-colors duration-300 group-hover:bg-deepgreen-700 group-hover:text-offwhite">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2 text-lg font-semibold text-charcoal-900">
                  {service.title}
                </h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-charcoal-800/70">
                  {service.description}
                </p>
                <Link href={service.href} className="link-underline text-sm">
                  Learn More
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
