
import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import services from "../data/services";

const service = services.find(
  (item) => item.slug === "location-strategy"
);

const details = [
  {
    title: "Concept Development",
    description:
      "Define the restaurant format, cuisine, target audience, pricing and service model.",
  },
  {
    title: "Market Assessment",
    description:
      "Assess customer demographics, competing restaurants and local commercial opportunities.",
  },
  {
    title: "Location Finalization",
    description:
      "Evaluate shortlisted properties based on visibility, footfall, accessibility, parking and rental conditions.",
  },
  {
    title: "Site Feasibility",
    description:
      "Review usable space, kitchen requirements, utilities, ventilation and fit-out constraints.",
  },
  {
    title: "Lease Evaluation",
    description:
      "Review rental commitments and commercial lease conditions in relation to the proposed investment.",
  },
  {
    title: "Location Decision Support",
    description:
      "Compare shortlisted sites and prepare practical recommendations aligned with the business concept.",
  },
];

const deliverables = [
  "Restaurant concept and positioning recommendations",
  "Target customer profile",
  "Shortlisted property assessment",
  "Location comparison and feasibility review",
  "Commercial suitability recommendations",
  "Preliminary development requirements",
];

const LocationStrategy = () => {
  return (
    <ServiceDetails
      service={service}
      overview="The right restaurant concept and location form the foundation of a commercially viable food business. Compliance Mate assists entrepreneurs in evaluating restaurant formats, identifying suitable properties and assessing commercial and operational feasibility before committing to a location."
      details={details}
      deliverables={deliverables}
    />
  );
};

export default LocationStrategy;
