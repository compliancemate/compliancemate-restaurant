import Photo from "./Photo";
import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, ChevronRight, CheckCircle2, Phone } from "lucide-react";
import services from "../data/services";
import ServiceCard from "./ServiceCard";
import StickyForm from "./StickyForm";


const ServiceDetails = ({ service, overview, details, deliverables }) => {
  const Icon = service.icon;
  const relatedServices = services.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <main className="bg-surface">
      {/* Hero banner */}
      <section className="relative min-h-[460px] flex items-center overflow-hidden bg-primary">
        {service.image && <Photo src={service.image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-linear-to-r from-primary-hover/95 via-primary/85 to-primary/65" />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-8 py-24">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/75 mb-8">
            <Link to="/" className="hover:text-accent">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-accent">Services</Link>
            <ChevronRight size={14} />
            <span className="text-accent" aria-current="page">{service.title}</span>
          </nav>
          <div className="max-w-3xl animate-hero-content">
            <div className="flex items-center gap-3 text-accent mb-6">
              <Icon size={25} />
              <p className="uppercase text-xs font-semibold tracking-[0.2em]">{service.title}</p>
            </div>
            <h1 className="font-serif text-4xl sm:text-[44px] lg:text-[60px] text-white leading-tight">{service.tagline}</h1>
            <p className="text-white/85 mt-6 max-w-2xl leading-relaxed text-base lg:text-lg">{service.description}</p>
            <a href="#service-enquiry" className="inline-flex items-center gap-3 mt-8 bg-secondary hover:bg-secondary-hover text-white px-7 py-4 text-sm font-semibold transition-colors rounded-lg">
              Book Consultation <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Overview and sticky enquiry form */}
      <section className="py-14 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 min-w-0">
            <p className="text-secondary text-xs uppercase font-semibold tracking-[0.2em]">Service Overview</p>
            <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-4">{service.title}</h2>
            <p className="mt-6 text-body leading-relaxed">{overview}</p>
            <div className="grid sm:grid-cols-2 gap-5 mt-9">
              {service.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-secondary shrink-0 mt-0.5" />
                  <span className="text-body text-sm">{feature}</span>
                </div>
              ))}
            </div>
            {service.image && <Photo src={service.image} alt={service.title} loading="lazy" className="mt-10 rounded-lg w-full h-[350px] lg:h-[450px] object-cover" />}

            {/* Scope of services */}
            <section className="mt-16">
              <p className="text-secondary text-xs uppercase tracking-[0.2em] font-semibold">Our Expertise</p>
              <h2 className="font-serif text-primary text-3xl lg:text-4xl mt-4 mb-8">Our Scope of Services</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {details.map((item, index) => (
                  <article key={item.title} className="bg-background border border-border p-7 rounded-lg hover:-translate-y-1 hover:border-secondary  transition-all duration-300">
                    <span className="font-serif text-4xl text-secondary/40">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="font-serif text-xl font-semibold text-primary mt-4">{item.title}</h3>
                    <p className="text-body text-sm leading-relaxed mt-3">{item.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Deliverables */}
            <section className="mt-16">
              <p className="text-secondary text-xs uppercase tracking-[0.2em] font-semibold">Project Deliverables</p>
              <h2 className="font-serif text-primary text-3xl lg:text-4xl mt-4">What You Can Expect</h2>
              <p className="text-body mt-5 leading-relaxed">Practical advisory support aligned with your restaurant format, investment and business requirements.</p>
              <div className="bg-primary rounded-xl p-7 lg:p-9 mt-7 space-y-5">
                {deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <CheckCircle2 size={22} className="text-accent shrink-0" />
                    <span className="text-white text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
              <a href="#service-enquiry" className="inline-flex items-center gap-3 text-secondary font-semibold text-sm mt-7 hover:text-primary">Discuss Your Requirements <ArrowRight size={19} /></a>
            </section>
          </div>

          {/* Sticky sidebar: scrollable on desktop, normal flow on mobile */}
          <aside id="service-enquiry" className="min-w-0 scroll-mt-28 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-125px)] lg:overflow-y-auto lg:overscroll-contain lg:pr-2 pb-4">
            <StickyForm key={service.slug} defaultService={service.title} sticky={false} />
            <div className="mt-7 border border-border rounded-lg p-6">
              <h3 className="font-serif text-primary text-2xl mb-5">Our Services</h3>
              <div className="space-y-3">
                {services.map((item) => (
                  <Link key={item.id} to={item.path} aria-current={item.id === service.id ? "page" : undefined} className={`flex items-center justify-between gap-3 px-4 py-3 rounded-sm text-sm transition-colors ${item.id === service.id ? "bg-primary text-white" : "bg-background text-primary hover:bg-secondary hover:text-white"}`}>
                    {item.title}<ChevronRight size={16} className="shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-primary text-4xl text-center mb-12">Explore Related Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedServices.map((item) => <ServiceCard key={item.id} service={item} />)}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="bg-primary py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-accent uppercase text-xs font-semibold tracking-widest">Let's Build Your Restaurant</p>
          <h2 className="font-serif text-white text-4xl lg:text-[44px] mt-5">Turn Your Vision Into Reality.</h2>
          <p className="text-white/75 leading-relaxed mt-5">Connect with Compliance Mate to discuss your restaurant or café setup requirements.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <a href="#service-enquiry" className="inline-flex items-center justify-center gap-3 bg-secondary px-8 py-4 text-white hover:bg-secondary-hover transition-colors text-sm font-semibold rounded-lg">Book Your Consultation <ArrowUpRight size={19} /></a>
            <a href="tel:+919773870268" className="inline-flex items-center justify-center gap-3 border border-white/60 text-white px-8 py-4 text-sm font-semibold hover:bg-surface hover:text-primary transition-colors rounded-lg"><Phone size={18} /> +91 9773870268</a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetails;
