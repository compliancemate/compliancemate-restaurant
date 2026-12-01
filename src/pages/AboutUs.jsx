import Photo from "../components/Photo";

import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ChevronRight,
  Eye,
  Target,
  ShieldCheck,
  Users,
  Lightbulb,
  Handshake,
  CheckCircle2,
  Phone,
} from "lucide-react";

import services from "../data/services";

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "Clear communication, practical recommendations and transparent project planning throughout the development journey.",
  },
  {
    icon: Users,
    title: "Client-Focused Approach",
    description:
      "Every recommendation is aligned with your restaurant concept, business objectives and investment requirements.",
  },
  {
    icon: Lightbulb,
    title: "Practical Expertise",
    description:
      "An integrated approach covering commercial planning, culinary development, kitchen setup and operational readiness.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    description:
      "Professional and responsible advisory support focused on building long-term business relationships.",
  },
];

const AboutUs = () => {
  return (
    <main className="bg-surface">

      {/* ================= HERO BANNER ================= */}

      <section className="relative min-h-[460px] flex items-center overflow-hidden bg-primary">

        <Photo
          src="/images/hero.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-r from-primary-hover/95 via-primary/80 to-primary/65" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-8 py-24">

          {/* Breadcrumb */}

          <div className="flex items-center gap-2 text-sm text-white/75 mb-8">

            <Link to="/" className="hover:text-accent">
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="text-accent">
              About Us
            </span>

          </div>

          <div className="max-w-3xl animate-hero-content">

            <p className="text-accent uppercase text-xs font-semibold tracking-[0.2em]">

              About Compliance Mate

            </p>

            <h1 className="font-serif text-white text-[36px] sm:text-[48px] lg:text-[60px] leading-tight mt-5">

              Your Vision.

              <span className="block text-accent">
                Our Expertise.
              </span>

            </h1>

            <p className="text-white/85 leading-relaxed mt-6 max-w-2xl text-lg">

              Comprehensive restaurant and café setup consultancy
              from the first idea to opening day.

            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-secondary text-white px-7 py-4 mt-8 text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
            >

              Connect With Us

              <ArrowUpRight size={18} />

            </Link>

          </div>

        </div>

      </section>

      {/* ================= WHO WE ARE ================= */}

      <section className="py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Image */}

            <div className="relative pb-6 pr-6">

              <div className="absolute bottom-0 right-0 w-4/5 h-4/5 border-2 border-accent" />

              <Photo
                src="/images/location.jpeg"
                alt="Premium restaurant interior"
                loading="lazy"
                className="relative w-full h-[400px] lg:h-[550px] object-cover"
              />

              <div className="absolute bottom-12 left-0 bg-primary text-white p-7 shadow-sm max-w-[240px]">

                <p className="text-accent text-xs uppercase tracking-widest">

                  Our Commitment

                </p>

                <h3 className="font-serif text-2xl mt-3">

                  Concept to Opening Day

                </h3>

              </div>

            </div>

            {/* Content */}

            <div>

              <div className="flex items-center gap-3">

                <span className="w-10 h-[2px] bg-secondary" />

                <p className="text-secondary text-xs uppercase tracking-[0.2em] font-semibold">

                  Who We Are

                </p>

              </div>

              <h2 className="font-serif text-primary text-4xl lg:text-[44px] leading-tight mt-5">

                Building Distinctive Food Businesses.

              </h2>

              <p className="text-body leading-relaxed mt-6">

                Compliance Mate is a restaurant and café setup
                consultancy focused on supporting entrepreneurs
                throughout their business development journey.

              </p>

              <p className="text-body leading-relaxed mt-4">

                We provide an integrated advisory approach covering
                restaurant concept development, location finalization,
                menu engineering, financial planning, chef selection,
                kitchen setup and applicable regulatory compliance.

              </p>

              <p className="text-body leading-relaxed mt-4">

                Our objective is to help restaurant owners make
                informed decisions before committing their investment
                and prepare their businesses for opening-day readiness.

              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-8">

                {[
                  "End-to-End Advisory",
                  "Commercial Feasibility",
                  "Culinary Development",
                  "Operational Planning",
                  "Financial Clarity",
                  "Compliance Support",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={19}
                      className="text-secondary shrink-0"
                    />

                    <span className="text-body text-sm">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= VISION & MISSION ================= */}

      <section className="bg-background py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-12">

            <p className="text-secondary text-xs uppercase tracking-[0.2em] font-semibold">

              Our Purpose

            </p>

            <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-4">

              Vision & Mission

            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Vision */}

            <article className="bg-surface border border-border p-8 lg:p-12 rounded-lg  transition-shadow">

              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-accent">

                <Eye size={32} strokeWidth={1.5} />

              </div>

              <h3 className="font-serif text-primary text-3xl mt-7">

                Our Vision

              </h3>

              <p className="text-body leading-relaxed mt-5">

                To enable entrepreneurs to establish distinctive,
                commercially viable and professionally managed
                restaurants and cafés through thoughtful planning,
                culinary innovation and responsible business practices.

              </p>

            </article>

            {/* Mission */}

            <article className="bg-surface border border-border p-8 lg:p-12 rounded-lg  transition-shadow">

              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-accent">

                <Target size={32} strokeWidth={1.5} />

              </div>

              <h3 className="font-serif text-primary text-3xl mt-7">

                Our Mission

              </h3>

              <p className="text-body leading-relaxed mt-5">

                To simplify restaurant development by providing
                coordinated advisory support across concept
                development, investment planning, culinary operations,
                regulatory readiness and restaurant launch.

              </p>

            </article>

          </div>

        </div>

      </section>

      {/* ================= CORE VALUES ================= */}

      <section className="py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-14">

            <p className="text-secondary uppercase text-xs tracking-[0.2em] font-semibold">

              What We Believe In

            </p>

            <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-4">

              Our Core Values

            </h2>

            <p className="text-body mt-5 leading-relaxed">

              The principles that guide our approach to restaurant
              advisory and business development.

            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {coreValues.map((value) => {

              const Icon = value.icon;

              return (

                <article
                  key={value.title}
                  className="group border border-border p-7 rounded-lg text-center hover:bg-primary hover:-translate-y-2  transition-all duration-500"
                >

                  <div className="w-16 h-16 mx-auto rounded-full bg-background text-secondary flex items-center justify-center group-hover:bg-surface/10 group-hover:text-accent transition-colors">

                    <Icon size={30} strokeWidth={1.5} />

                  </div>

                  <h3 className="font-serif text-xl font-semibold text-primary mt-6 group-hover:text-white">

                    {value.title}

                  </h3>

                  <p className="text-body text-sm leading-relaxed mt-4 group-hover:text-white/75">

                    {value.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= OUR APPROACH ================= */}

      <section className="bg-primary">

        <div className="grid lg:grid-cols-2">

          <div className="min-h-[350px] lg:min-h-[550px]">

            <Photo
              src="/images/chef.jpeg"
              alt="Professional chef preparing a restaurant dish"
              loading="lazy"
              className="w-full h-full object-cover"
            />

          </div>

          <div className="flex flex-col justify-center px-8 lg:px-16 py-16">

            <p className="text-accent text-xs uppercase font-semibold tracking-[0.2em]">

              Our Approach

            </p>

            <h2 className="font-serif text-white text-4xl lg:text-[44px] leading-tight mt-5">

              Concept. Capital.

              <span className="block text-accent">

                Culinary. Launch.

              </span>

            </h2>

            <p className="text-white/75 leading-relaxed mt-6">

              We connect the commercial, culinary and operational
              aspects of restaurant development through a structured
              consultancy approach.

            </p>

            <div className="mt-8 space-y-5">

              {[
                "Understand your business concept and target market",
                "Evaluate location and commercial feasibility",
                "Develop capital and working capital requirements",
                "Plan menus, recipes, chefs and kitchen operations",
                "Prepare for licensing and operational readiness",
                "Coordinate pre-opening and soft launch activities",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    size={20}
                    className="text-accent shrink-0 mt-0.5"
                  />

                  <span className="text-white text-sm">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            <div className="mt-9">

              <Link
                to="/services"
                className="inline-flex items-center gap-3 bg-secondary text-white px-7 py-4 text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
              >

                Explore Our Services

                <ArrowUpRight size={18} />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= OUR EXPERTISE ================= */}

      <section className="bg-background py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-14">

            <p className="text-secondary text-xs uppercase tracking-[0.2em] font-semibold">

              What We Do

            </p>

            <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-4">

              Our Areas of Expertise

            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {services.map((service) => {

              const Icon = service.icon;

              return (

                <Link
                  key={service.id}
                  to={service.path}
                  className="group flex items-center gap-5 bg-surface border border-border p-6 rounded-lg hover:border-secondary  transition-all duration-300"
                >

                  <div className="w-14 h-14 shrink-0 rounded-lg bg-background text-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-accent transition-colors">

                    <Icon size={26} />

                  </div>

                  <div className="flex-1">

                    <h3 className="font-serif text-primary text-lg font-semibold">

                      {service.title}

                    </h3>

                    <p className="text-muted text-xs mt-2">

                      Explore Service

                    </p>

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-secondary shrink-0"
                  />

                </Link>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="relative bg-primary overflow-hidden py-14 md:py-20 lg:py-24">

        <Photo
          src="/images/hero.jpeg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-primary/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

          <p className="text-accent uppercase text-xs tracking-[0.2em] font-semibold">

            Start Your Entrepreneurial Journey

          </p>

          <h2 className="font-serif text-white text-4xl sm:text-[44px] lg:text-[60px] mt-5">

            Let's Build Your Restaurant.

          </h2>

          <p className="text-white/85 max-w-2xl mx-auto mt-6 leading-relaxed">

            Connect with Compliance Mate to discuss your restaurant
            concept, investment and business requirements.

          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-secondary text-white px-8 py-4 font-semibold text-sm hover:bg-secondary-hover transition-colors rounded-lg"
            >

              Book Consultation

              <ArrowUpRight size={18} />

            </Link>

            <a
              href="tel:+919773870268"
              className="inline-flex items-center justify-center gap-3 border border-white/60 text-white px-8 py-4 font-semibold text-sm hover:bg-surface hover:text-primary transition-colors rounded-lg"
            >

              <Phone size={18} />

              +91 9773870268

            </a>

          </div>

        </div>

      </section>

    </main>
  );
};

export default AboutUs;
