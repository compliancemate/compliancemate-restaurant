
import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import services from "../data/services";

const service = services.find(
  (item) => item.slug === "licensing"
);

const details = [
  {
    title: "Food Safety Licensing",
    description:
      "Identify applicable food safety registration or licensing requirements for the restaurant.",
  },
  {
    title: "Local Trade Approvals",
    description:
      "Assess applicable municipal and local trade licensing requirements based on the business location.",
  },
  {
    title: "Fire Safety Readiness",
    description:
      "Identify applicable fire safety approval requirements based on the premises and restaurant format.",
  },
  {
    title: "Premises Compliance",
    description:
      "Review premises-specific compliance considerations before restaurant operations commence.",
  },
  {
    title: "Hygiene & Safety Planning",
    description:
      "Support planning of food hygiene, cleaning procedures, safe storage and operational safety.",
  },
  {
    title: "Documentation Support",
    description:
      "Assist in identifying required documents and coordinating applicable licensing processes.",
  },
];

const deliverables = [
  "Applicable licence and approval checklist",
  "Documentation requirement assessment",
  "Food safety compliance planning",
  "Premises-specific regulatory review",
  "Application coordination support",
  "Pre-opening compliance readiness checklist",
];

const Licensing = () => {
  return (
    <ServiceDetails
      service={service}
      overview="Compliance Mate assists restaurant and café entrepreneurs in identifying applicable food safety, local trade, fire safety and premises-specific regulatory requirements. The exact licences and approvals depend on the restaurant's location, capacity, premises and business activities."
      details={details}
      deliverables={deliverables}
    />
  );
};

export default Licensing;
