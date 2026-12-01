import Photo from "../components/Photo";

import React from "react";
import { Link } from "react-router-dom";

import {
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  Building2,
  Navigation,
} from "lucide-react";

import StickyForm from "../components/StickyForm";

const officeAddress =
  "BSI Business Park, Suite No. 9, H-161, Sector 63 Road, H Block, Sector 63, Noida, Uttar Pradesh 201301, India";

const mapQuery = encodeURIComponent(officeAddress);

const whatsappURL =
  "https://wa.me/919773870268?text=" +
  encodeURIComponent(
    "Hello Compliance Mate, I am interested in Restaurant & Café Setup Services. Please share more details."
  );

const ContactUs = () => {
  return (
    <main className="bg-surface">

      {/* ================= HERO BANNER ================= */}

      <section className="relative min-h-[440px] flex items-center overflow-hidden bg-primary">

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

            <Link
              to="/"
              className="hover:text-accent transition-colors"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="text-accent">
              Contact Us
            </span>

          </div>

          {/* Hero Content */}

          <div className="max-w-3xl animate-hero-content">

            <p className="text-accent uppercase text-xs font-semibold tracking-[0.2em]">

              Get In Touch

            </p>

            <h1 className="font-serif text-white text-[36px] sm:text-[48px] lg:text-[60px] leading-tight mt-5">

              Let's Build Your

              <span className="block text-accent">

                Restaurant.

              </span>

            </h1>

            <p className="text-white/85 text-base lg:text-lg leading-relaxed mt-6 max-w-2xl">

              Your restaurant journey starts with a conversation.
              Connect with Compliance Mate to discuss your concept,
              investment and complete setup requirements.

            </p>

            <a
              href="#contact-enquiry"
              className="inline-flex items-center gap-3 mt-8 bg-secondary text-white px-7 py-4 text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
            >

              Start Your Project

              <ArrowUpRight size={19} />

            </a>

          </div>

        </div>

      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section
        id="contact-enquiry"
        className="bg-background py-16 lg:py-24 scroll-mt-28"
      >

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">

            {/* ================= CONTACT INFORMATION ================= */}

            <div>

              <div className="flex items-center gap-3 mb-5">

                <span className="w-10 h-[2px] bg-secondary" />

                <p className="text-secondary text-xs uppercase font-semibold tracking-[0.2em]">

                  Contact Compliance Mate

                </p>

              </div>

              <h2 className="font-serif text-primary text-4xl lg:text-[44px] leading-tight">

                Let's Discuss

                <span className="block text-secondary">

                  Your Project.

                </span>

              </h2>

              <p className="text-body leading-relaxed mt-6">

                Whether you are planning your first café,
                establishing a quick-service restaurant or
                developing a premium dining destination,
                Compliance Mate is here to assist you.

              </p>

              <p className="text-body leading-relaxed mt-4">

                Share your restaurant concept, preferred location
                and investment requirements with our consultancy
                team to explore the next steps.

              </p>

              {/* ================= CONTACT CARDS ================= */}

              <div className="space-y-5 mt-9">

                {/* Phone Card */}

                <a
                  href="tel:+919773870268"
                  className="group flex items-start gap-5 bg-surface border border-border rounded-xl p-6 hover:border-secondary  transition-all duration-300"
                >

                  <div className="w-14 h-14 shrink-0 bg-primary text-accent rounded-lg flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">

                    <Phone size={25} />

                  </div>

                  <div className="flex-1">

                    <h3 className="font-serif text-primary text-xl font-semibold">

                      Call Us

                    </h3>

                    <p className="text-muted text-sm mt-2">

                      Speak with our consultancy team.

                    </p>

                    <p className="text-primary font-semibold mt-3">

                      +91 9773870268

                    </p>

                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-secondary shrink-0"
                  />

                </a>

                {/* WhatsApp Card */}

                <a
                  href={whatsappURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5 bg-surface border border-border rounded-xl p-6 hover:border-secondary  transition-all duration-300"
                >

                  <div className="w-14 h-14 shrink-0 bg-primary text-accent rounded-lg flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">

                    <MessageCircle size={27} />

                  </div>

                  <div className="flex-1">

                    <h3 className="font-serif text-primary text-xl font-semibold">

                      WhatsApp Consultation

                    </h3>

                    <p className="text-muted text-sm leading-relaxed mt-2">

                      Share your restaurant setup requirements
                      directly with our team.

                    </p>

                    <p className="text-primary font-semibold mt-3">

                      Start WhatsApp Chat

                    </p>

                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-secondary shrink-0"
                  />

                </a>

                {/* Office Address Card */}

                <div className="group flex items-start gap-5 bg-surface border border-border rounded-xl p-6 hover:border-secondary  transition-all duration-300">

                  <div className="w-14 h-14 shrink-0 bg-primary text-accent rounded-lg flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">

                    <MapPin size={27} />

                  </div>

                  <div className="flex-1">

                    <h3 className="font-serif text-primary text-xl font-semibold">

                      Visit Our Office

                    </h3>

                    <p className="text-body text-sm leading-relaxed mt-3">

                      BSI Business Park, Suite No. 9,
                      H-161, Sector 63 Road, H Block,
                      Sector 63, Noida, Uttar Pradesh – 201301.

                    </p>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-secondary text-sm font-semibold mt-4 hover:text-primary transition-colors"
                    >

                      <Navigation size={16} />

                      Get Directions

                      <ArrowUpRight size={15} />

                    </a>

                  </div>

                </div>

              </div>

              {/* ================= CONSULTATION SCOPE ================= */}

              <div className="bg-primary rounded-xl p-7 lg:p-9 mt-9">

                <p className="text-accent uppercase text-xs font-semibold tracking-[0.2em]">

                  How We Can Help

                </p>

                <h3 className="font-serif text-white text-3xl mt-4">

                  Complete Restaurant Advisory

                </h3>

                <div className="space-y-5 mt-7">

                  {[
                    "Restaurant concept and location finalization",
                    "Menu engineering and recipe development",
                    "CAPEX and working capital planning",
                    "Chef selection and kitchen setup",
                    "Licensing and regulatory compliance",
                    "Pre-opening coordination and launch support",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={20}
                        className="text-accent shrink-0 mt-0.5"
                      />

                      <span className="text-white/85 text-sm leading-relaxed">

                        {item}

                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </div>

            {/* ================= RIGHT SIDE ENQUIRY FORM ================= */}

            <aside className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-125px)] lg:overflow-y-auto lg:overscroll-contain lg:pr-2 pb-4">

              <StickyForm sticky={false} />

            </aside>

          </div>

        </div>

      </section>

      {/* ================= GOOGLE MAP SECTION ================= */}

      <section className="py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-12">

            <div className="flex items-center justify-center gap-3">

              <Building2
                size={22}
                className="text-secondary"
              />

              <p className="text-secondary uppercase text-xs font-semibold tracking-[0.2em]">

                Our Office

              </p>

            </div>

            <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-5">

              Visit Compliance Mate

            </h2>

            <p className="text-body leading-relaxed mt-5">

              BSI Business Park, Suite No. 9, H-161,
              Sector 63, Noida, Uttar Pradesh – 201301.

            </p>

          </div>

          {/* Google Maps */}

          <div className="overflow-hidden rounded-xl border border-border shadow-sm">

            <iframe
              title="Compliance Mate Office Location"
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-[350px] lg:h-[450px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

          <div className="text-center mt-8">

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-secondary text-white px-7 py-4 font-semibold text-sm hover:bg-secondary-hover transition-colors rounded-lg"
            >

              <Navigation size={19} />

              Open in Google Maps

              <ArrowUpRight size={18} />

            </a>

          </div>

        </div>

      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative overflow-hidden bg-primary py-14 md:py-20 lg:py-24">

        <Photo
          src="/images/launch.jpeg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-primary/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

          <p className="text-accent text-xs uppercase tracking-[0.2em] font-semibold">

            Concept • Capital • Culinary • Launch

          </p>

          <h2 className="font-serif text-white text-4xl lg:text-[44px] leading-tight mt-5">

            Your Restaurant Journey Starts Here.

          </h2>

          <p className="text-white/85 leading-relaxed mt-6 max-w-2xl mx-auto">

            From your first business idea to opening day,
            Compliance Mate supports you throughout your
            restaurant and café development journey.

          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-secondary text-white px-8 py-4 font-semibold text-sm hover:bg-secondary-hover transition-colors rounded-lg"
            >

              <MessageCircle size={20} />

              WhatsApp Us

            </a>

            <a
              href="tel:+919773870268"
              className="inline-flex items-center justify-center gap-3 border border-white/60 text-white px-8 py-4 font-semibold text-sm hover:bg-surface hover:text-primary transition-colors rounded-lg"
            >

              <Phone size={19} />

              Call Now

            </a>

          </div>

        </div>

      </section>

    </main>
  );
};

export default ContactUs;
