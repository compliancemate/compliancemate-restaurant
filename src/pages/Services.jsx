import Photo from "../components/Photo";

import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "lucide-react";

import services from "../data/services";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  return (
    <main>

      {/* Hero Banner */}

      <section className="relative bg-primary overflow-hidden py-24 lg:py-24">

        <Photo
          src="/images/hero.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-primary/90" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

          <div className="flex items-center gap-2 text-sm text-white/75 mb-7">

            <Link to="/" className="hover:text-accent">
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="text-accent">
              Our Services
            </span>

          </div>

          <p className="text-accent uppercase tracking-[0.2em] text-xs font-semibold">

            Comprehensive Restaurant Advisory

          </p>

          <h1 className="font-serif text-white text-[36px] lg:text-[60px] mt-5">

            Our Services

          </h1>

          <p className="max-w-2xl text-white/85 leading-relaxed mt-6">

            Complete restaurant and café setup solutions,
            from concept development and financial planning
            to culinary operations and opening-day readiness.

          </p>

        </div>

      </section>

      {/* Service Cards */}

      <section className="bg-background py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-14">

            <p className="text-secondary uppercase tracking-[0.2em] text-xs font-semibold">

              Our Expertise

            </p>

            <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-4">

              Everything You Need to Launch

            </h2>

            <p className="text-body leading-relaxed mt-5">

              Explore our comprehensive consultancy services
              designed to support every major stage of
              restaurant development.

            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

            {services.map((service) => (

              <ServiceCard
                key={service.id}
                service={service}
              />

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-primary py-20">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="font-serif text-white text-4xl lg:text-[44px]">

            Ready to Start Your Restaurant?

          </h2>

          <p className="text-white/75 mt-5 leading-relaxed">

            Connect with Compliance Mate to discuss your
            concept, investment and project requirements.

          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-secondary text-white font-semibold text-sm hover:bg-secondary-hover transition-colors rounded-lg"
          >

            Book Consultation

            <ArrowUpRight size={18} />

          </Link>

        </div>

      </section>

    </main>
  );
};

export default Services;
