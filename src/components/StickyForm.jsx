
import React, { useState } from "react";

import {
  User,
  Phone,
  Mail,
  MapPin,
  Store,
  Wallet,
  ClipboardList,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

import services from "../data/services";

const initialFormData = {
  name: "",
  phone: "",
  email: "",
  city: "",
  restaurantType: "",
  budget: "",
  requiredService: "",
  message: "",
  consent: false,
};

const restaurantTypes = [
  "Café & Coffee Shop",
  "Quick Service Restaurant (QSR)",
  "Casual Dining Restaurant",
  "Fine Dining Restaurant",
  "Cloud Kitchen",
  "Bakery & Dessert Shop",
  "Fast Food Outlet",
  "Other",
];

const investmentBudgets = [
  "Below ₹10 Lakhs",
  "₹10 Lakhs - ₹25 Lakhs",
  "₹25 Lakhs - ₹50 Lakhs",
  "₹50 Lakhs - ₹1 Crore",
  "₹1 Crore - ₹2 Crore",
  "Above ₹2 Crore",
  "Budget Not Finalized",
];

const inputClass = `
  w-full
  rounded-md
  border border-border
  bg-surface
  px-4 py-3
  text-sm text-body
  outline-none
  transition-all duration-300
  placeholder:text-muted
  focus:border-secondary
  focus:ring-2
  focus:ring-secondary/20
`;

const labelClass = `
  flex items-center gap-2
  text-sm font-medium
  text-primary mb-2
`;

const StickyForm = ({
  defaultService = "",
  sticky = true,
}) => {

  const [formData, setFormData] = useState({
    ...initialFormData,
    requiredService: defaultService,
  });

  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = (event) => {

    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setStatus("");

  };

  const handleSubmit = (event) => {

    event.preventDefault();

    setError("");
    setStatus("");

    // Validate mobile number

    const mobile = formData.phone.replace(/\D/g, "");

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    // Validate required information

    if (
      !formData.name.trim() ||
      !formData.city.trim() ||
      !formData.restaurantType
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!formData.consent) {
      setError("Please agree to be contacted regarding your enquiry.");
      return;
    }

    // Prepare WhatsApp enquiry

    const whatsappMessage = `
Hello Compliance Mate,

I am interested in Restaurant & Café Setup Services.

PROJECT ENQUIRY

Name: ${formData.name}
Mobile: +91 ${mobile}
Email: ${formData.email || "Not provided"}
Project City: ${formData.city}
Restaurant Type: ${formData.restaurantType}
Investment Budget: ${formData.budget || "Not finalized"}
Required Service: ${formData.requiredService || "Complete Setup"}
Additional Requirements: ${formData.message || "Not provided"}

Please contact me to discuss my project.

Thank you.
    `.trim();

    const whatsappNumber = "919773870268";

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    setStatus(
      "Your enquiry is ready. Please send the prepared message through WhatsApp."
    );

  };

  return (

    <div
      className={`w-full ${
        sticky ? "lg:sticky lg:top-28" : ""
      }`}
    >

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">

        {/* ================= FORM HEADER ================= */}

        <div className="bg-primary px-6 py-8">

          <div className="flex items-center gap-3 mb-4">

            <ClipboardList
              size={24}
              className="text-accent"
            />

            <p className="text-accent text-xs uppercase tracking-[0.18em] font-semibold">

              Start Your Project

            </p>

          </div>

          <h2 className="font-serif text-white text-3xl leading-tight">

            Let's Plan Your Restaurant.

          </h2>

          <p className="text-white/75 text-sm leading-relaxed mt-3">

            Share your requirements with our consultancy team.

          </p>

        </div>

        {/* ================= FORM BODY ================= */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >

          {/* Full Name */}

          <div>

            <label
              htmlFor="enquiry-name"
              className={labelClass}
            >

              <User size={16} className="text-secondary" />

              Full Name *

            </label>

            <input
              id="enquiry-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              className={inputClass}
              required
            />

          </div>

          {/* Mobile Number */}

          <div>

            <label
              htmlFor="enquiry-phone"
              className={labelClass}
            >

              <Phone size={16} className="text-secondary" />

              Mobile Number *

            </label>

            <div className="flex">

              <span className="flex items-center bg-background border border-border border-r-0 px-3 text-sm text-primary rounded-l-md">

                +91

              </span>

              <input
                id="enquiry-phone"
                type="tel"
                name="phone"
                inputMode="numeric"
                autoComplete="tel-national"
                value={formData.phone}
                onChange={(event) => {

                  const value = event.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10);

                  setFormData((previous) => ({
                    ...previous,
                    phone: value,
                  }));

                  setError("");
                  setStatus("");

                }}
                placeholder="Enter mobile number"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                className={`${inputClass} rounded-l-none`}
                required
              />

            </div>

          </div>

          {/* Email Address */}

          <div>

            <label
              htmlFor="enquiry-email"
              className={labelClass}
            >

              <Mail size={16} className="text-secondary" />

              Email Address

            </label>

            <input
              id="enquiry-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              autoComplete="email"
              className={inputClass}
            />

          </div>

          {/* Project City */}

          <div>

            <label
              htmlFor="enquiry-city"
              className={labelClass}
            >

              <MapPin size={16} className="text-secondary" />

              Project City *

            </label>

            <input
              id="enquiry-city"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter preferred project location"
              className={inputClass}
              required
            />

          </div>

          {/* Restaurant Type */}

          <div>

            <label
              htmlFor="enquiry-restaurant-type"
              className={labelClass}
            >

              <Store size={16} className="text-secondary" />

              Restaurant Type *

            </label>

            <div className="relative">

              <select
                id="enquiry-restaurant-type"
                name="restaurantType"
                value={formData.restaurantType}
                onChange={handleChange}
                className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                required
              >

                <option value="">
                  Select restaurant type
                </option>

                {restaurantTypes.map((type) => (

                  <option key={type} value={type}>

                    {type}

                  </option>

                ))}

              </select>

              <ChevronDown
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
              />

            </div>

          </div>

          {/* Investment Budget */}

          <div>

            <label
              htmlFor="enquiry-budget"
              className={labelClass}
            >

              <Wallet size={16} className="text-secondary" />

              Estimated Investment Budget

            </label>

            <div className="relative">

              <select
                id="enquiry-budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className={`${inputClass} appearance-none pr-10 cursor-pointer`}
              >

                <option value="">
                  Select your budget
                </option>

                {investmentBudgets.map((budget) => (

                  <option key={budget} value={budget}>

                    {budget}

                  </option>

                ))}

              </select>

              <ChevronDown
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
              />

            </div>

          </div>

          {/* Required Service */}

          <div>

            <label
              htmlFor="enquiry-service"
              className={labelClass}
            >

              <ClipboardList
                size={16}
                className="text-secondary"
              />

              Required Services

            </label>

            <div className="relative">

              <select
                id="enquiry-service"
                name="requiredService"
                value={formData.requiredService}
                onChange={handleChange}
                className={`${inputClass} appearance-none pr-10 cursor-pointer`}
              >

                <option value="">
                  Select required service
                </option>

                <option value="Complete Restaurant Setup">

                  Complete Restaurant Setup

                </option>

                {services.map((service) => (

                  <option
                    key={service.id}
                    value={service.title}
                  >

                    {service.title}

                  </option>

                ))}

              </select>

              <ChevronDown
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
              />

            </div>

          </div>

          {/* Additional Requirements */}

          <div>

            <label
              htmlFor="enquiry-message"
              className={labelClass}
            >

              <MessageSquare
                size={16}
                className="text-secondary"
              />

              Additional Requirements

            </label>

            <textarea
              id="enquiry-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about your restaurant project..."
              className={`${inputClass} resize-y`}
            />

          </div>

          {/* Consent */}

          <label className="flex items-start gap-3 cursor-pointer">

            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-1 h-4 w-4 shrink-0 accent-secondary"
              required
            />

            <span className="text-xs text-body leading-relaxed">

              I agree to be contacted by Compliance Mate
              regarding my restaurant or café setup enquiry.

            </span>

          </label>

          {/* Error Message */}

          {error && (

            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm"
            >

              {error}

            </div>

          )}

          {/* Submission Status */}

          {status && (

            <div
              role="status"
              className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md text-sm"
            >

              {status}

            </div>

          )}

          {/* Submit Button */}

          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-3 rounded-md bg-secondary px-5 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-secondary-hover "
          >

            Submit Project Enquiry

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </button>

          {/* Privacy Message */}

          <div className="flex items-center justify-center gap-2">

            <ShieldCheck
              size={17}
              className="text-primary shrink-0"
            />

            <p className="text-xs text-muted">

              Your details will be used for your enquiry.

            </p>

          </div>

        </form>

      </div>

    </div>

  );

};

export default StickyForm;
