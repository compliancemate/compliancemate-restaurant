import Photo from "../components/Photo";

import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Utensils,
  ChefHat,
  Store,
  Lightbulb,
  MapPin,
  Wallet,
  ClipboardCheck,
  Rocket,
  ShieldCheck,
  Users,
  Target,
  Phone,
} from "lucide-react";

import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";

const restaurantFormats = [
  {
    title: "Cafés & Coffee Shops",
    image: "/images/cafe.jpeg",
    icon: Coffee,
    description:
      "Distinctive coffee shops, speciality cafés and inviting social spaces.",
  },
  {
    title: "Quick Service Restaurants",
    image: "/images/location.jpeg",
    icon: Store,
    description:
      "Efficient restaurant formats focused on speed, convenience and consistency.",
  },
  {
    title: "Casual Dining Restaurants",
    image: "/images/launch.jpeg",
    icon: Utensils,
    description:
      "Comfortable dining destinations designed around customer experience.",
  },
  {
    title: "Fine Dining Restaurants",
    image: "/images/hero.jpeg",
    icon: ChefHat,
    description:
      "Premium culinary concepts with exceptional menus and service experiences.",
  },
];

const advantages = [
  {
    icon: Target,
    title: "Concept-Driven Planning",
    description:
      "Develop your restaurant around your target customers, location and investment objectives.",
  },
  {
    icon: Wallet,
    title: "Financial Clarity",
    description:
      "Understand capital expenditure, working capital and operating requirements before investing.",
  },
  {
    icon: Users,
    title: "End-to-End Support",
    description:
      "Receive coordinated advisory support across planning, culinary development and operations.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance-Focused Approach",
    description:
      "Identify applicable licensing, food safety and regulatory requirements from the beginning.",
  },
];

const process = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Concept Development",
    description:
      "Define your restaurant format, cuisine, target audience and positioning.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Location Finalization",
    description:
      "Evaluate properties, competition, footfall and site feasibility.",
  },
  {
    number: "03",
    icon: Wallet,
    title: "Investment Planning",
    description:
      "Prepare CAPEX, working capital and financial feasibility estimates.",
  },
  {
    number: "04",
    icon: ChefHat,
    title: "Culinary & Kitchen Setup",
    description:
      "Develop menus, recipes, kitchen layouts and staffing requirements.",
  },
  {
    number: "05",
    icon: ClipboardCheck,
    title: "Operational Readiness",
    description:
      "Coordinate operating procedures, training and applicable licensing.",
  },
  {
    number: "06",
    icon: Rocket,
    title: "Restaurant Launch",
    description:
      "Prepare for soft launch, guest feedback and opening day.",
  },
];

const Home = () => {
  return (
    <main className="bg-surface">

      {/* ================= HERO ================= */}

      <Hero />

      {/* ================= HIGHLIGHT STRIP ================= */}

      <section className="bg-primary border-t border-accent/20">

        <div className="max-w-7xl mx-auto px-6 py-8">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">

            {[
              "Concept Development",
              "Capital Planning",
              "Culinary Expertise",
              "Launch Support",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center justify-center gap-3"
              >
                <CheckCircle2
                  size={20}
                  className="text-accent shrink-0"
                />

                <span className="text-white text-xs sm:text-sm font-medium">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* About Image */}

            <div className="relative pb-6 pr-6">

              <div className="absolute bottom-0 right-0 w-4/5 h-4/5 border border-accent rounded-xl" />

              <Photo
                src="/images/cafe.jpeg"
                alt="Premium café interior"
                loading="lazy"
                className="relative w-full h-[380px] lg:h-[520px] object-cover rounded-xl"
              />

              <div className="absolute bottom-12 left-0 bg-primary p-6 max-w-[240px] shadow-sm">

                <p className="text-accent uppercase text-xs tracking-widest mb-2">
                  Our Approach
                </p>

                <p className="font-serif text-2xl text-white">
                  From Concept to Opening Day
                </p>

              </div>

            </div>

            {/* About Content */}

            <div>

              <div className="flex items-center gap-3 mb-5">

                <span className="w-10 h-[2px] bg-secondary" />

                <p className="text-secondary text-xs font-semibold tracking-[0.2em] uppercase">
                  About Compliance Mate
                </p>

              </div>

              <h2 className="font-serif text-4xl lg:text-[44px] text-primary leading-tight">

                Your Vision.

                <span className="block text-secondary">
                  Our Expertise.
                </span>

              </h2>

              <p className="mt-6 text-body leading-relaxed">

                Compliance Mate provides comprehensive restaurant
                and café setup consultancy for entrepreneurs
                looking to establish distinctive and commercially
                viable food businesses.

              </p>

              <p className="mt-4 text-body leading-relaxed">

                From identifying the right location and developing
                your menu to planning investment, selecting chefs
                and preparing for launch, we support you throughout
                your restaurant development journey.

              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-7">

                {[
                  "Strategic Location Planning",
                  "Menu & Recipe Development",
                  "CAPEX & Working Capital",
                  "Chef & Kitchen Planning",
                  "Licensing & Compliance",
                  "Pre-Opening Support",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={19}
                      className="text-secondary shrink-0"
                    />

                    <span className="text-sm text-body">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 mt-9 bg-secondary px-7 py-4 text-white text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
              >

                Discover Compliance Mate

                <ArrowUpRight size={18} />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section className="bg-background py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center mb-14">

            <p className="text-secondary text-xs font-semibold tracking-[0.2em] uppercase">

              Our Expertise

            </p>

            <h2 className="font-serif text-4xl lg:text-[44px] text-primary mt-4">

              Everything You Need to Launch

            </h2>

            <p className="text-body mt-5 leading-relaxed">

              Comprehensive restaurant and café setup solutions
              covering every major stage of your business journey.

            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

            {services.map((service) => (

              <ServiceCard
                key={service.id}
                service={service}
              />

            ))}

          </div>

          <div className="text-center mt-12">

            <Link
              to="/services"
              className="inline-flex items-center gap-3 border border-accent text-primary px-8 py-4 text-sm font-semibold hover:bg-secondary-hover hover:text-white transition-colors rounded-lg rounded-lg"
            >

              Explore All Services

              <ArrowRight size={18} />

            </Link>

          </div>

        </div>

      </section>

      {/* ================= RESTAURANT FORMATS ================= */}

      <section className="py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-14">

            <p className="text-secondary uppercase tracking-[0.2em] text-xs font-semibold">

              Business Formats

            </p>

            <h2 className="font-serif text-4xl lg:text-[44px] text-primary mt-4">

              Restaurant Formats We Support

            </h2>

            <p className="text-body mt-5 leading-relaxed">

              Every successful food business starts with a concept
              suited to its customers, market and investment.

            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {restaurantFormats.map((format) => {

              const Icon = format.icon;

              return (

                <article
                  key={format.title}
                  className="group border border-border bg-surface overflow-hidden rounded-xl text-left transition-all duration-500 hover:-translate-y-1 hover:border-accent"
                >

                  <div className="photo-zoom h-44"><Photo src={format.image} alt={format.title} className="w-full h-full object-cover" /></div><div className="p-6"><div className="w-12 h-12 flex items-center justify-center mb-4 bg-background text-accent rounded-lg">

                    <Icon size={30} strokeWidth={1.5} />

                  </div>

                  <h3 className="font-serif text-[22px] font-semibold text-primary">

                    {format.title}

                  </h3>

                  <p className="text-body text-sm mt-3 leading-relaxed">

                    {format.description}

                  </p></div>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= FINANCIAL PLANNING ================= */}

      <section className="bg-primary">

        <div className="grid lg:grid-cols-2">

          <div className="relative min-h-[350px] lg:min-h-[550px]">

            <Photo
              src="/images/finance.jpeg"
              alt="Restaurant financial planning consultation"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />

          </div>

          <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-16 py-16">

            <p className="text-accent uppercase tracking-[0.2em] text-xs font-semibold">

              Investment & Financial Feasibility

            </p>

            <h2 className="font-serif text-4xl lg:text-[44px] text-white mt-5 leading-tight">

              Plan the Capital.

              <span className="block text-accent">
                Know the Costs.
              </span>

            </h2>

            <p className="text-white/75 mt-6 leading-relaxed">

              Understand the financial requirements of your
              restaurant before committing your investment.

            </p>

            <div className="space-y-5 mt-8">

              {[
                "Capital expenditure and project budgeting",
                "Working capital and operating cost estimates",
                "Revenue scenarios and break-even analysis",
                "Vendor quotation and budget evaluation",
                "Kitchen equipment and interior cost planning",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <CheckCircle2
                    size={20}
                    className="text-accent shrink-0"
                  />

                  <span className="text-white text-sm">

                    {item}

                  </span>

                </div>

              ))}

            </div>

            <div className="mt-9">

              <Link
                to="/services/financial-planning"
                className="inline-flex items-center gap-3 bg-secondary text-white px-7 py-4 text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
              >

                Explore Financial Planning

                <ArrowUpRight size={18} />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-background py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div>

              <p className="text-secondary uppercase text-xs tracking-[0.2em] font-semibold">

                Why Choose Us

              </p>

              <h2 className="font-serif text-primary text-4xl lg:text-[44px] mt-5 leading-tight">

                Build Your Restaurant
                with Confidence.

              </h2>

              <p className="text-body leading-relaxed mt-5">

                We bring together strategic planning, culinary
                development, financial clarity and operational
                readiness through a coordinated advisory approach.

              </p>

              <Photo
                src="/images/chef.jpeg"
                alt="Professional chef preparing a restaurant dish"
                loading="lazy"
                className="mt-8 w-full h-[320px] object-cover rounded-lg"
              />

            </div>

            <div className="space-y-5">

              {advantages.map((item) => {

                const Icon = item.icon;

                return (

                  <article
                    key={item.title}
                    className="flex gap-5 items-start bg-surface border border-border p-6 rounded-lg  transition-shadow"
                  >

                    <div className="w-14 h-14 shrink-0 bg-primary text-accent rounded-lg flex items-center justify-center">

                      <Icon size={25} />

                    </div>

                    <div>

                      <h3 className="font-serif text-xl font-semibold text-primary">

                        {item.title}

                      </h3>

                      <p className="text-body text-sm leading-relaxed mt-2">

                        {item.description}

                      </p>

                    </div>

                  </article>

                );

              })}

            </div>

          </div>

        </div>

      </section>

      {/* ================= OUR PROCESS ================= */}

      <section className="py-14 md:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-14">

            <p className="text-secondary text-xs uppercase font-semibold tracking-[0.2em]">

              Our Working Process

            </p>

            <h2 className="font-serif text-4xl lg:text-[44px] text-primary mt-4">

              From Concept to Launch

            </h2>

            <p className="text-body leading-relaxed mt-5">

              A structured approach to restaurant planning,
              development and opening-day readiness.

            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {process.map((step) => {

              const Icon = step.icon;

              return (

                <article
                  key={step.number}
                  className="relative border border-border p-8 rounded-lg group hover:border-secondary  transition-all duration-300"
                >

                  <span className="absolute right-6 top-5 font-serif text-5xl text-border">

                    {step.number}

                  </span>

                  <div className="w-14 h-14 bg-background text-secondary flex items-center justify-center rounded-full group-hover:bg-primary group-hover:text-accent transition-colors">

                    <Icon size={26} />

                  </div>

                  <h3 className="font-serif text-xl font-semibold text-primary mt-6">

                    {step.title}

                  </h3>

                  <p className="mt-3 text-body leading-relaxed text-sm">

                    {step.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      <section className="section-space bg-background"><div className="container-wide" data-reveal><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9"><div><p className="eyebrow mb-4">The hospitality journal</p><h2 className="section-title">Make better decisions before you open.</h2></div><Link className="btn-outline shrink-0 self-start sm:self-auto" to="/blogs">Read our insights <ArrowRight size={17}/></Link></div><div className="grid md:grid-cols-3 gap-6">{[{title:"Choosing a restaurant location",path:"location-checklist",image:"/images/location.jpeg",tag:"Strategy"},{title:"What really goes into a setup budget?",path:"restaurant-setup-budget",image:"/images/finance.jpeg",tag:"Investment"},{title:"Building a menu that works",path:"menu-engineering",image:"/images/menu.jpeg",tag:"Culinary"}].map(a=><Link key={a.path} to={`/blogs/${a.path}`} className="group bg-surface border border-border rounded-xl overflow-hidden"><div className="photo-zoom h-48"><Photo src={a.image} alt="" className="w-full h-full object-cover"/></div><div className="p-5"><p className="text-secondary font-bold text-xs uppercase tracking-widest">{a.tag}</p><h3 className="text-2xl mt-3">{a.title}</h3><span className="flex items-center justify-between mt-4 text-sm font-bold text-secondary">Read article <ArrowUpRight size={17}/></span></div></Link>)}</div></div></section>

      {/* ================= CONSULTATION CTA ================= */}

      <section className="relative overflow-hidden bg-primary py-14 md:py-20 lg:py-24">

        <Photo
          src="/images/location.jpeg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-primary/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

          <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">

            Your Restaurant Journey Starts Here

          </p>

          <h2 className="font-serif text-white text-4xl sm:text-[44px] lg:text-[60px] leading-tight mt-5">

            Let's Build Your Restaurant.

          </h2>

          <p className="text-white/85 max-w-2xl mx-auto mt-6 leading-relaxed">

            Whether you are planning your first café or developing
            a premium restaurant, connect with Compliance Mate
            to discuss your concept and setup requirements.

          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-9">

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-secondary text-white text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
            >

              Book Your Consultation

              <ArrowUpRight size={19} />

            </Link>

            <a
              href="tel:+919773870268"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/60 text-white text-sm font-semibold hover:bg-surface hover:text-primary transition-colors rounded-lg"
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

export default Home;
